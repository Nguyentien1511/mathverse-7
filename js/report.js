/* Thống kê: giáo viên xem cả lớp, học sinh xem kết quả của mình và gửi cho thầy cô. */
const Report = (() => {
  const root = () => document.getElementById('report');
  const { esc, fnv } = Auth;
  const DAY = 864e5, downloads = window.claude?.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null);
  let cls = '', range = 'all', picked = null, note = '', order = 'name', find = '', tab = 'tong-quan', card = null, loc = 'co';

  /* ---- Tổng hợp nhật kí ---- */
  const since = () => range === 'today' ? new Date().setHours(0, 0, 0, 0) : range === 'week' ? Date.now() - 7 * DAY : range === 'month' ? Date.now() - 30 * DAY : 0;
  function sum(list, from = 0) {
    const s = { logins: 0, sec: 0, last: 0, n: 0, ok: 0, sims: Object.create(null), done: new Map(), sol: new Set(), games: Object.create(null), plays: 0, lessons: new Set(), ins: [], tests: [], views: new Map() };
    for (const [t, type, a, b] of [...list].sort((x, y) => x[0] - y[0])) {
      if (type === 'd') { if (b) s.done.set(a, t); else s.done.delete(a); } // bỏ dấu thì không tính nữa
      if (t < from) continue;
      s.last = Math.max(s.last, t);
      if (type === 'in') { s.logins++; s.sec += b || 0; s.ins.push([t, b || 0]); }
      else if (type === 'q') { const m = s.sims[a] || (s.sims[a] = [0, 0]); m[1]++; s.n++; if (b) { m[0]++; s.ok++; } }
      else if (type === 's') s.sol.add(a);
      else if (type === 'g') { const g = s.games[a] || (s.games[a] = { plays: 0, best: 0 }); g.plays++; g.best = Math.max(g.best, b); s.plays++; }
      else if (type === 'l') s.lessons.add(a);
      else if (type === 'v') { const v = s.views.get(a) || [0, 0]; s.views.set(a, [v[0] + 1, t]); }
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
  const exName = key => { const [a, b, p] = key.split(':'); return b === undefined ? (/^\d/.test(a) ? `Bài ${a}` : HH7_NAME(a)) : `${HH7_NAME(b)} (${short(a)}${p ? `, tr. ${p}` : ''})`; };
  const time = sec => sec < 60 ? (sec ? 'dưới 1 phút' : '0 phút') : sec < 3600 ? `${Math.round(sec / 60)} phút` : `${Math.floor(sec / 3600)} giờ ${Math.round(sec % 3600 / 60)} phút`;
  const date = t => t ? new Date(t).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';
  const rate = (ok, n) => n ? `${Math.round(ok / n * 100)}%` : '—';
  /* Điểm kiểm tra lưu theo phần trăm, hiển thị theo thang 10. */
  const mark = v => (Math.round(v) / 10).toLocaleString('vi-VN');
  const avg = tests => tests.length ? mark(tests.reduce((n, x) => n + x[2], 0) / tests.length) : '—';
  const examName = id => Pages.examName(id);

  /* ---- Tiến độ so với cả sách ---- */
  const books = () => BOOK.map(c => ({ c, keys: c.sections.flatMap(s => s.ex.map(e => String(e.n))) })).filter(p => p.keys.length);
  const exTotal = () => books().reduce((n, p) => n + p.keys.length, 0);
  const lessonTotal = () => BOOK.flatMap(c => c.sections).filter(s => s.goals).length;
  /* Đếm trên toàn bộ nhật kí, không theo bộ lọc thời gian: tiến độ là phần đã làm từ trước đến nay. */
  function progress(id) {
    const s = sum(Auth.events(id)), keys = new Set(books().flatMap(p => p.keys));
    /* ex: bài tập SGK ở mục Bài tập; inner: mục em làm ngay trong bài học (HĐ, Luyện tập…), mã có dấu “:”. */
    return { done: s.done, ex: [...s.done.keys()].filter(k => keys.has(k)).length, inner: [...s.done.keys()].filter(k => k.includes(':')).length, lessons: [...s.lessons].filter(x => section(x)?.goals).length };
  }
  const share = (a, b) => b ? Math.round(a / b * 1000) / 10 : 0;
  const pct = (a, b) => { const v = share(a, b); return v > 0 && v < 1 ? '&lt;1%' : `${Math.round(v)}%`; };
  const meter = (a, b) => `<span class="r-meter"><i style="width:${share(a, b)}%"></i></span>`;
  function chapters(p) {
    const list = books();
    return list.map(({ c, keys }) => {
      const n = keys.filter(k => p.done.has(k)).length, twice = list.filter(x => x.c.name === c.name).length > 1;
      return `<div class="stat r-ch"><span>${esc(c.name)}${twice ? ` (tập ${c.tap})` : ''}</span><b><i style="width:${share(n, keys.length)}%"></i></b><span>${n}/${keys.length}</span></div>`;
    }).join('');
  }

  /* ---- Mảnh giao diện ---- */
  /* Ô có mã (phần tử thứ tư) là nút: bấm vào xem danh sách học sinh. */
  const cards = list => `<div class="r-cards">${list.map(([label, value, sub, key]) => {
    const inner = `<span>${label}</span><b>${value}</b>${sub ? `<small>${sub}</small>` : ''}`;
    return key ? `<button type="button" data-card="${key}" aria-expanded="${card === key}">${inner}</button>` : `<div>${inner}</div>`;
  }).join('')}</div>`;
  const bars = sims => Object.entries(sims).map(([id, [ok, n]]) => `<div class="stat"><span>${esc(simName(id))}</span><b><i style="width:${ok / n * 100}%"></i></b><span>${ok}/${n}</span></div>`).join('');
  const table = (head, rows) => `<div class="r-scroll"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  function detail(s, p) {
    const games = Object.entries(s.games);
    return `<section><h3>Tiến độ bài tập theo chương</h3><p>Đã làm ${p.ex}/${exTotal()} bài tập SGK (${pct(p.ex, exTotal())}) · ${p.inner} mục trong bài học · đã mở ${p.lessons}/${lessonTotal()} bài học.</p>${chapters(p)}</section><div class="r-cols">
      <section><h3>Các mục đã xem</h3>${s.views.size ? `<ul class="r-chips">${MUC.filter(([k]) => cuaMuc(s, k).length).map(([k, name]) => `<li>${name}: ${cuaMuc(s, k).reduce((n, [, v]) => n + v[0], 0)} lượt</li>`).join('')}</ul>` : '<p class="small">Chưa có.</p>'}</section>
      <section><h3>Bài kiểm tra (${s.tests.length})</h3>${s.tests.length ? `<ul class="r-logins">${s.tests.slice(-8).reverse().map(([t, id, v]) => `<li>${date(t)} · ${esc(examName(id))}: <b>${mark(v)}</b>/10</li>`).join('')}</ul>` : '<p class="small">Chưa làm đề nào.</p>'}</section>
      <section><h3>Luyện tập theo mô hình</h3>${bars(s.sims) || '<p class="small">Chưa làm câu nào.</p>'}</section>
      <section><h3>Trò chơi</h3>${games.length ? table(['Trò', 'Lượt', 'Cao nhất', 'Sao'], games.map(([id, g]) => `<tr><th scope="row">${esc(gameName(id))}</th><td>${g.plays}</td><td>${g.best}</td><td>${Games.stars(g.best)}</td></tr>`)) : '<p class="small">Chưa chơi trò nào.</p>'}</section>
      <section><h3>Bài đã đánh dấu “làm được” (${s.done.size})</h3>${s.done.size ? `<ul class="r-chips">${[...s.done.keys()].map(k => `<li${s.sol.has(k) ? ' class="seen" title="Có mở lời giải"' : ''}>${esc(exName(k))}</li>`).join('')}</ul><p class="small">Đây là phần học sinh tự đánh dấu. Ô tô vàng: có mở lời giải.</p>` : '<p class="small">Chưa đánh dấu bài nào.</p>'}</section>
      <section><h3>Bài học đã mở (${s.lessons.size})</h3><p>${[...s.lessons].map(short).map(esc).join(', ') || '<span class="small">Chưa mở bài nào.</span>'}</p>
        <h3>Đăng nhập gần đây</h3>${s.ins.length ? `<ul class="r-logins">${s.ins.slice(-8).reverse().map(([t, sec]) => `<li>${date(t)} · ${time(sec)}</li>`).join('')}</ul>` : '<p class="small">Chưa có.</p>'}</section></div>`;
  }
  const filters = withClass => `<div class="r-filters">${withClass ? `<label>Lớp <select data-f="cls"><option value="">Tất cả</option>${[...new Set(Object.values(Auth.users()).map(u => u.cls))].sort().map(c => `<option ${c === cls ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>` : ''}
    <label>Thời gian <select data-f="range">${[['all', 'Tất cả'], ['today', 'Hôm nay'], ['week', '7 ngày qua'], ['month', '30 ngày qua']].map(([v, n]) => `<option value="${v}" ${v === range ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    ${withClass ? `<label>Sắp xếp <select data-f="order">${[['name', 'Theo tên'], ['logins', 'Truy cập nhiều nhất'], ['progress', 'Tiến độ cao nhất']].map(([v, n]) => `<option value="${v}" ${v === order ? 'selected' : ''}>${n}</option>`).join('')}</select></label>` : ''}</div>`;

  /* ---- Trang giáo viên ---- */
  /* Lần đăng nhập đầu, gần nhất và số lượt trong 7 ngày: tính trên toàn bộ nhật kí. */
  function signIns(id) {
    const times = Auth.events(id).filter(e => e[1] === 'in').map(e => e[0]);
    return { first: times.length ? Math.min(...times) : 0, lastIn: times.length ? Math.max(...times) : 0, week: times.filter(t => t >= midnight(6)).length };
  }
  const byName = (a, b) => a.u.cls.localeCompare(b.u.cls, 'vi') || a.u.name.split(' ').at(-1).localeCompare(b.u.name.split(' ').at(-1), 'vi') || a.u.name.localeCompare(b.u.name, 'vi');
  const ORDERS = { name: byName, logins: (a, b) => b.s.logins - a.s.logins || byName(a, b), progress: (a, b) => b.p.ex - a.p.ex || byName(a, b) };
  /* Em nào không nằm trong danh sách lớp đã tải lên. Danh sách tải trước khi có đánh dấu thì nhận ra theo giờ tải:
     tài khoản chưa có mã PIN và chưa có nhật kí chỉ có thể do tải danh sách tạo ra. */
  function offList() {
    const all = Object.entries(Auth.users());
    const lots = all.filter(([id, u]) => !u.tu && !u.ds && !u.pin && !Auth.events(id).length).map(([, u]) => u.created);
    const onList = ([, u]) => !!u.ds || !u.tu && lots.some(t => Math.abs(t - u.created) < 1000);
    return new Set(all.some(onList) ? all.filter(x => !onList(x)).map(x => x[0]) : []); // chưa có danh sách: không đánh dấu ai
  }
  const ghiChu = r => r.u?.tu && !r.u.ds ? 'Tự đăng ký' : r.off ? 'Ngoài danh sách' : '';
  const tag = r => ghiChu(r) ? ` <span class="r-ngoai">${ghiChu(r)}</span>` : '';
  const rows = () => {
    const off = offList();
    return Object.entries(Auth.users()).filter(([, u]) => !cls || u.cls === cls)
      .map(([id, u]) => ({ id, u, off: off.has(id), s: sum(Auth.events(id), since()), p: progress(id), ...signIns(id) }))
      .sort(ORDERS[order]);
  };
  /* ---- Lượt đăng nhập theo ngày, biểu đồ và bảng theo lớp ---- */
  const midnight = back => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - back); return d.getTime(); };
  /* “Làm bài tập”: đánh dấu một bài làm được, trả lời câu luyện tập hoặc nộp đề kiểm tra. */
  const worked = s => s.done.size > 0 || s.n > 0 || s.tests.length > 0;
  function byDay(list, n) {
    const days = Array.from({ length: n }, (_, i) => ({ t: midnight(n - 1 - i), logins: 0, who: new Set(), work: new Set(), done: 0, q: 0 }));
    for (const { id } of list) for (const [t, type, , b] of Auth.events(id)) {
      let i = days.length - 1;
      while (i >= 0 && t < days[i].t) i--;
      if (i < 0) continue;
      const day = days[i];
      day.who.add(id);
      if ((type === 'd' && b) || type === 'q' || type === 't') day.work.add(id);
      if (type === 'in') day.logins++; else if (type === 'd' && b) day.done++; else if (type === 'q') day.q++;
    }
    return days;
  }
  const dm = t => new Date(t).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  const weekday = t => new Date(t).toLocaleDateString('vi-VN', { weekday: 'short' });
  function columns(days, value, tipOf) {
    const max = Math.max(1, ...days.map(value));
    return `<ul class="ch-cols">${days.map((d, i) => {
      const v = value(d), tip = tipOf(d), label = v && (v === max || i === days.length - 1) ? v : '';
      return `<li tabindex="0" data-tip="${tip}" aria-label="${tip}"><span class="ch-bar"><b>${label}</b><i style="height:${Math.round(v / max * 112)}px"></i></span><small>${dm(d.t)}</small></li>`;
    }).join('')}</ul>`;
  }
  function dayCharts(list) {
    const days = byDay(list, 14), total = days.reduce((n, d) => n + d.logins, 0);
    const lines = days.slice().reverse().map(d => `<tr><th scope="row">${weekday(d.t)} ${dm(d.t)}</th><td>${d.logins}</td><td>${d.who.size}</td><td>${d.work.size}</td><td>${d.done}</td><td>${d.q}</td></tr>`);
    return `<figure class="ch" data-c="truy-cap"><figcaption>Lượt truy cập 14 ngày gần đây <span>${total} lượt</span></figcaption>${columns(days, d => d.logins, d => `${dm(d.t)}: ${d.logins} lượt truy cập, ${d.who.size} em`)}</figure>
      <figure class="ch" data-c="lam-bai"><figcaption>Học sinh làm bài tập 14 ngày gần đây</figcaption>${columns(days, d => d.work.size, d => `${dm(d.t)}: ${d.work.size} em làm bài`)}</figure>
      <details class="ch-wide" data-t="ngay"><summary>Xem bảng theo ngày</summary>${table(['Ngày', 'Lượt truy cập', 'Số em', 'Em làm bài tập', 'Bài đánh dấu làm được', 'Câu luyện tập'], lines)}</details>`;
  }
  const hbars = (title, lines) => `<figure class="ch"><figcaption>${title}</figcaption><ul class="ch-rows">${lines.map(([label, value, width, tip]) => `<li tabindex="0" data-tip="${tip}" aria-label="${label}: ${tip}"><span>${label}</span><b><i style="width:${width}%"></i></b><em>${value}</em></li>`).join('')}</ul></figure>`;
  /* Chỉ tính các chương (nhóm có bài học), như biểu đồ của trang cũ. */
  function chapterChart(list) {
    return hbars('Tỉ lệ hoàn thành từng chương', books().filter(({ c }) => c.sections.some(s => s.goals)).map(({ c, keys }) => {
      const done = list.reduce((n, r) => n + keys.filter(k => r.p.done.has(k)).length, 0), total = keys.length * list.length;
      return [esc(c.name), total ? pct(done, total) : '—', share(done, total), `${done}/${total} lượt bài được đánh dấu`];
    }));
  }
  function scoreChart(list) {
    const scores = list.map(r => r.s.tests.length ? r.s.tests.reduce((n, x) => n + x[2], 0) / r.s.tests.length : null);
    return hbars('Phân bố điểm kiểm tra trung bình', [['Xuất sắc (từ 8,5)', v => v !== null && v >= 85], ['Khá – Tốt (6,5 đến dưới 8,5)', v => v !== null && v >= 65 && v < 85], ['Đang tiến bộ (dưới 6,5)', v => v !== null && v < 65], ['Chưa làm kiểm tra', v => v === null]].map(([label, fits]) => {
      const n = scores.filter(fits).length;
      return [label, n, share(n, list.length), `${n} trên ${list.length} em`];
    }));
  }
  function byClass(list) {
    const classes = [...new Set(list.map(r => r.u.cls))].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }));
    if (!classes.length) return '';
    return `<section class="r-box" data-t="lop"><h2>Theo lớp</h2>${table(['Lớp', 'Học sinh', 'Lượt truy cập', 'Em truy cập 7 ngày qua', 'Em làm bài tập', 'Tiến độ hoàn thành'], classes.map(c => {
      const g = list.filter(r => r.u.cls === c);
      return `<tr><th scope="row">${esc(c)}</th><td>${g.length}</td><td>${g.reduce((n, r) => n + r.s.logins, 0)}</td><td>${g.filter(r => r.week).length}</td><td>${g.filter(r => worked(r.s)).length}</td><td>${pct(g.reduce((n, r) => n + r.p.ex, 0), g.length * exTotal())}</td></tr>`;
    }))}</section>`;
  }
  /* Tìm theo tên, không cần gõ dấu; chỉ ẩn dòng nên ô tìm không bị mất chữ. */
  function applyFind() {
    const want = find.trim() ? plain(find).toLowerCase() : '';
    root().querySelectorAll('[data-t=hs] tbody tr').forEach(tr => { tr.hidden = !!want && !plain(tr.querySelector('th').textContent).toLowerCase().includes(want); });
  }
  /* Công thức lọc: chỉ những câu trả lời đã mã hoá mới được đưa sang trang tính công bố. */
  const CONG_THUC = `=FILTER('Câu trả lời biểu mẫu 1'!B:B; LEFT('Câu trả lời biểu mẫu 1'!B:B; 5)="HH7E.")`;
  /* Lần đọc gần nhất thấy gì trong bảng công bố: để biết số liệu đang tắc ở khâu nào. */
  function tinhTrang() {
    const t = Sync.tinhTrang();
    if (!t) return '';
    const canh = [];
    if (t.lo) canh.push('Đường liên kết đang công bố cả trang câu trả lời, có thể lộ tên học sinh. Hãy ngừng công bố, rồi chỉ công bố trang XemTrang.');
    if (t.ct) canh.push('Công thức trong trang XemTrang đang báo lỗi. Kiểm tra tên trang chứa câu trả lời trong công thức.');
    else if (!t.co) canh.push('Bảng công bố chưa có kết quả nào. Mở trang XemTrang: ô A1 phải hiện các dòng bắt đầu bằng HH7E. Nếu hiện #N/A thì chưa có kết quả mới nào tới biểu mẫu.');
    if (t.hong) canh.push(`Có ${t.hong} kết quả không mở được bằng mã xem này.`);
    return (t.co ? `<p>Bảng công bố đang có <b>${t.co}</b> kết quả do máy học sinh gửi về.${t.moi ? ` Việc mới nhất của học sinh: <b>${date(t.moi)}</b>.` : ''}</p>` : '') + canh.map(c => `<p class="r-canh">⚠ ${c}</p>`).join('');
  }
  function bieuMau() {
    const last = Sync.lastPull();
    if (Sync.bang()) return `<section class="r-connect"><p><b>✔ Tự cập nhật đang bật.</b> Trang tự đọc bảng đã công bố 5 phút một lần; muốn xem ngay thì bấm Cập nhật ngay. <span class="r-when">${last ? `Lần cuối: ${date(last)}.` : 'Chưa tải lần nào.'}</span></p>${tinhTrang()}<div class="btns"><button type="button" class="main" data-act="sync">Cập nhật ngay</button><button type="button" data-act="resync">Tải lại toàn bộ</button><button type="button" data-act="bang-tat">Tắt tự cập nhật</button></div></section>`;
    return `<section class="r-connect"><p class="r-canh"><b>⚠ Máy này chưa bật tự cập nhật, nên các số bên dưới chỉ gồm học sinh đăng nhập trên chính máy này.</b></p><p>Kết quả từ máy khác vẫn được gửi vào Google Biểu mẫu. Bật một lần trên máy này để số liệu tự hiện ở đây.</p>
      <ol class="r-steps"><li>Trong bảng tính, thêm một trang tính mới tên <b>XemTrang</b>, dán công thức này vào ô A1: <code>${esc(CONG_THUC)}</code> <button type="button" data-act="bang-ct">Sao chép công thức</button></li>
      <li>Chọn <b>Tệp → Chia sẻ → Công bố lên web</b>, chọn <b>XemTrang</b> và dạng <b>.csv</b>, bấm <b>Công bố</b> rồi sao chép đường liên kết.</li>
      <li>Dán đường liên kết và mã xem vào hai ô dưới đây.</li></ol>
      <label for="r-link"><b>Đường liên kết đã công bố</b></label><div class="r-code"><input type="url" id="r-link" autocomplete="off" placeholder="https://docs.google.com/spreadsheets/d/e/…/pub?…"></div>
      <label for="r-xem"><b>Mã xem</b> (chỉ thầy cô giữ)</label><div class="r-code"><input type="password" id="r-xem" autocomplete="off"><button type="button" class="main" data-act="bang-bat">Bật tự cập nhật</button></div>
      <p class="small">Công thức báo lỗi thì đổi dấu ; thành dấu phẩy, và gõ đúng tên trang tính chứa câu trả lời.</p>
      <p class="small">Không thấy mục “Công bố lên web”? Chỉ nhập mã xem rồi bấm Bật, sau đó dán câu trả lời ở thẻ Xuất &amp; quản lí.</p></section>`;
  }
  function connect() {
    if (window.claude) return '';
    if (Sync.fb) {
      const last = Sync.lastPull();
      return `<section class="r-connect"><p><b>✔ Học sinh đăng nhập bằng tài khoản được cấp hoặc tự đăng ký.</b> Số liệu từ mọi máy tự về mỗi phút. <span class="r-when">${last ? `Lần cuối: ${date(last)}.` : 'Chưa tải lần nào.'}</span></p><div class="btns"><button type="button" class="main" data-act="sync">Cập nhật ngay</button><button type="button" data-act="resync">Tải lại toàn bộ</button><button type="button" data-tab="tai-khoan">Tạo, in tài khoản</button><button type="button" data-act="list">Tải danh sách về</button></div></section>`;
    }
    if (!Sync.on) return `<section class="r-connect"><p><b>⚠ Chưa nối Google Trang tính: hiện chỉ đếm học sinh đăng nhập trên chính máy này.</b></p><p>Em nào dùng điện thoại hoặc máy khác sẽ không hiện ở đây. Nối một lần thì số liệu từ mọi máy tự về.</p><a class="go" href="huong-dan-thong-ke.html">Nối ngay</a></section>`;
    if (!Sync.reads && Sync.coKhoa) return bieuMau();
    if (!Sync.reads) return `<section class="r-connect"><p><b>✔ Đang gom kết quả qua Google Biểu mẫu.</b> Học sinh đăng nhập và làm bài trên máy nào, kết quả cũng tự gửi vào biểu mẫu của thầy cô.</p><p>Để xem ở đây: mở biểu mẫu → <b>Câu trả lời</b> → <b>Liên kết với Trang tính</b>. Trong trang tính, bấm chữ <b>B</b> ở đầu cột, nhấn Ctrl+C, rồi dán vào ô nhập mã.</p><button type="button" class="main" data-tab="xuat">Dán câu trả lời</button></section>`;
    const last = Sync.lastPull();
    return `<section class="r-connect">${Sync.code()
      ? `<p><b>Số liệu từ máy học sinh</b> tự cập nhật mỗi phút. <span class="r-when">${last ? `Lần cuối: ${date(last)}.` : 'Chưa tải lần nào.'}</span></p><div class="btns"><button type="button" class="main" data-act="sync">Cập nhật ngay</button><button type="button" data-act="resync">Tải lại toàn bộ</button><button type="button" data-act="forget">Đổi mã đọc</button></div>`
      : `<label for="r-code"><b>Mã đọc số liệu</b> (mã thầy cô đặt trong Apps Script). Chỉ nhập trên máy của thầy cô.</label><div class="r-code"><input type="password" id="r-code" autocomplete="off"><button type="button" class="main" data-act="sync">Tải số liệu</button></div>`}</section>`;
  }
  const WHY = { PERMISSION_DENIED: 'Google không cho đọc: kiểm tra email giáo viên trong luật bảo mật của Firestore.', 'chua-dang-nhap': 'Thầy cô đăng xuất rồi đăng nhập lại.', TOKEN_EXPIRED: 'Thầy cô đăng xuất rồi đăng nhập lại.', INVALID_REFRESH_TOKEN: 'Thầy cô đăng xuất rồi đăng nhập lại.', mang: 'Không kết nối được. Kiểm tra mạng.',
    bang: 'Chưa đọc được bảng đã công bố. Kiểm tra đường liên kết (dạng .csv) và mạng.', 'sai-ma-xem': 'Mã xem chưa đúng.', 'sai-ma': 'Mã đọc chưa đúng.', 'chua-dat-ma': 'Trong Apps Script, mã giáo viên chưa được đổi (cần ít nhất 8 kí tự).', khoa: 'Nhập sai mã nhiều lần. Chờ 10 phút rồi thử lại.' };
  let pulling = false, daVe = '';
  const doiTinhTrang = () => JSON.stringify(Sync.tinhTrang()) !== daVe;
  /* Tải phần mới từ Google Trang tính; chỉ vẽ lại khi giáo viên không đang gõ dở. */
  async function sync(all = false, quiet = false, cach = 300000) {
    if (!(Sync.fb || (Sync.reads ? Sync.code() : Sync.bang())) || pulling || !Auth.isTeacher()) return;
    /* Tài khoản được cấp: số liệu về ngay, nên tự tải mỗi phút. */
    const nghi = Sync.fb ? (cach < 300000 ? 10000 : 55000) : cach;
    /* Bảng công bố của Google chỉ đổi vài phút một lần, nên tự tải cách nhau ít nhất 5 phút. */
    if (quiet && !Sync.reads && Date.now() - Sync.lastPull() < nghi) return;
    pulling = true;
    let msg = '', got = 0;
    if (!quiet) say('Đang tải số liệu…');
    try {
      const nhan = (n, c, e) => Auth.merge(n, c, valid(e));
      if (Sync.fb) { const r = await Sync.keo(all, nhan); got = r.so; Auth.importRoster(r.hoSo.map(u => [u.name, u.cls, u.tu])); }
      else got = Sync.reads ? await Sync.pull(all, nhan) : await Sync.docBang(all, nhan);
      msg = got ? `Đã nhận ${got} mục mới.` : 'Chưa có số liệu mới.';
    } catch (e) { msg = WHY[e.message] || (Sync.fb ? `Chưa lấy được số liệu (${e.message}).` : 'Chưa kết nối được Google Trang tính. Kiểm tra mạng và cách triển khai (người có quyền truy cập: Bất kỳ ai).'); }
    pulling = false;
    const el = root(), box = el.querySelector('#r-in'), typing = box?.value || el.contains(document.activeElement) && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (el.hidden || !Auth.isTeacher()) return;
    if (quiet && (!got && !doiTinhTrang() || typing)) { const when = el.querySelector('.r-when'); if (when && Sync.lastPull()) when.textContent = `Lần cuối: ${date(Sync.lastPull())}.`; return; }
    redraw(msg);
  }

  /* Bố cục theo trang quản trị mẫu: thẻ chọn mục, tám ô số liệu, rồi bảng tài khoản học sinh. */
  const TABS = [['tong-quan', 'Tổng quan', 'home'], ['bieu-do', 'Biểu đồ', 'chart'], ['xuat', 'Xuất & quản lí', 'folder']];
  const cacThe = () => Sync.fb ? [...TABS, ['tai-khoan', 'Tài khoản', 'pen']] : TABS;
  /* Mã học sinh suy từ tên và lớp nên máy nào cũng ra như nhau. */
  const maHS = id => `HS7-${String(parseInt(fnv(id), 16) % 10000).padStart(4, '0')}`;
  const joined = t => t ? `${new Date(t).toLocaleTimeString('vi-VN')}<br>${new Date(t).toLocaleDateString('vi-VN')}` : '—';
  function accounts(list, chosen) {
    const status = Sync.fb ? 'Gồm mọi học sinh có tài khoản, đăng nhập ở bất cứ máy nào.' : Sync.reads || Sync.bang() ? 'Gồm học sinh đăng nhập trên máy này và trên mọi máy đã gửi về Google Trang tính của thầy cô.' : 'Hiện gồm học sinh đăng nhập trên máy này và các mã kết quả thầy cô đã nhập.';
    return `<section class="r-card-box" data-t="hs"><h2>Toàn bộ tài khoản học sinh (${list.length})</h2><p class="r-lead">${status}</p>
      <div class="btns">${Sync.fb || (Sync.reads && Sync.code()) || Sync.bang() ? '<button type="button" class="main" data-act="sync">Cập nhật dữ liệu</button>' : ''}<button type="button" data-tab="bieu-do">Biểu đồ chi tiết</button></div>
      ${list.length ? `<input type="search" data-search placeholder="Tìm họ tên…" aria-label="Tìm học sinh theo tên" autocomplete="off" value="${esc(find)}">` + table(['Mã HS / Ngày ĐK', 'Họ và tên', 'Lớp', 'Bài học', 'Bài tập', 'Truy cập', 'Điểm KT', 'Luyện tập', 'Sao', 'Hồ sơ'], list.map(({ id, u, s, p, first, lastIn, week, off }) =>
        `<tr${id === picked ? ' class="on"' : ''}><td class="r-id"><b>${maHS(id)}</b><small>${joined(first || u.created)}</small></td><th scope="row">${esc(u.name)}${tag({ off, u })}</th><td>${esc(u.cls)}</td><td>${p.lessons}/${lessonTotal()}</td><td class="r-prog">${meter(p.ex, exTotal())}<small>${p.ex}/${exTotal()} · ${pct(p.ex, exTotal())}</small>${p.inner ? `<small>+ ${p.inner} mục trong bài</small>` : ''}</td><td><b>${s.logins}</b> lượt<small>7 ngày: ${week} · ${date(lastIn)}</small></td><td>${s.tests.length ? `<b class="r-score">${avg(s.tests)}</b>` : '—'} <small>${s.tests.length} lượt</small></td><td>${s.n ? `${s.ok}/${s.n}` : '—'}</td><td>${s.stars}★</td><td><button type="button" class="r-view" data-pick="${esc(id)}" aria-expanded="${id === picked}" aria-label="Xem đủ hồ sơ ${esc(u.name)}">Xem đủ</button></td></tr>`))
        : '<p class="r-empty">Chưa có học sinh nào. Học sinh bấm “Đăng nhập” trên máy này, hoặc thầy cô tải danh sách lớp lên ở đầu trang.</p>'}</section>
      ${chosen ? `<div class="r-detail"><h2>${esc(chosen.u.name)} · Lớp ${esc(chosen.u.cls)}${tag(chosen)}</h2>${detail(chosen.s, chosen.p)}<div class="btns">${Sync.fb ? '' : '<button type="button" data-act="pin">Đặt lại mã PIN</button>'}<button type="button" data-act="remove">Xoá học sinh này</button></div>${chonGop(chosen.id)}</div>` : ''}`;
  }
  /* ---- Học sinh xem mục nào trong app ---- */
  const MUC = [['home', 'Trang chủ'], ['hoc', 'Bài học'], ['bt', 'Bài tập'], ['lab', 'Lab 3D'], ['ve', 'Vẽ hình'], ['ggb', 'GeoGebra'], ['stem', 'STEM'], ['game', 'Trò chơi'], ['docs', 'Học liệu'], ['exam', 'Kiểm tra'], ['kttx', 'KT thường xuyên'], ['ai', 'Trợ lí AI']];
  const tenMuc = k => MUC.find(m => m[0] === k)?.[1] || k;
  const cuaMuc = (s, k) => [...s.views].filter(([a]) => a === k || a.startsWith(`${k}:`));
  const luot = (r, k) => cuaMuc(r.s, k).reduce((n, [, v]) => n + v[0], 0);
  const lanCuoi = (r, k) => Math.max(0, ...cuaMuc(r.s, k).map(([, v]) => v[1]));
  const rutGon = list => list.length > 4 ? `${list.slice(0, 4).join(', ')} +${list.length - 4}` : list.join(', ');
  /* Mục Lab, Bài học, Trò chơi kèm tên cụ thể em đã xem. */
  const chiTiet = { lab: r => rutGon(cuaMuc(r.s, 'lab').map(([a]) => esc(simName(a.slice(4))))), hoc: r => rutGon([...r.s.lessons].map(x => esc(short(x)))), game: r => rutGon(Object.keys(r.s.games).map(g => esc(gameName(g)))) };
  const mucView = k => ({ title: tenMuc(k), has: r => luot(r, k) > 0, yes: 'Đã xem', no: 'Chưa xem', sort: most(r => luot(r, k)),
    cols: [['Số lượt mở', r => luot(r, k)], ['Gần nhất', r => date(lanCuoi(r, k))], ...(chiTiet[k] ? [['Đã xem gì', chiTiet[k]]] : [])] });
  function hopMuc(list) {
    const rows = MUC.map(([k, name]) => [k, name, list.filter(r => luot(r, k) > 0).length, list.reduce((n, r) => n + luot(r, k), 0)]);
    const max = Math.max(1, ...rows.map(r => r[2]));
    return `<section class="r-card-box r-muc"><h2>Học sinh xem các mục trong app</h2><p class="r-lead">Mỗi mục được tính một lượt trong một lần truy cập. Bấm “Xem ai” để biết tên học sinh.</p>
      ${table(['Mục', 'Học sinh đã xem', 'Lượt mở', 'Chi tiết'], rows.map(([k, name, em, n]) => `<tr><th scope="row">${name}</th><td class="r-prog">${meter(em, max)}<small>${em} em</small></td><td>${n}</td><td><button type="button" class="r-view" data-card="muc-${k}" aria-expanded="${card === `muc-${k}`}" aria-label="Xem ai đã mở ${name}">Xem ai</button></td></tr>`))}
      ${card?.startsWith('muc-') ? cardList(list) : ''}</section>`;
  }

  /* ---- Một em hai tên: gợi ý và gộp ---- */
  const khoaTen = u => `${plain(u.name).toLowerCase()}|${u.cls.toLowerCase()}`;
  /* Tên không có trong danh sách lớp mà bỏ dấu ra thì trùng một em khác cùng lớp: rất có thể là cùng một em. */
  function goiY() {
    const all = Object.entries(Auth.users()), off = offList(), out = [], dau = u => u.name.normalize('NFD').length;
    const nhom = new Map();
    for (const [id, u] of all) { const k = khoaTen(u); if (!nhom.has(k)) nhom.set(k, []); nhom.get(k).push([id, u]); }
    for (const g of nhom.values()) {
      if (g.length < 2) continue;
      /* giữ em có trong danh sách; nếu không thì tên viết đủ dấu nhất */
      const [to, tu] = [...g].sort((x, y) => (off.has(x[0]) - off.has(y[0])) || dau(y[1]) - dau(x[1]))[0];
      for (const [from, u] of g) if (from !== to && !u.ds) out.push({ from, to, tu: u, sang: tu });
    }
    return out;
  }
  function hopGop() {
    const list = goiY();
    if (!list.length) return '';
    return `<section class="r-connect r-gop"><p><b>Có ${list.length} tên có thể trùng một em</b> (gõ thiếu dấu hoặc khác cách viết). Gộp để số liệu của em được cộng đúng một chỗ.</p>
      <ul>${list.slice(0, 20).map(({ from, to, tu, sang }) => `<li><span><b>${esc(tu.name)}</b> (${esc(tu.cls)}) → <b>${esc(sang.name)}</b> (${esc(sang.cls)})</span> <button type="button" data-act="gop" data-from="${esc(from)}" data-to="${esc(to)}">Gộp</button></li>`).join('')}</ul></section>`;
  }
  /* Trong hồ sơ: chọn em để gộp (khi sai cả tên hoặc sai lớp). */
  function chonGop(id) {
    const u = Auth.users()[id], others = Object.entries(Auth.users()).filter(([k]) => k !== id)
      .sort(([, a], [, b]) => (a.cls !== u.cls) - (b.cls !== u.cls) || byName({ u: a }, { u: b }));
    return others.length ? `<div class="r-chon-gop"><label for="r-gop">Em này trùng với</label><select id="r-gop">${others.map(([k, x]) => `<option value="${esc(k)}">${esc(x.name)} · ${esc(x.cls)}</option>`).join('')}</select><button type="button" data-act="gop-chon">Gộp vào em được chọn</button></div>` : '';
  }
  /* ---- Danh sách sau mỗi ô số liệu ---- */
  const VISIT = [['Số lượt', r => r.s.logins], ['Gần nhất', r => date(r.lastIn)]];
  const recent = (a, b) => b.lastIn - a.lastIn || byName(a, b);
  const most = f => (a, b) => f(b) - f(a) || byName(a, b);
  const VIEWS = {
    hs: { title: 'Học sinh đã đăng nhập', first: 'co', today: true, has: r => r.s.logins > 0, yes: 'Đã đăng nhập', no: 'Chưa đăng nhập', cols: VISIT, sort: recent },
    tc: { title: 'Lượt truy cập', today: true, has: r => r.s.logins > 0, yes: 'Đã truy cập', no: 'Chưa truy cập', cols: VISIT, sort: recent },
    bt: { title: 'Bài tập đã làm', has: r => r.s.done.size > 0, yes: 'Đã làm bài', no: 'Chưa làm bài', sort: most(r => r.p.ex * 1000 + r.p.inner),
      cols: [['Bài tập SGK', r => r.p.ex], ['Mục trong bài', r => r.p.inner], ['Tiến độ', r => pct(r.p.ex, exTotal())]] },
    kt: { title: 'Bài kiểm tra đã làm', has: r => r.s.tests.length > 0, yes: 'Đã làm kiểm tra', no: 'Chưa làm kiểm tra', sort: most(r => r.s.tests.length),
      cols: [['Số bài kiểm tra', r => r.s.tests.length], ['Điểm TB (thang 10)', r => avg(r.s.tests)]] },
    lam: { title: 'Học sinh làm bài tập', has: r => worked(r.s), yes: 'Đã làm bài', no: 'Chưa làm bài', sort: most(r => r.s.done.size + r.s.n + r.s.tests.length),
      cols: [['Bài đánh dấu làm được', r => r.s.done.size], ['Câu luyện tập', r => r.s.n], ['Bài kiểm tra', r => r.s.tests.length]] },
    td: { title: 'Tiến độ hoàn thành TB', first: 'tat', has: r => r.p.ex > 0, yes: 'Đã có tiến độ', no: 'Chưa có tiến độ', sort: most(r => r.p.ex),
      cols: [['Bài đã làm', r => `${r.p.ex}/${exTotal()}`], ['Tiến độ', r => pct(r.p.ex, exTotal())]] },
    lt: { title: 'Câu luyện tập đúng', has: r => r.s.n > 0, yes: 'Đã luyện tập', no: 'Chưa luyện tập', sort: most(r => r.s.ok),
      cols: [['Đúng / đã trả lời', r => `${r.s.ok}/${r.s.n}`], ['Tỉ lệ đúng', r => rate(r.s.ok, r.s.n)]] },
    gio: { title: 'Thời gian học', has: r => r.s.sec > 0 || r.s.plays > 0, yes: 'Đã vào học', no: 'Chưa có thời gian học', sort: most(r => r.s.sec),
      cols: [['Thời gian học', r => time(r.s.sec)], ['Lượt chơi trò chơi', r => r.s.plays]] },
  };
  function cardList(list) {
    const v = VIEWS[card] || (card?.startsWith('muc-') ? mucView(card.slice(4)) : null);
    if (!v) return '';
    const sets = { co: list.filter(v.has), chua: list.filter(r => !v.has(r)) };
    const chips = [['co', v.yes]];
    if (v.today) { sets.nay = list.filter(r => r.lastIn >= midnight(0)); chips.push(['nay', 'Truy cập hôm nay']); }
    chips.push(['chua', v.no]);
    if (v.first) { sets.tat = list; chips.unshift(['tat', 'Tất cả']); }
    sets.ngoai = list.filter(r => r.off);
    if (v.cols === VISIT && sets.ngoai.length) chips.push(['ngoai', 'Ngoài danh sách']);
    const shown = [...(sets[loc] || [])].sort(loc === 'chua' ? byName : v.sort);
    return `<section class="r-card-box" data-t="ds"><div class="r-ds-head"><h2>${v.title}</h2><button type="button" data-card="${card}">Đóng danh sách</button></div>
      <div class="r-chon">${chips.map(([k, name]) => `<button type="button" data-loc="${k}" aria-pressed="${k === loc}">${name} (${sets[k].length})</button>`).join('')}</div>
      ${shown.length ? table(['STT', 'Họ và tên', 'Lớp', ...v.cols.map(c => c[0])], shown.map((r, i) => `<tr><td>${i + 1}</td><th scope="row"><button type="button" class="r-ten" data-pick="${esc(r.id)}">${esc(r.u.name)}</button>${tag(r)}</th><td>${esc(r.u.cls)}</td>${v.cols.map(c => `<td>${c[1](r)}</td>`).join('')}</tr>`)) + '<p class="small">Bấm vào tên để xem hồ sơ của em đó.</p>' : '<p class="r-empty">Không có em nào trong mục này.</p>'}</section>`;
  }
  function overview(list) {
    const total = f => list.reduce((n, r) => n + f(r.s), 0), today = byDay(list, 1)[0], tests = list.flatMap(r => r.s.tests);
    return `${hopGop()}<p class="r-lead">Bấm vào một ô số liệu để xem danh sách học sinh.</p>${cards([
      ['Học sinh đã đăng nhập', list.filter(r => r.s.logins > 0).length, `hôm nay: ${list.filter(r => r.lastIn >= midnight(0)).length} em · trên ${list.length} tài khoản` + (list.some(r => r.off) ? ` · ${list.filter(r => r.off).length} ngoài danh sách` : ''), 'hs'],
      ['Lượt truy cập', total(s => s.logins), `hôm nay: ${today.logins}`, 'tc'],
      ['Bài tập SGK đã làm', list.reduce((a, r) => a + r.p.ex, 0), `và ${list.reduce((a, r) => a + r.p.inner, 0)} mục trong bài học`, 'bt'],
      ['Bài kiểm tra đã làm', tests.length, `Điểm TB: ${avg(tests)}/10`, 'kt'],
      ['Học sinh làm bài tập', list.filter(r => worked(r.s)).length, `hôm nay: ${today.work.size} em`, 'lam'],
      ['Tiến độ hoàn thành TB', list.length ? pct(list.reduce((a, r) => a + r.p.ex, 0), list.length * exTotal()) : '—', `của ${exTotal()} bài tập`, 'td'],
      ['Câu luyện tập đúng', total(s => s.ok), `trên ${total(s => s.n)} câu đã trả lời`, 'lt'],
      ['Thời gian học', time(total(s => s.sec)), `${total(s => s.plays)} lượt chơi trò chơi`, 'gio']])}
      ${card?.startsWith('muc-') ? '' : cardList(list)}
      ${hopMuc(list)}
      ${accounts(list, list.find(r => r.id === picked))}`;
  }
  function charts(list) {
    const weak = Object.create(null);
    for (const { s } of list) for (const [id, [a, b]] of Object.entries(s.sims)) { const w = weak[id] || (weak[id] = [0, 0]); w[0] += a; w[1] += b; }
    const hard = Object.entries(weak).filter(([, [a, b]]) => b >= 3 && a / b < 0.7).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]).slice(0, 3);
    return `${hard.length ? `<p class="r-weak"><b>Nội dung cần ôn</b> (đúng dưới 70%): ${hard.map(([id, [a, b]]) => `${esc(simName(id))} ${rate(a, b)}`).join(' · ')}</p>` : ''}
      ${byClass(list)}
      <div class="ch-grid">${dayCharts(list)}${chapterChart(list)}${scoreChart(list)}</div>`;
  }
  function manage() {
    return `<section class="r-box">${Sync.reads ? '<details><summary>Nhập mã kết quả (khi máy học sinh không tự gửi được)</summary>' : '<h2>Nhận kết quả từ máy khác</h2>'}<label for="r-in">Dán mã học sinh gửi (dán được nhiều mã cùng lúc)</label><textarea id="r-in" rows="3" placeholder="HH7Z.…"></textarea>
        <div class="btns"><button type="button" class="main" data-act="import">Nhập mã</button><label class="filebtn">Chọn tệp kết quả<input type="file" id="r-files" accept=".txt,.csv,text/plain,text/csv" multiple></label></div>${Sync.reads ? '</details>' : ''}</section>
      <section class="r-box"><h2>Xuất và quản lí</h2><div class="btns"><button type="button" data-act="csv">Tải bảng điểm (CSV)</button><button type="button" data-act="copy">Sao chép bảng để dán vào Excel</button><button type="button" data-act="wipe">Xoá toàn bộ dữ liệu học sinh</button></div>
        <details class="r-pwbox"${Sync.fb ? ' hidden' : ''}><summary>Đổi mật khẩu giáo viên</summary><div class="r-pw"><input type="password" id="r-pw" placeholder="Mật khẩu mới" aria-label="Mật khẩu mới" autocomplete="new-password"><input type="password" id="r-pw2" placeholder="Nhập lại" aria-label="Nhập lại mật khẩu" autocomplete="new-password"><button type="button" data-act="pw">Đổi</button></div></details></section>`;
  }
  /* ---- Danh sách lớp: đưa lên từ Excel, tải về ---- */
  let pending = null, typed = ''; // danh sách vừa đọc, chờ thầy cô bấm Thêm; lớp gõ tay
  function preview() {
    const { list, skipped, noClass } = pending, classes = [...new Set(list.map(x => x[1]))];
    return `<div class="r-preview"><p><b>Đọc được ${list.length} học sinh</b> · lớp ${esc(classes.join(', '))}. Thầy cô xem lại rồi bấm Thêm.</p>
      ${table(['STT', 'Họ và tên', 'Lớp'], list.slice(0, 10).map(([name, c], i) => `<tr><td>${i + 1}</td><th scope="row">${esc(name)}</th><td>${esc(c)}</td></tr>`))}
      ${list.length > 10 ? `<p class="small">Còn ${list.length - 10} em nữa trong danh sách.</p>` : ''}${skipped ? `<p class="small">Bỏ qua ${skipped} dòng không phải họ tên.</p>` : ''}${noClass ? `<p class="small">Còn ${noClass} em chưa biết lớp: nhập ô Lớp rồi chọn tệp lại.</p>` : ''}
      <div class="btns"><button type="button" class="main" data-act="roster-ok">${Sync.fb ? `Tạo tài khoản cho ${list.length} học sinh` : `Thêm ${list.length} học sinh`}</button><button type="button" data-act="roster-no">Huỷ</button></div></div>`;
  }
  function rosterBox(list) {
    return `<section class="r-roster"><div class="btns"><label class="filebtn main">Tải danh sách học sinh lên<input type="file" id="r-roster" accept=".xlsx,.xls,.csv,.txt"></label>${list.length ? '<button type="button" data-act="list">Tải danh sách về</button>' : ''}</div>
      <p class="small">Chọn tệp Excel (.xlsx) hoặc CSV có cột <b>Họ và tên</b> và <b>Lớp</b>. Tệp chỉ được đọc trên máy này.</p>
      <div class="r-defcls"><label for="r-defcls">Lớp (khi tệp không có cột Lớp)</label><input id="r-defcls" maxlength="10" placeholder="7A" autocomplete="off" value="${esc(typed)}"></div>
      <details><summary>Hoặc dán danh sách chép từ Excel</summary><textarea id="r-paste" rows="5" aria-label="Danh sách dán từ Excel" placeholder="Nguyễn Văn An&#9;7A"></textarea><div class="btns"><button type="button" data-act="paste">Đọc danh sách vừa dán</button></div></details>
      ${pending ? preview() : ''}</section>`;
  }
  function takeRoster(result) {
    pending = result.list.length ? result : null;
    redraw(result.list.length ? '' : result.noClass ? `Đọc được ${result.noClass} tên nhưng chưa biết lớp. Hãy nhập ô Lớp rồi thử lại.` : 'Không thấy tên học sinh nào trong danh sách.');
    root().querySelector('.r-preview')?.scrollIntoView({ block: 'nearest' });
  }
  const rosterError = e => e?.message === 'xls' ? 'Đây là tệp Excel kiểu cũ (.xls). Hãy mở tệp, chọn Lưu thành .xlsx rồi tải lên.' : e?.message === 'to' ? 'Tệp quá lớn. Hãy chỉ để lại danh sách học sinh.' : 'Không đọc được tệp này. Hãy lưu thành CSV, hoặc chép các ô trong Excel rồi dán vào ô bên dưới.';

  /* ---- Tài khoản thầy cô cấp ---- */
  let dsTK = null, dangTai = false, dangTao = false, moDK = null; // moDK: công tắc cho tự đăng ký
  const maTK = a => a.tu ? a.code : a.code.toUpperCase(); // tên tự đặt giữ chữ thường như lúc đăng ký
  const theoLop = (a, b) => a.cls.localeCompare(b.cls, 'vi') || a.code.localeCompare(b.code, 'vi', { numeric: true });
  const locTK = () => (dsTK || []).filter(a => !cls || a.cls === cls).sort(theoLop);
  async function taiDS() {
    if (dangTai) return;
    dangTai = true;
    let loi = '';
    try { [dsTK, moDK] = await Promise.all([TaiKhoan.danhSach(), TaiKhoan.dangKyMo()]); Auth.importRoster(dsTK.map(a => [a.name, a.cls, a.tu])); }
    catch (e) { dsTK = []; loi = WHY[e.message] || 'Không lấy được danh sách tài khoản. Kiểm tra mạng.'; }
    dangTai = false;
    if (!root().hidden && Auth.isTeacher()) redraw(loi || note); // giữ lời báo đang hiện (đã tạo bao nhiêu tài khoản…)
  }
  function theTaiKhoan() {
    if (!dsTK) taiDS();
    const ds = locTK(), lop = [...new Set((dsTK || []).map(a => a.cls))].sort();
    return `${rosterBox([])}
      <section class="r-card-box" data-t="dk"><h2>Tự đăng ký tài khoản</h2>${moDK === 'luat-cu'
        ? '<p class="r-lead"><b>⚠ Chưa mở được.</b> Thầy cô dán luật bảo mật mới vào Firebase một lần (bước 5 trong trang hướng dẫn) rồi tải lại trang này.</p><a class="go" href="huong-dan-tai-khoan.html">Mở trang hướng dẫn</a>'
        : `<label class="r-mo"><input type="checkbox" id="r-mo"${moDK === null ? ' disabled' : moDK ? ' checked' : ''}> Cho phép người dùng tự đăng ký tài khoản</label>
      <p class="r-lead">Khi bật, ai mở trang cũng đăng ký được và hiện ở danh sách dưới với nhãn “Tự đăng ký”. Đủ người rồi thì tắt đi; tài khoản đã đăng ký vẫn đăng nhập được.</p>`}</section>
      <section class="r-card-box" data-t="tk"><h2>Tài khoản học sinh${dsTK ? ` (${dsTK.length})` : ''}</h2>
      <p class="r-lead">Mỗi tài khoản đăng nhập được trên bất cứ máy nào. Chỉ tài khoản giáo viên xem được danh sách và mật khẩu.</p>
      <div class="btns"><button type="button" class="main" data-act="tk-in">In phiếu phát cho học sinh</button><button type="button" data-act="tk-csv">Tải danh sách tài khoản (Excel)</button><button type="button" data-act="tk-tai">Tải lại danh sách</button></div>
      <div class="r-filters"><label>Lớp <select data-f="cls"><option value="">Tất cả</option>${lop.map(c => `<option ${c === cls ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label></div>
      ${!dsTK ? '<p class="r-empty">Đang tải danh sách…</p>' : ds.length ? table(['Tài khoản', 'Mật khẩu', 'Họ và tên', 'Lớp', 'Quản lí'], ds.map(a => `<tr><td><b>${esc(maTK(a))}</b></td><td><code>${esc(a.pw)}</code></td><th scope="row">${esc(a.name)}${a.tu ? ' <span class="r-ngoai">Tự đăng ký</span>' : ''}</th><td>${esc(a.cls)}</td><td class="r-nut"><button type="button" data-act="tk-mk" data-uid="${esc(a.uid)}">Đổi mật khẩu</button><button type="button" data-act="tk-xoa" data-uid="${esc(a.uid)}">Xoá</button></td></tr>`)) : '<p class="r-empty">Chưa có tài khoản nào. Tải danh sách lớp ở trên để tạo.</p>'}</section>`;
  }
  async function taoTK() {
    if (!pending || dangTao) return;
    const ds = pending.list, khoa = (n, c) => Auth.chuan(`${n.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi')}|${c.toLocaleLowerCase('vi')}`);
    dangTao = true;
    say(`Đang tạo tài khoản… 0/${ds.length}`);
    let tin;
    try {
      const r = await TaiKhoan.taoTaiKhoan(ds, khoa, n => say(`Đang tạo tài khoản… ${n}/${ds.length}`));
      pending = null;
      tin = `Đã tạo ${r.tao} tài khoản.${r.boQua ? ` ${r.boQua} em đã có tài khoản.` : ''}`;
    } catch (e) {
      tin = `Đã tạo ${e.tao || 0} tài khoản rồi dừng. ` + (/TOO_MANY|QUOTA/.test(e.message) ? 'Google chỉ cho tạo khoảng 100 tài khoản mỗi giờ. Chờ một giờ rồi bấm tạo lại, các em đã có sẽ được bỏ qua.' : WHY[e.message] || `Bấm tạo lại, các em đã có sẽ được bỏ qua (${e.message}).`);
    }
    dangTao = false; dsTK = null;
    Auth.importRoster(ds);
    redraw(tin);
  }
  /* Phiếu phát cho học sinh: in hai cột, cắt theo đường đứt. */
  function inPhieu() {
    const ds = locTK().filter(a => !a.tu); // phiếu phát chỉ cho tài khoản thầy cô cấp
    if (!ds.length) return say('Chưa có tài khoản được cấp để in.');
    let p = document.getElementById('r-phieu');
    if (!p) { p = document.createElement('div'); p.id = 'r-phieu'; document.body.append(p); }
    const trang = location.origin + location.pathname.replace(/index\.html$/, '');
    p.innerHTML = ds.map(a => `<article><h3>MATHVERSE 7</h3><p><b>${esc(a.name)}</b> · Lớp ${esc(a.cls)}</p><dl><dt>Tài khoản</dt><dd>${esc(a.code.toUpperCase())}</dd><dt>Mật khẩu</dt><dd>${esc(a.pw)}</dd></dl><p class="r-web">${esc(trang)}</p><p>Giữ kín phiếu này.</p></article>`).join('');
    document.body.classList.add('in-phieu');
    addEventListener('afterprint', () => document.body.classList.remove('in-phieu'), { once: true });
    window.print();
  }

  function teacher() {
    const list = rows();
    return `<h1>Quản lí học sinh và thống kê học tập</h1>
      ${Sync.fb ? '' : rosterBox(list)}
      ${connect()}
      <div class="r-tabs" role="tablist" aria-label="Mục quản trị">${cacThe().map(([id, name, ic]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${tab === id}">${Art.icon(ic)}${name}</button>`).join('')}</div>
      ${tab === 'tai-khoan' && Sync.fb ? theTaiKhoan() : tab === 'xuat' ? manage() : filters(true) + (tab === 'bieu-do' ? charts(list) : overview(list))}`;
  }

  /* ---- Trang học sinh ---- */
  function student(me) {
    const s = sum(Auth.events(me.id), since()), p = progress(me.id);
    return `<h1>Kết quả của em</h1><p class="r-lead">${esc(me.name)} · Lớp ${esc(me.cls)}</p>${filters(false)}
      ${cards([['Lượt đăng nhập', s.logins], ['Tiến độ bài tập', pct(p.ex, exTotal()), `${p.ex}/${exTotal()} bài tập`], ['Thời gian học', time(s.sec)], ['Luyện tập đúng', rate(s.ok, s.n), `${s.ok}/${s.n} câu`], ['Bài đánh dấu làm được', s.done.size], ['Sao trò chơi', `${s.stars}★`, `${s.plays} lượt chơi`]])}
      ${detail(s, p)}
      ${Sync.on ? '<p class="small">Kết quả của em được gửi tự động cho thầy cô khi có mạng.</p>' : `<section class="r-box"><h2>Gửi kết quả cho thầy cô</h2><p>Nếu em học ở máy riêng, hãy sao chép mã hoặc tải tệp rồi gửi cho thầy cô.</p>
        <div class="btns"><button type="button" class="main" data-act="code">Sao chép mã kết quả</button><button type="button" data-act="file">Tải tệp kết quả</button></div></section>`}`;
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
  const KINDS = ['in', 'q', 'd', 's', 'g', 'l', 't', 'v'];
  // chỉ nhận đúng kiểu dữ liệu, giá trị ngoài khoảng bị bỏ
  const valid = (list, now = Date.now()) => list.filter(e => Array.isArray(e) && Number.isFinite(e[0]) && e[0] > 0 && e[0] < now + DAY && KINDS.includes(e[1]) && typeof e[2] === 'string' && e[2].length <= 80
    && (e[3] === undefined || (Number.isFinite(e[3]) && e[3] >= 0 && e[3] <= (e[1] === 'in' ? 86400 : 100)))).map(e => e.slice(0, 4));
  async function unpack(code) {
    if (code.length > 2e6) throw new Error('mã quá dài');
    const [head, body, check] = code.split('.');
    let data;
    if (head === 'HH7E') data = await Sync.giaiMa(code); // mã đã mã hoá: cần mã xem
    else {
      let bytes = Uint8Array.from(atob(body), c => c.charCodeAt(0));
      if (head === 'HH7Z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
      data = new TextDecoder().decode(bytes);
      if (fnv(data) !== check) throw new Error('mã bị sửa hoặc thiếu');
    }
    const o = JSON.parse(data), now = Date.now();
    if (o.v !== 1 || typeof o.n !== 'string' || typeof o.c !== 'string' || !Array.isArray(o.e) || o.e.length > 20000) throw new Error('mã không đúng dạng');
    return { n: o.n, c: o.c, e: valid(o.e, now) };
  }
  async function receive(text) {
    const flat = text.replace(/\s+/g, ''), codes = flat.match(/HH7[ZJ]\.[A-Za-z0-9+/=]+\.[0-9a-f]{8}|HH7E\.[A-Za-z0-9+/=]+\.[A-Za-z0-9+/=]+\.[0-9a-f]{8}/g) || [];
    if (!codes.length) return flat.includes('HH7') ? 'Mã bị thiếu. Hãy sao chép lại toàn bộ mã.' : 'Không thấy mã kết quả nào.';
    const got = []; let bad = 0;
    for (const code of codes) {
      try { const d = await unpack(code), who = Auth.merge(d.n, d.c, d.e); if (who) got.push(`${who.name} (${who.cls})`); else bad++; }
      catch (e) { if (e.message === 'chua-co-ma-xem') return 'Các mã này đã được mã hoá. Hãy bật tự cập nhật bằng mã xem, rồi nhập lại.'; bad++; }
    }
    return `${got.length ? `Đã nhập kết quả của ${[...new Set(got)].join(', ')}.` : ''}${bad ? ` Có ${bad} mã bị hỏng, không nhập được.` : ''}`.trim();
  }

  /* ---- Xuất bảng ---- */
  function sheet() {
    const head = ['Họ tên', 'Lớp', 'Lượt đăng nhập', 'Đăng nhập lần cuối', 'Thời gian học (phút)', 'Câu luyện tập đúng', 'Câu luyện tập đã làm', 'Tỉ lệ đúng', 'Bài đánh dấu làm được', 'Lời giải đã mở', 'Lượt chơi', 'Tổng sao', 'Số bài kiểm tra', 'Điểm kiểm tra TB (thang 10)', `Bài tập đã làm (trên ${exTotal()})`, 'Tiến độ bài tập (%)', `Bài học đã mở (trên ${lessonTotal()})`, 'Đăng nhập 7 ngày qua', 'Đăng nhập lần đầu', 'Mục trong bài đã làm', ...Games.list.map(g => `${g.name} (điểm cao nhất)`)];
    return [head, ...rows().map(({ u, s, p, week, first }) => [u.name, u.cls, s.logins, date(s.last), Math.round(s.sec / 60), s.ok, s.n, rate(s.ok, s.n), s.done.size, s.sol.size, s.plays, s.stars, s.tests.length, s.tests.length ? avg(s.tests) : '', p.ex, String(share(p.ex, exTotal())).replace('.', ','), p.lessons, week, date(first), p.inner, ...Games.list.map(g => s.games[g.id]?.best ?? '')])];
  }
  const safe = v => { const s = String(v); return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; }; // không cho Excel chạy như công thức
  /* Danh sách học sinh đúng như bảng đang xem (theo lớp đã chọn và thứ tự sắp xếp). */
  const roster = () => [['STT', 'Mã HS', 'Ngày đăng kí', 'Họ tên', 'Lớp', 'Bài học đã mở', 'Bài tập đã làm', 'Tiến độ bài tập (%)', 'Lượt truy cập', 'Truy cập 7 ngày qua', 'Truy cập gần nhất', 'Số bài kiểm tra', 'Điểm kiểm tra TB (thang 10)', 'Mục trong bài đã làm', 'Mục đã xem trong app', 'Ghi chú'],
    ...rows().map(({ id, u, s, p, first, lastIn, week, off }, i) => [i + 1, maHS(id), new Date(first || u.created || Date.now()).toLocaleDateString('vi-VN'), u.name, u.cls, p.lessons, p.ex, String(share(p.ex, exTotal())).replace('.', ','), s.logins, week, date(lastIn), s.tests.length, s.tests.length ? avg(s.tests) : '', p.inner, MUC.filter(([k]) => cuaMuc(s, k).length).map(m => m[1]).join(', '), ghiChu({ off, u })])];
  const toCsv = data => '\uFEFF' + data.map(r => r.map(v => { const s = safe(v); return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(';')).join('\r\n');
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
    daVe = JSON.stringify(Sync.tinhTrang());
    applyFind();
  }
  const open = () => { note = ''; draw(); sync(false, true, 60000); };
  const redraw = msg => { const y = root().scrollTop, x = scrollY; note = msg || ''; draw(); root().scrollTop = y; scrollTo(0, x); };
  /* Nút cần bấm hai lần mới làm, tránh xoá nhầm. */
  const sure = btn => { if (btn.dataset.sure) return true; const was = btn.textContent; btn.dataset.sure = 1; btn.textContent = 'Bấm lần nữa để xác nhận'; setTimeout(() => { delete btn.dataset.sure; btn.textContent = was; }, 5000); return false; };

  addEventListener('DOMContentLoaded', () => {
    const el = root();
    el.addEventListener('change', async e => {
      const f = e.target.dataset.f;
      if (f) { if (f === 'cls') cls = e.target.value; else if (f === 'order') order = e.target.value; else range = e.target.value; redraw(); el.querySelector(`[data-f=${f}]`)?.focus(); }
      else if (e.target.id === 'r-mo') {
        const mo = e.target.checked; e.target.disabled = true;
        try { await TaiKhoan.batDangKy(mo); moDK = mo; redraw(mo ? 'Đã mở đăng ký tài khoản.' : 'Đã tắt đăng ký tài khoản mới.'); }
        catch (err) { redraw(WHY[err.message] || `Chưa đổi được (${err.message}).`); }
      }
      else if (e.target.id === 'r-roster') { const file = e.target.files[0]; if (file) Roster.fromFile(file, typed).then(takeRoster, err => { pending = null; redraw(rosterError(err)); }); }
      else if (e.target.id === 'r-files') { const text = (await Promise.all([...e.target.files].slice(0, 100).map(x => x.size < 2e6 ? x.text() : ''))).join('\n'); redraw(await receive(text)); }
    });
    el.addEventListener('input', e => { if (e.target.id === 'r-defcls') typed = e.target.value; else if (e.target.dataset.search !== undefined) { find = e.target.value; applyFind(); } });
    el.addEventListener('click', async e => {
      const t = e.target.closest('button'); if (!t) return;
      const me = Auth.user(), act = t.dataset.act;
      if (t.dataset.tab) { tab = t.dataset.tab; redraw(); el.querySelector(`.r-tabs [data-tab=${tab}]`)?.focus(); }
      else if (t.dataset.card !== undefined) {
        card = card === t.dataset.card ? null : t.dataset.card; loc = VIEWS[card]?.first || 'co'; redraw();
        el.querySelector(`.r-cards [data-card=${t.dataset.card}]`)?.focus({ preventScroll: true }); el.querySelector('[data-t=ds]')?.scrollIntoView({ block: 'nearest' });
      }
      else if (t.dataset.loc !== undefined) { loc = t.dataset.loc; redraw(); el.querySelector(`[data-loc=${loc}]`)?.focus({ preventScroll: true }); }
      else if (t.dataset.pick !== undefined) { picked = picked === t.dataset.pick ? null : t.dataset.pick; redraw(); el.querySelector('.r-detail')?.scrollIntoView({ block: 'nearest' }); }
      else if (act === 'login') Auth.open();
      else if (!me) redraw();
      else if (act === 'code') copy(await pack(me.id), 'Đã sao chép mã. Em dán vào tin nhắn gửi thầy cô.');
      else if (act === 'file') say(await save(`ket-qua-${plain(me.name)}-${plain(me.cls)}.txt`, await pack(me.id)));
      else if (me.role !== 'gv') return;
      else if (act === 'list') say(await save(`danh-sach-hoc-sinh${cls ? '-' + plain(cls) : ''}.csv`, toCsv(roster())));
      else if (act === 'paste') takeRoster(Roster.fromText(el.querySelector('#r-paste').value, typed));
      else if (act === 'roster-no') { pending = null; redraw(); }
      else if (act === 'tk-tai') { dsTK = null; redraw(); }
      else if (act === 'tk-in') inPhieu();
      else if (act === 'tk-csv') say(await save('tai-khoan-mathverse7.csv', toCsv([['Họ và tên', 'Lớp', 'Tài khoản', 'Mật khẩu', 'Ghi chú'], ...locTK().map(a => [a.name, a.cls, maTK(a), a.pw, a.tu ? 'Tự đăng ký' : ''])])));
      else if (act === 'tk-mk' || act === 'tk-xoa') {
        const a = (dsTK || []).find(x => x.uid === t.dataset.uid);
        if (!a || !sure(t)) return;
        t.disabled = true;
        try {
          if (act === 'tk-mk') { a.pw = await TaiKhoan.datLaiMatKhau(a); redraw(`Đã đổi mật khẩu cho ${a.name}: ${a.pw}`); }
          else { await TaiKhoan.xoaTaiKhoan(a.uid); dsTK = dsTK.filter(x => x !== a); redraw(`Đã xoá tài khoản ${maTK(a)}. Kết quả đã thu vẫn còn trong thống kê.`); }
        } catch (e) { t.disabled = false; say(WHY[e.message] || `Chưa làm được (${e.message}).`); }
      }
      else if (act === 'roster-ok') {
        if (Sync.fb) return taoTK();
        const r = pending && Auth.importRoster(pending.list);
        if (!r) return say('Không lưu được danh sách trên trình duyệt này.');
        pending = null; redraw(`Đã thêm ${r.added} học sinh vào danh sách.${r.had ? ` ${r.had} em đã có sẵn.` : ''}${r.bad ? ` ${r.bad} dòng không hợp lệ.` : ''}`);
      }
      else if (act === 'sync' || act === 'resync') { const input = el.querySelector('#r-code'); if (input) { if (!input.value.trim()) return say('Hãy nhập mã đọc số liệu.'); Sync.setCode(input.value); redraw(); } sync(act === 'resync'); }
      else if (act === 'forget') { Sync.setCode(''); redraw(); }
      else if (act === 'bang-ct') copy(CONG_THUC, 'Đã sao chép công thức.');
      else if (act === 'bang-tat') { Sync.tatBang(); redraw('Đã tắt tự cập nhật.'); }
      else if (act === 'bang-bat') {
        const link = el.querySelector('#r-link').value, ma = el.querySelector('#r-xem').value;
        if (!ma.trim()) return say('Hãy nhập mã xem.');
        try { if (await Sync.batBang(link, ma)) { redraw('Đã bật tự cập nhật.'); sync(true); } else redraw('Đã lưu mã xem. Giờ dán được câu trả lời ở thẻ Xuất & quản lí.'); }
        catch (e) { say(e.message === 'lien-ket' ? 'Đường liên kết chưa đúng. Dán đường liên kết lấy từ “Công bố lên web”.' : 'Mã xem chưa đúng.'); }
      }
      else if (act === 'import') { const text = el.querySelector('#r-in').value; redraw(await receive(text)); }
      else if (act === 'csv') say(await save('thong-ke-hinh-hoc-7.csv', csv()));
      else if (act === 'copy') copy(sheet().map(r => r.map(v => safe(v).replace(/[\t\n]/g, ' ')).join('\t')).join('\n'), 'Đã sao chép bảng. Mở Excel rồi dán.');
      else if (act === 'pin') { if (sure(t)) { Auth.resetPin(picked); redraw('Đã đặt lại. Lần đăng nhập tới, học sinh tự đặt mã PIN mới.'); } }
      else if (act === 'gop' || act === 'gop-chon') {
        const from = act === 'gop' ? t.dataset.from : picked, to = act === 'gop' ? t.dataset.to : el.querySelector('#r-gop').value;
        if (sure(t)) { const ok = Auth.gop(from, to); if (ok) picked = null; redraw(ok ? 'Đã gộp. Kết quả sau này gửi dưới tên cũ cũng được tính cho em này.' : 'Không gộp được hai tên này.'); }
      }
      else if (act === 'remove') { if (sure(t)) { Auth.removeStudent(picked); picked = null; redraw('Đã xoá học sinh và kết quả của em đó.'); } }
      else if (act === 'wipe') { if (sure(t)) { Auth.wipe(); picked = null; redraw('Đã xoá toàn bộ dữ liệu học sinh trên máy này.'); } }
      else if (act === 'pw') say(await Auth.setTeacher(el.querySelector('#r-pw').value, el.querySelector('#r-pw2').value) || 'Đã đổi mật khẩu.');
    });
  });
  setInterval(() => { const el = root(); if (el && !el.hidden && document.visibilityState === 'visible') sync(false, true); }, 60000);
  addEventListener('hh7:user', () => { dsTK = null; pending = null; typed = ''; picked = null; card = null; loc = 'co'; cls = ''; range = 'all'; order = 'name'; find = ''; tab = 'tong-quan'; note = ''; const el = root(); if (el && !el.hidden) draw(); else if (el) el.innerHTML = ''; });

  return { open, sum };
})();
