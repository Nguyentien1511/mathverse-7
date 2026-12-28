/* Gom kết quả học tập từ nhiều máy về Google Trang tính của giáo viên. Chỉ chạy khi cau-hinh.js có địa chỉ.
   Tệp này chỉ lo gửi và nhận; chữ hiển thị nằm ở report.js. */
const Sync = (() => {
  const url = typeof HH7_MAY_CHU === 'string' ? HH7_MAY_CHU.trim() : '';
  /* Chỉ nhận địa chỉ Apps Script. Trang claude.ai không cho gọi ra ngoài nên tắt. */
  const on = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(url) && !window.claude;
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem('hh7.' + k)) ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem('hh7.' + k, JSON.stringify(v)); } catch { /* đầy hoặc bị chặn */ } };
  let timer = 0, busy = false;

  async function call(body, keepalive = false) {
    let answer;
    try {
      /* Kiểu text/plain để trình duyệt gửi thẳng, Apps Script không trả lời được yêu cầu hỏi trước. */
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), keepalive });
      answer = await r.json();
    } catch { throw new Error('mang'); }
    if (!answer?.ok) throw new Error(answer?.loi || 'mang');
    return answer;
  }

  /* ---- Máy học sinh: hàng đợi gửi đi, còn nguyên khi mất mạng ---- */
  const later = ms => { if (!timer) timer = setTimeout(() => { timer = 0; flush(); }, ms); };
  function queue(who, list, soon) {
    const box = get('gui', {});
    for (const e of list) box[`${who.id}|${e[0]}|${e[1]}|${e[2]}`] = [who.name, who.cls, e];
    const keys = Object.keys(box);
    for (const k of keys.slice(0, Math.max(0, keys.length - 4000))) delete box[k];
    set('gui', box);
    if (soon) later(5000);
  }
  async function flush(keepalive = false) {
    if (!on || (busy && !keepalive)) return;
    const box = get('gui', {}), keys = Object.keys(box).slice(0, 200);
    if (!keys.length) return;
    const sent = keys.map(k => [k, JSON.stringify(box[k])]), by = new Map();
    for (const k of keys) {
      const [n, c, e] = box[k], id = `${n}|${c}`;
      if (!by.has(id)) by.set(id, { n, c, e: [] });
      by.get(id).e.push(e);
    }
    busy = true;
    try {
      await call({ act: 'ghi', l: [...by.values()] }, keepalive);
      const now = get('gui', {});
      for (const [k, v] of sent) if (JSON.stringify(now[k]) === v) delete now[k];
      set('gui', now);
      if (keys.length === 200) later(2000);
    } catch { later(60000); }
    finally { busy = false; }
  }

  /* ---- Máy giáo viên: đọc phần mới kể từ lần trước ---- */
  async function pull(all, give) {
    let from = all ? 2 : get('may.doc', 2), total = 0;
    for (let round = 0; round < 80; round++) {
      const a = await call({ act: 'doc', ma: get('may.ma', ''), tu: from });
      if (a.lai) { from = 2; continue; } // trang tính đã bị xoá bớt dòng: đọc lại từ đầu
      const by = new Map();
      for (const [n, c, t, type, what, value] of a.r) {
        const id = `${n}|${c}`;
        if (!by.has(id)) by.set(id, { n: String(n), c: String(c), e: [] });
        by.get(id).e.push(value === '' || value === null ? [t, type, String(what)] : [t, type, String(what), value]);
      }
      for (const h of by.values()) give(h.n, h.c, h.e);
      total += a.r.length; from = a.tiep; set('may.doc', from);
      if (!a.con) break;
    }
    set('may.luc', Date.now());
    return total;
  }

  if (on) {
    addEventListener('hh7:log', ev => queue(ev.detail.who, [ev.detail.e], !ev.detail.quiet));
    /* Lần đầu gửi cả nhật kí đã có trên máy, những lần sau chỉ gửi lượt đăng nhập mới. */
    addEventListener('hh7:login', ev => {
      const { who, all } = ev.detail, had = get('guiDu', {});
      queue(who, had[who.id] ? all.slice(-1) : all, true); had[who.id] = 1; set('guiDu', had);
    });
    addEventListener('pagehide', () => flush(true));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); });
    setInterval(() => flush(), 90000); // gửi thời gian học đang cộng dần
    later(3000); // phần còn đọng từ lần trước
  }

  return { on, pull, flush, code: () => get('may.ma', ''), setCode: v => set('may.ma', String(v).trim()), lastPull: () => get('may.luc', 0) };
})();
