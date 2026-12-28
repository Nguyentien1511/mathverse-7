/* Thống kê: giáo viên xem cả lớp, học sinh xem kết quả của mình và gửi cho thầy cô. */
const Report = (() => {
  const root = () => document.getElementById('report');
  const { esc, fnv } = Auth;
  const DAY = 864e5, downloads = window.claude?.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null);
  let cls = '', range = 'all', picked = null, note = '';

  /* ---- Tổng hợp nhật kí ---- */
  const since = () => range === 'today' ? new Date().setHours(0, 0, 0, 0) : range === 'week' ? Date.now() - 7 * DAY : range === 'month' ? Date.now() - 30 * DAY : 0;
  function sum(list, from = 0) {
    const s = { logins: 0, sec: 0, last: 0, n: 0, ok: 0, sims: Object.create(null), done: new Map(), sol: new Set(), games: Object.create(null), plays: 0, lessons: new Set(), ins: [], tests: [] };
    for (const [t, type, a, b] of [...list].sort((x, y) => x[0] - y[0])) {
      if (type === 'd') { if (b) s.done.set(a, t); else s.done.delete(a); } // bỏ dấu thì không tính nữa
      if (t < from) continue;
      s.last = Math.max(s.last, t);
      if (type === 'in') { s.logins++; s.sec += b || 0; s.ins.push([t, b || 0]); }
      else if (type === 'q') { const m = s.sims[a] || (s.sims[a] = [0, 0]); m[1]++; s.n++; if (b) { m[0]++; s.ok++; } }
      else if (type === 's') s.sol.add(a);
      else if (type === 'g') { const g = s.games[a] || (s.games[a] = { plays: 0, best: 0 }); g.plays++; g.best = Math.max(g.best, b); s.plays++; }
      else if (type === 'l') s.lessons.add(a);
      else if (type === 't' && Number.isFinite(b)) s.tests.push([t, a, b]);
    }
    for (const [k, t] of s.done) if (t < from) s.done.delete(k);
    s.stars = Object.values(s.games).reduce((n, g) => n + Games.stars(g.best), 0);
    return s;
  }

  /* ---- Tên hiển thị ---- */
  const simName = id => SIMS.find(m => m.id === id)?.name || id;
  const gameName = id => Games.list.find(g => g.id === id)?.name || id;
  const section = id => BOOK.flatMap(c => c.sections).find(s => s.id === id);
  const short = id => { const t = section(id)?.title || id; return t.match(/^Bài \d+/)?.[0] || t; };
  const exName = key => { const [a, b, p] = key.split(':'); return b === undefined ? `Bài ${a}` : `${HH7_NAME(b)} (${short(a)}${p ? `, tr. ${p}` : ''})`; };
  const time = sec => sec < 60 ? (sec ? 'dưới 1 phút' : '0 phút') : sec < 3600 ? `${Math.round(sec / 60)} phút` : `${Math.floor(sec / 3600)} giờ ${Math.round(sec % 3600 / 60)} phút`;
  const date = t => t ? new Date(t).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';
  const rate = (ok, n) => n ? `${Math.round(ok / n * 100)}%` : '—';
  /* Điểm kiểm tra lưu theo phần trăm, hiển thị theo thang 10. */
  const mark = v => (Math.round(v) / 10).toLocaleString('vi-VN');
  const avg = tests => tests.length ? mark(tests.reduce((n, x) => n + x[2], 0) / tests.length) : '—';
  const examName = id => Pages.EXAMS.find(e => e[0] === id)?.[1] || id;

  /* ---- Mảnh giao diện ---- */
  const cards = list => `<div class="r-cards">${list.map(([label, value, sub]) => `<div><span>${label}</span><b>${value}</b>${sub ? `<small>${sub}</small>` : ''}</div>`).join('')}</div>`;
  const bars = sims => Object.entries(sims).map(([id, [ok, n]]) => `<div class="stat"><span>${esc(simName(id))}</span><b><i style="width:${ok / n * 100}%"></i></b><span>${ok}/${n}</span></div>`).join('');
  const table = (head, rows) => `<div class="r-scroll"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  function detail(s) {
    const games = Object.entries(s.games);
    return `<div class="r-cols">
      <section><h3>Bài kiểm tra (${s.tests.length})</h3>${s.tests.length ? `<ul class="r-logins">${s.tests.slice(-8).reverse().map(([t, id, v]) => `<li>${date(t)} · ${esc(examName(id))}: <b>${mark(v)}</b>/10</li>`).join('')}</ul>` : '<p class="small">Chưa làm đề nào.</p>'}</section>
      <section><h3>Luyện tập theo mô hình</h3>${bars(s.sims) || '<p class="small">Chưa làm câu nào.</p>'}</section>
      <section><h3>Trò chơi</h3>${games.length ? table(['Trò', 'Lượt', 'Cao nhất', 'Sao'], games.map(([id, g]) => `<tr><th scope="row">${esc(gameName(id))}</th><td>${g.plays}</td><td>${g.best}</td><td>${Games.stars(g.best)}</td></tr>`)) : '<p class="small">Chưa chơi trò nào.</p>'}</section>
      <section><h3>Bài đã đánh dấu “làm được” (${s.done.size})</h3>${s.done.size ? `<ul class="r-chips">${[...s.done.keys()].map(k => `<li${s.sol.has(k) ? ' class="seen" title="Có mở lời giải"' : ''}>${esc(exName(k))}</li>`).join('')}</ul><p class="small">Đây là phần học sinh tự đánh dấu. Ô tô vàng: có mở lời giải.</p>` : '<p class="small">Chưa đánh dấu bài nào.</p>'}</section>
      <section><h3>Bài học đã mở (${s.lessons.size})</h3><p>${[...s.lessons].map(short).map(esc).join(', ') || '<span class="small">Chưa mở bài nào.</span>'}</p>
        <h3>Đăng nhập gần đây</h3>${s.ins.length ? `<ul class="r-logins">${s.ins.slice(-8).reverse().map(([t, sec]) => `<li>${date(t)} · ${time(sec)}</li>`).join('')}</ul>` : '<p class="small">Chưa có.</p>'}</section></div>`;
  }
  const filters = withClass => `<div class="r-filters">${withClass ? `<label>Lớp <select data-f="cls"><option value="">Tất cả</option>${[...new Set(Object.values(Auth.users()).map(u => u.cls))].sort().map(c => `<option ${c === cls ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>` : ''}
    <label>Thời gian <select data-f="range">${[['all', 'Tất cả'], ['today', 'Hôm nay'], ['week', '7 ngày qua'], ['month', '30 ngày qua']].map(([v, n]) => `<option value="${v}" ${v === range ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`;

  /* ---- Trang giáo viên ---- */
  const rows = () => Object.entries(Auth.users()).filter(([, u]) => !cls || u.cls === cls)
    .map(([id, u]) => ({ id, u, s: sum(Auth.events(id), since()) }))
    .sort((a, b) => a.u.cls.localeCompare(b.u.cls, 'vi') || a.u.name.split(' ').at(-1).localeCompare(b.u.name.split(' ').at(-1), 'vi') || a.u.name.localeCompare(b.u.name, 'vi'));
  function teacher() {
    const list = rows(), total = f => list.reduce((n, r) => n + f(r.s), 0);
    const n = total(s => s.n), ok = total(s => s.ok);
    const weak = Object.create(null);
    for (const { s } of list) for (const [id, [a, b]] of Object.entries(s.sims)) { const w = weak[id] || (weak[id] = [0, 0]); w[0] += a; w[1] += b; }
    const hard = Object.entries(weak).filter(([, [a, b]]) => b >= 3 && a / b < 0.7).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]).slice(0, 3);
    const chosen = list.find(r => r.id === picked);
    return `<h1>Thống kê học sinh</h1><p class="r-lead">Số liệu lưu trên máy này. Học sinh học ở máy khác thì gửi mã kết quả, thầy cô dán vào mục “Nhận kết quả”.</p>
      ${filters(true)}
      ${cards([['Học sinh', list.length, `${list.filter(r => r.s.last).length} em có hoạt động`], ['Lượt đăng nhập', total(s => s.logins)], ['Thời gian học', time(total(s => s.sec))], ['Luyện tập đúng', rate(ok, n), `${ok}/${n} câu`], ['Bài đánh dấu làm được', total(s => s.done.size)], ['Lượt chơi trò chơi', total(s => s.plays)], ['Điểm kiểm tra TB', avg(list.flatMap(r => r.s.tests)), `${total(s => s.tests.length)} bài`]])}
      ${hard.length ? `<p class="r-weak"><b>Nội dung cần ôn</b> (đúng dưới 70%): ${hard.map(([id, [a, b]]) => `${esc(simName(id))} ${rate(a, b)}`).join(' · ')}</p>` : ''}
      ${list.length ? table(['Họ tên', 'Lớp', 'Đăng nhập', 'Lần cuối', 'Thời gian', 'Luyện tập đúng', 'Kiểm tra TB', 'Bài làm được', 'Trò chơi'], list.map(({ id, u, s }) =>
        `<tr${id === picked ? ' class="on"' : ''}><th scope="row"><button type="button" data-pick="${esc(id)}" aria-expanded="${id === picked}">${esc(u.name)}</button></th><td>${esc(u.cls)}</td><td>${s.logins}</td><td>${date(s.last)}</td><td>${time(s.sec)}</td><td>${s.n ? `${s.ok}/${s.n}` : '—'}</td><td>${avg(s.tests)}</td><td>${s.done.size}</td><td>${s.plays ? `${s.plays} lượt · ${s.stars}★` : '—'}</td></tr>`))
        : '<p class="r-empty">Chưa có học sinh nào. Học sinh bấm “Đăng nhập” trên máy này, hoặc thầy cô dán mã kết quả các em gửi.</p>'}
      ${chosen ? `<div class="r-detail"><h2>${esc(chosen.u.name)} · Lớp ${esc(chosen.u.cls)}</h2>${detail(chosen.s)}<div class="btns"><button type="button" data-act="pin">Đặt lại mã PIN</button><button type="button" data-act="remove">Xoá học sinh này</button></div></div>` : ''}
      <section class="r-box"><h2>Nhận kết quả từ máy khác</h2><label for="r-in">Dán mã học sinh gửi (dán được nhiều mã cùng lúc)</label><textarea id="r-in" rows="3" placeholder="HH7Z.…"></textarea>
        <div class="btns"><button type="button" class="main" data-act="import">Nhập mã</button><label class="filebtn">Chọn tệp kết quả<input type="file" id="r-files" accept=".txt,text/plain" multiple></label></div></section>
      <section class="r-box"><h2>Xuất và quản lí</h2><div class="btns"><button type="button" data-act="csv">Tải bảng điểm (CSV)</button><button type="button" data-act="copy">Sao chép bảng để dán vào Excel</button><button type="button" data-act="wipe">Xoá toàn bộ dữ liệu học sinh</button></div>
        <details><summary>Đổi mật khẩu giáo viên</summary><div class="r-pw"><input type="password" id="r-pw" placeholder="Mật khẩu mới" aria-label="Mật khẩu mới" autocomplete="new-password"><input type="password" id="r-pw2" placeholder="Nhập lại" aria-label="Nhập lại mật khẩu" autocomplete="new-password"><button type="button" data-act="pw">Đổi</button></div></details></section>`;
  }

  /* ---- Trang học sinh ---- */
  function student(me) {
    const s = sum(Auth.events(me.id), since());
    return `<h1>Kết quả của em</h1><p class="r-lead">${esc(me.name)} · Lớp ${esc(me.cls)}</p>${filters(false)}
      ${cards([['Lượt đăng nhập', s.logins], ['Thời gian học', time(s.sec)], ['Luyện tập đúng', rate(s.ok, s.n), `${s.ok}/${s.n} câu`], ['Bài đánh dấu làm được', s.done.size], ['Sao trò chơi', `${s.stars}★`, `${s.plays} lượt chơi`]])}
      ${detail(s)}
      <section class="r-box"><h2>Gửi kết quả cho thầy cô</h2><p>Nếu em học ở máy riêng, hãy sao chép mã hoặc tải tệp rồi gửi cho thầy cô.</p>
        <div class="btns"><button type="button" class="main" data-act="code">Sao chép mã kết quả</button><button type="button" data-act="file">Tải tệp kết quả</button></div></section>`;
  }

  /* ---- Mã kết quả ---- */
  const b64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192)); return btoa(s); };
  const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
  async function pack(id) {
    const u = Auth.users()[id], data = JSON.stringify({ v: 1, n: u.name, c: u.cls, e: Auth.events(id) });
    let bytes = new TextEncoder().encode(data), tag = 'J';
    if (window.CompressionStream) { bytes = await pipe(bytes, new CompressionStream('deflate-raw')); tag = 'Z'; }
    return `HH7${tag}.${b64(bytes)}.${fnv(data)}`;
  }
  const KINDS = ['in', 'q', 'd', 's', 'g', 'l', 't'];
  async function unpack(code) {
    if (code.length > 2e6) throw new Error('mã quá dài');
    const [head, body, check] = code.split('.');
    let bytes = Uint8Array.from(atob(body), c => c.charCodeAt(0));
    if (head === 'HH7Z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
    const data = new TextDecoder().decode(bytes);
    if (fnv(data) !== check) throw new Error('mã bị sửa hoặc thiếu');
    const o = JSON.parse(data), now = Date.now();
    if (o.v !== 1 || typeof o.n !== 'string' || typeof o.c !== 'string' || !Array.isArray(o.e) || o.e.length > 20000) throw new Error('mã không đúng dạng');
    // chỉ nhận đúng kiểu dữ liệu, giá trị ngoài khoảng bị bỏ
    const list = o.e.filter(e => Array.isArray(e) && Number.isFinite(e[0]) && e[0] > 0 && e[0] < now + DAY && KINDS.includes(e[1]) && typeof e[2] === 'string' && e[2].length <= 80
      && (e[3] === undefined || (Number.isFinite(e[3]) && e[3] >= 0 && e[3] <= (e[1] === 'in' ? 86400 : 100)))).map(e => e.slice(0, 4));
    return { n: o.n, c: o.c, e: list };
  }
  async function receive(text) {
    const flat = text.replace(/\s+/g, ''), codes = flat.match(/HH7[ZJ]\.[A-Za-z0-9+/=]+\.[0-9a-f]{8}/g) || [];
    if (!codes.length) return flat.includes('HH7') ? 'Mã bị thiếu. Hãy sao chép lại toàn bộ mã.' : 'Không thấy mã kết quả nào.';
    const got = []; let bad = 0;
    for (const code of codes) {
      try { const d = await unpack(code), who = Auth.merge(d.n, d.c, d.e); if (who) got.push(`${who.name} (${who.cls})`); else bad++; } catch { bad++; }
    }
    return `${got.length ? `Đã nhập kết quả của ${[...new Set(got)].join(', ')}.` : ''}${bad ? ` Có ${bad} mã bị hỏng, không nhập được.` : ''}`.trim();
  }

  /* ---- Xuất bảng ---- */
  function sheet() {
    const head = ['Họ tên', 'Lớp', 'Lượt đăng nhập', 'Đăng nhập lần cuối', 'Thời gian học (phút)', 'Câu luyện tập đúng', 'Câu luyện tập đã làm', 'Tỉ lệ đúng', 'Bài đánh dấu làm được', 'Lời giải đã mở', 'Lượt chơi', 'Tổng sao', 'Số bài kiểm tra', 'Điểm kiểm tra TB (thang 10)', ...Games.list.map(g => `${g.name} (điểm cao nhất)`)];
    return [head, ...rows().map(({ u, s }) => [u.name, u.cls, s.logins, date(s.last), Math.round(s.sec / 60), s.ok, s.n, rate(s.ok, s.n), s.done.size, s.sol.size, s.plays, s.stars, s.tests.length, s.tests.length ? avg(s.tests) : '', ...Games.list.map(g => s.games[g.id]?.best ?? '')])];
  }
  const safe = v => { const s = String(v); return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; }; // không cho Excel chạy như công thức
  const csv = () => '\uFEFF' + sheet().map(r => r.map(v => { const s = safe(v); return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(';')).join('\r\n');
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'hs';
  async function save(filename, data) {
    try {
      const dl = await downloads;
      if (dl) await dl.save({ filename, data });
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/plain;charset=utf-8' })); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
      return `Đã tải ${filename}.`;
    } catch (e) { return e?.code === 'declined' ? 'Đã huỷ tải tệp.' : 'Không tải được tệp ở đây. Hãy dùng nút sao chép.'; }
  }
  async function copy(text, done) {
    try { await navigator.clipboard.writeText(text); say(done); }
    catch {
      const box = Object.assign(document.createElement('textarea'), { className: 'copybox', rows: 6, value: text, readOnly: true, ariaLabel: 'Nội dung để sao chép' });
      root().querySelector('.copybox')?.remove(); root().querySelector('.r-msg').after(box); box.select(); say('Trình duyệt không cho tự sao chép. Hãy bấm Ctrl+C (hoặc giữ tay chọn “Sao chép”).');
    }
  }
  const say = t => { note = t; const el = root().querySelector('.r-msg'); if (el) { el.textContent = t; el.hidden = !t; } };

  /* ---- Vẽ trang và xử lí nút ---- */
  function draw() {
    const me = Auth.user(), el = root();
    el.innerHTML = `<div class="r-wrap">${!me ? '<h1>Thống kê</h1><p>Đăng nhập để xem kết quả học tập.</p><div class="btns"><button type="button" class="main" data-act="login">Đăng nhập</button></div>' : me.role === 'gv' ? teacher() : student(me)}
      <p class="r-msg" role="status"${note ? '' : ' hidden'}>${esc(note)}</p></div>`;
  }
  const open = () => { note = ''; draw(); };
  const redraw = msg => { const y = root().scrollTop, x = scrollY; note = msg || ''; draw(); root().scrollTop = y; scrollTo(0, x); };
  /* Nút cần bấm hai lần mới làm, tránh xoá nhầm. */
  const sure = btn => { if (btn.dataset.sure) return true; const was = btn.textContent; btn.dataset.sure = 1; btn.textContent = 'Bấm lần nữa để xác nhận'; setTimeout(() => { delete btn.dataset.sure; btn.textContent = was; }, 5000); return false; };

  addEventListener('DOMContentLoaded', () => {
    const el = root();
    el.addEventListener('change', async e => {
      const f = e.target.dataset.f;
      if (f) { if (f === 'cls') cls = e.target.value; else range = e.target.value; redraw(); el.querySelector(`[data-f=${f}]`)?.focus(); }
      else if (e.target.id === 'r-files') { const text = (await Promise.all([...e.target.files].slice(0, 100).map(x => x.size < 2e6 ? x.text() : ''))).join('\n'); redraw(await receive(text)); }
    });
    el.addEventListener('click', async e => {
      const t = e.target.closest('button'); if (!t) return;
      const me = Auth.user(), act = t.dataset.act;
      if (t.dataset.pick !== undefined) { picked = picked === t.dataset.pick ? null : t.dataset.pick; redraw(); el.querySelector('.r-detail')?.scrollIntoView({ block: 'nearest' }); }
      else if (act === 'login') Auth.open();
      else if (!me) redraw();
      else if (act === 'code') copy(await pack(me.id), 'Đã sao chép mã. Em dán vào tin nhắn gửi thầy cô.');
      else if (act === 'file') say(await save(`ket-qua-${plain(me.name)}-${plain(me.cls)}.txt`, await pack(me.id)));
      else if (me.role !== 'gv') return;
      else if (act === 'import') { const text = el.querySelector('#r-in').value; redraw(await receive(text)); }
      else if (act === 'csv') say(await save('thong-ke-hinh-hoc-7.csv', csv()));
      else if (act === 'copy') copy(sheet().map(r => r.map(v => safe(v).replace(/[\t\n]/g, ' ')).join('\t')).join('\n'), 'Đã sao chép bảng. Mở Excel rồi dán.');
      else if (act === 'pin') { if (sure(t)) { Auth.resetPin(picked); redraw('Đã đặt lại. Lần đăng nhập tới, học sinh tự đặt mã PIN mới.'); } }
      else if (act === 'remove') { if (sure(t)) { Auth.removeStudent(picked); picked = null; redraw('Đã xoá học sinh và kết quả của em đó.'); } }
      else if (act === 'wipe') { if (sure(t)) { Auth.wipe(); picked = null; redraw('Đã xoá toàn bộ dữ liệu học sinh trên máy này.'); } }
      else if (act === 'pw') say(await Auth.setTeacher(el.querySelector('#r-pw').value, el.querySelector('#r-pw2').value) || 'Đã đổi mật khẩu.');
    });
  });
  addEventListener('hh7:user', () => { picked = null; cls = ''; range = 'all'; note = ''; const el = root(); if (el && !el.hidden) draw(); else if (el) el.innerHTML = ''; });

  return { open, sum };
})();
