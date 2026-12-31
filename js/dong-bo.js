/* Gom kết quả học tập từ nhiều máy: vào Firebase (khi dùng tài khoản thầy cô cấp), hoặc Google Trang tính của giáo viên.
   Chỉ chạy khi cau-hinh.js có địa chỉ.
   Tệp này chỉ lo gửi và nhận; chữ hiển thị nằm ở report.js. */
const Sync = (() => {
  /* Có tài khoản thầy cô cấp thì chỉ gửi vào Firebase, bỏ hai cách cũ. */
  const fb = typeof TaiKhoan !== 'undefined' && TaiKhoan.on;
  const url = !fb && typeof HH7_MAY_CHU === 'string' ? HH7_MAY_CHU.trim() : '';
  const script = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(url);
  /* Google Biểu mẫu: lấy nơi nhận và mã ô từ đường liên kết được điền sẵn. */
  const form = (() => {
    const s = !fb && typeof HH7_BIEU_MAU === 'string' ? HH7_BIEU_MAU.trim() : '';
    const m = s.match(/^https:\/\/docs\.google\.com\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\/viewform\?(?:[^#]*&)?entry\.(\d+)=/);
    return m && { url: `https://docs.google.com/forms/d/e/${m[1]}/formResponse`, field: `entry.${m[2]}` };
  })();
  /* Chỉ nhận hai loại địa chỉ trên. Trang claude.ai không cho gọi ra ngoài nên tắt. */
  const on = fb || ((script || !!form) && !window.claude);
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
    for (const e of list) box[`${who.id}|${e[0]}|${e[1]}|${e[2]}`] = [who.name, who.cls, e, who.id];
    const keys = Object.keys(box);
    for (const k of keys.slice(0, Math.max(0, keys.length - 4000))) delete box[k];
    set('gui', box);
    if (form && khoa) { clearTimeout(henSan); henSan = setTimeout(() => chuanBi().catch(() => {}), 250); }
    if (soon) later(5000);
  }
  /* Việc mới được gửi sau ít giây (gom các việc làm liền nhau), không phải chờ 5 phút: em làm ở nhà rồi tắt máy vẫn kịp gửi. */
  let henGui = 0;
  const sapGui = () => { clearTimeout(henGui); henGui = setTimeout(() => flush(), 12000); };
  /* ---- Mã hoá: máy học sinh chỉ có khoá công khai, nên không ai đọc được kết quả nếu không có mã xem. ---- */
  const khoa = typeof HH7_KHOA === 'object' && HH7_KHOA && window.crypto?.subtle ? HH7_KHOA : null;
  const b64 = a => { let s = ''; for (const x of new Uint8Array(a)) s += String.fromCharCode(x); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const EC = { name: 'ECDH', namedCurve: 'P-256' };
  const thuong = data => `HH7J.${b64(new TextEncoder().encode(data))}.${Auth.fnv(data)}`;
  const aesTu = async (rieng, cong, dung) => crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', await crypto.subtle.deriveBits({ name: 'ECDH', public: cong }, rieng, 256)), 'AES-GCM', false, [dung]);
  let phien = null; // khoá tạm của máy này, tạo một lần cho mỗi lần mở trang
  async function niemPhong(data) {
    phien ??= (async () => {
      const k = await crypto.subtle.generateKey(EC, false, ['deriveBits']), cong = await crypto.subtle.importKey('raw', unb64(khoa.cong), EC, false, []);
      return { eph: b64(await crypto.subtle.exportKey('raw', k.publicKey)), aes: await aesTu(k.privateKey, cong, 'encrypt') };
    })();
    const { eph, aes } = await phien, iv = crypto.getRandomValues(new Uint8Array(12)), ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes, new TextEncoder().encode(data));
    const goi = new Uint8Array(12 + ct.byteLength); goi.set(iv); goi.set(new Uint8Array(ct), 12);
    const than = `${eph}.${b64(goi)}`;
    return `HH7E.${than}.${Auth.fnv(than)}`;
  }
  /* Mỗi em một gói, tối đa 40 việc; lượt đăng nhập (hay đổi thời lượng) để riêng gói. */
  const chia = list => list.flatMap(h => [h.e.filter(x => x[1] !== 'in'), h.e.filter(x => x[1] === 'in')].flatMap(phan =>
    Array.from({ length: Math.ceil(phan.length / 40) }, (_, i) => JSON.stringify({ v: 1, n: h.n, c: h.c, e: phan.slice(i * 40, i * 40 + 40) }))));
  /* Mã hoá sẵn phần đang chờ, để lúc đóng trang gửi được ngay. */
  const san = new Map();
  let henSan = 0;
  async function chuanBi() {
    for (const data of chia(gom().list)) if (!san.has(data)) san.set(data, await niemPhong(data));
    for (const k of [...san.keys()].slice(0, Math.max(0, san.size - 200))) san.delete(k);
  }
  /* Biểu mẫu nhận từng “mã kết quả”. Trình duyệt không cho đọc câu trả lời của Google,
     nên chỉ biết là đã gửi đi được hay mất mạng. */
  async function post(list, keepalive) {
    const gui = ma => fetch(form.url, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [form.field]: ma }), keepalive });
    const viec = chia(list).map(data => {
      const ma = khoa ? san.get(data) : thuong(data);
      return ma ? gui(ma) : niemPhong(data).then(x => { san.set(data, x); return gui(x); });
    });
    try { await Promise.all(viec); } catch { throw new Error('mang'); }
  }
  /* Em nào gửi bị từ chối (đổi mật khẩu, bị xoá tài khoản) thì để dành, không chặn các em khác; đăng nhập lại là gửi tiếp. */
  const tamNgung = new Set();
  /** Những việc đang chờ gửi, gộp theo từng em. */
  function gom() {
    const box = get('gui', {}), keys = Object.keys(box).filter(k => !tamNgung.has(box[k][3])).slice(0, 200), by = new Map();
    for (const k of keys) {
      const [n, c, e, ma = `${n}|${c}`.toLocaleLowerCase('vi')] = box[k], id = `${n}|${c}`;
      if (!by.has(id)) by.set(id, { n, c, ma, e: [] });
      by.get(id).e.push(e);
    }
    return { box, keys, list: [...by.values()] };
  }
  async function flush(keepalive = false) {
    if (!on || (busy && !keepalive)) return;
    const { box, keys, list } = gom();
    if (!keys.length) return;
    const sent = keys.map(k => [k, JSON.stringify(box[k])]);
    busy = true;
    const hong = new Set();
    try {
      /* Chưa có thẻ đăng nhập của em trên máy (hay bị từ chối) thì để dành, không coi là đã gửi. */
      if (fb) for (const h of list) {
        const duoc = await TaiKhoan.gui(h.ma, h.e, keepalive).catch(e => { if (e.message === 'mang') throw e; return false; });
        if (!duoc) { hong.add(h.ma); tamNgung.add(h.ma); }
      }
      else if (script) await call({ act: 'ghi', l: list }, keepalive);
      else await post(list, keepalive);
      const now = get('gui', {});
      for (const [k, v] of sent) if (!hong.has(box[k][3]) && JSON.stringify(now[k]) === v) delete now[k];
      set('gui', now);
      if (fb) donThe();
      if (keys.length === 200) later(2000);
    } catch { later(60000); }
    finally { busy = false; }
  }

  /* Máy dùng chung: em đã thoát và đã gửi xong thì bỏ thẻ đăng nhập của em khỏi máy. */
  function donThe() {
    const con = new Set(Object.values(get('gui', {})).map(x => x[3])), giu = new Set([Auth.user()?.id, get('nho', null)?.id]);
    for (const id of TaiKhoan.cacEm()) if (!giu.has(id) && !con.has(id)) TaiKhoan.bo(id);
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

  /* Đường liên kết “Công bố lên web” của bảng tính; chấp nhận cả dạng trang web lẫn CSV. */
  const chuanLink = s => {
    const m = String(s).trim().match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/e\/([\w-]+)\/pub(?:html)?(\?[^#\s]*)?/);
    if (!m) return '';
    const q = new URLSearchParams(m[2] || ''), gid = /^\d+$/.test(q.get('gid') || '') ? `gid=${q.get('gid')}&single=true&` : '';
    return `https://docs.google.com/spreadsheets/d/e/${m[1]}/pub?${gid}output=csv`;
  };
  let rieng = null, maDaMo = '';
  /** Mở khoá riêng bằng mã xem; sai mã thì báo lỗi. */
  async function moKhoa(ma) {
    const chuan = String(ma).toLowerCase().replace(/[^a-z0-9]/g, '');
    if (rieng && chuan === maDaMo) return rieng;
    try {
      const goc = await crypto.subtle.importKey('raw', new TextEncoder().encode(chuan), 'PBKDF2', false, ['deriveKey']);
      const boc = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: unb64(khoa.muoi), iterations: 310000 }, goc, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      const pk = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(khoa.iv) }, boc, unb64(khoa.rieng));
      rieng = await crypto.subtle.importKey('pkcs8', pk, EC, false, ['deriveBits']); maDaMo = chuan; phienDoc.clear();
      return rieng;
    } catch { throw new Error('sai-ma-xem'); }
  }
  const phienDoc = new Map();
  /** Nội dung của một mã HH7E (cần mã xem đã lưu trên máy này). */
  async function giaiMa(maKQ) {
    const [, eph, goi, kiem] = maKQ.split('.');
    if (Auth.fnv(`${eph}.${goi}`) !== kiem) throw new Error('mã bị sửa hoặc thiếu');
    if (!khoa || !get('may.xem', '')) throw new Error('chua-co-ma-xem');
    const k = await moKhoa(get('may.xem', ''));
    if (!phienDoc.has(eph)) phienDoc.set(eph, await aesTu(k, await crypto.subtle.importKey('raw', unb64(eph), EC, false, []), 'decrypt'));
    const du = unb64(goi);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: du.subarray(0, 12) }, phienDoc.get(eph), du.subarray(12)));
  }
  /** Đọc bảng đã công bố, mở từng mã mới và đưa cho give(tên, lớp, việc). Trả về số mã mới đã đọc. */
  async function docBang(all, give) {
    await moKhoa(get('may.xem', ''));
    let text;
    try { const r = await fetch(get('may.link', ''), { cache: 'no-store' }); if (!r.ok) throw new Error(); text = await r.text(); } catch { throw new Error('bang'); }
    if (/^\s*</.test(text)) throw new Error('bang');
    const co = [...new Set(text.match(/HH7E\.[A-Za-z0-9+/=]+\.[A-Za-z0-9+/=]+\.[0-9a-f]{8}/g) || [])];
    const da = new Set(all ? [] : get('may.roi', [])), cu = all ? {} : get('may.tt', {});
    let dem = 0, hong = cu.hong || 0, moiNhat = cu.moi || 0;
    for (const x of co.filter(x => !da.has(Auth.fnv(x)))) {
      try {
        const d = JSON.parse(await giaiMa(x));
        if (d.v === 1 && Array.isArray(d.e)) { give(String(d.n), String(d.c), d.e); dem++; for (const e of d.e) if (e[0] > moiNhat && e[0] < Date.now() + 864e5) moiNhat = e[0]; }
      } catch { hong++; /* dòng hỏng: bỏ qua */ }
      da.add(Auth.fnv(x));
    }
    /* ct: công thức báo lỗi; lo: đang công bố nhầm trang câu trả lời (có mã chưa mã hoá). */
    set('may.tt', { co: co.length, hong, moi: moiNhat, ct: /#(REF|NAME|ERROR|VALUE)/.test(text), lo: /HH7J\./.test(text) });
    set('may.roi', [...da].slice(-60000)); set('may.luc', Date.now());
    return dem;
  }

  if (on) {
    /* Gửi vào biểu mẫu thì gom lại rồi mới gửi, để cột câu trả lời không quá dài. */
    addEventListener('hh7:log', ev => { queue(ev.detail.who, [ev.detail.e], script && !ev.detail.quiet); if (!script && !ev.detail.quiet) sapGui(); });
    /* Lần đầu gửi cả nhật kí đã có trên máy, những lần sau chỉ gửi lượt đăng nhập mới. */
    /* Biểu mẫu không báo đã nhận (Google có thể từ chối mà máy không biết), nên gửi lại cho chắc:
       cả nhật kí mỗi 7 ngày, và những việc trong 7 ngày gần đây khi vào học lại sau 6 giờ. Nhận trùng không đếm hai lần. */
    addEventListener('hh7:login', ev => {
      const { who, all } = ev.detail, had = get('guiDu', {}), now = Date.now();
      tamNgung.delete(who.id);
      let h = had[who.id] || {};
      if (typeof h === 'number') h = { du: h, gan: h }; // cách ghi cũ
      const laBieuMau = !script && !fb, du = !h.du || (laBieuMau && now - h.du > 7 * 864e5), gan = !du && laBieuMau && now - (h.gan || 0) > 6 * 36e5;
      queue(who, du ? all : gan ? all.filter(e => e[0] > now - 7 * 864e5) : all.slice(-1), true);
      if (du || gan) { had[who.id] = { du: du ? now : h.du, gan: now }; set('guiDu', had); }
    });
    addEventListener('online', () => flush()); // vừa có mạng lại thì gửi ngay
    if (fb) addEventListener('hh7:user', () => { if (!Auth.user()) flush().then(donThe); });
    addEventListener('pagehide', () => flush(true));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); });
    setInterval(() => flush(), script ? 90000 : 300000); // gửi phần đang chờ
    later(3000); // phần còn đọng từ lần trước
  }

  return { on, reads, fb, pull, flush, code: () => get('may.ma', ''), setCode: v => set('may.ma', String(v).trim()), lastPull: () => get('may.luc', 0),
    /* Tài khoản được cấp: lấy phần nhật kí mới từ Firebase. */
    async keo(all, give) { const r = await TaiKhoan.keo(all, give); set('may.luc', Date.now()); return r; },
    /* Tự cập nhật qua bảng đã công bố (khi gom bằng Biểu mẫu). */
    coKhoa: !!(on && form && khoa), giaiMa, docBang, chuanLink, tinhTrang: () => get('may.tt', null),
    bang: () => (on && form && khoa && get('may.link', '') && get('may.xem', '') ? get('may.link', '') : ''),
    /* Không có đường liên kết thì chỉ lưu mã xem, để mở các câu trả lời dán tay. */
    async batBang(link, ma) { const l = chuanLink(link); if (String(link).trim() && !l) throw new Error('lien-ket'); await moKhoa(ma); set('may.link', l); set('may.xem', ma.trim()); set('may.roi', []); set('may.tt', null); return !!l; },
    tatBang() { set('may.link', ''); set('may.xem', ''); set('may.roi', []); set('may.tt', null); rieng = null; } };
})();
