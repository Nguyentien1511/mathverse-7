/* Gom kết quả học tập từ nhiều máy về Google Trang tính của giáo viên. Chỉ chạy khi cau-hinh.js có địa chỉ.
   Tệp này chỉ lo gửi và nhận; chữ hiển thị nằm ở report.js. */
const Sync = (() => {
  const url = typeof HH7_MAY_CHU === 'string' ? HH7_MAY_CHU.trim() : '';
  const script = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(url);
  /* Google Biểu mẫu: lấy nơi nhận và mã ô từ đường liên kết được điền sẵn. */
  const form = (() => {
    const s = typeof HH7_BIEU_MAU === 'string' ? HH7_BIEU_MAU.trim() : '';
    const m = s.match(/^https:\/\/docs\.google\.com\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\/viewform\?(?:[^#]*&)?entry\.(\d+)=/);
    return m && { url: `https://docs.google.com/forms/d/e/${m[1]}/formResponse`, field: `entry.${m[2]}` };
  })();
  /* Chỉ nhận hai loại địa chỉ trên. Trang claude.ai không cho gọi ra ngoài nên tắt. */
  const on = (script || !!form) && !window.claude;
  const reads = on && script; // chỉ Apps Script cho trang tự đọc số liệu về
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
  /* Biểu mẫu nhận mỗi em một “mã kết quả” (cùng dạng HH7J như khi học sinh tự gửi), chia nhỏ cho vừa một ô.
     Trình duyệt không cho đọc câu trả lời của Google, nên chỉ biết là đã gửi đi được hay mất mạng. */
  async function post(list, keepalive) {
    for (const h of list) for (let i = 0; i < h.e.length; i += 40) {
      const data = JSON.stringify({ v: 1, n: h.n, c: h.c, e: h.e.slice(i, i + 40) });
      let bin = ''; for (const x of new TextEncoder().encode(data)) bin += String.fromCharCode(x);
      try { await fetch(form.url, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [form.field]: `HH7J.${btoa(bin)}.${Auth.fnv(data)}` }), keepalive }); }
      catch { throw new Error('mang'); }
    }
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
      if (script) await call({ act: 'ghi', l: [...by.values()] }, keepalive);
      else await post([...by.values()], keepalive);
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
    /* Gửi vào biểu mẫu thì gom lại rồi mới gửi, để cột câu trả lời không quá dài. */
    addEventListener('hh7:log', ev => queue(ev.detail.who, [ev.detail.e], script && !ev.detail.quiet));
    /* Lần đầu gửi cả nhật kí đã có trên máy, những lần sau chỉ gửi lượt đăng nhập mới. */
    addEventListener('hh7:login', ev => {
      const { who, all } = ev.detail, had = get('guiDu', {});
      /* Biểu mẫu không báo đã nhận, nên cứ 7 ngày gửi lại cả nhật kí; nhập trùng không bị đếm hai lần. */
      const du = !had[who.id] || (!script && Date.now() - had[who.id] > 7 * 864e5);
      queue(who, du ? all : all.slice(-1), true); if (du) { had[who.id] = Date.now(); set('guiDu', had); }
    });
    addEventListener('pagehide', () => flush(true));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); });
    setInterval(() => flush(), script ? 90000 : 300000); // gửi phần đang chờ
    later(3000); // phần còn đọng từ lần trước
  }

  return { on, reads, pull, flush, code: () => get('may.ma', ''), setCode: v => set('may.ma', String(v).trim()), lastPull: () => get('may.luc', 0) };
})();
