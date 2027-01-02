/* Tệp sinh tự động bởi i18n/build.mjs từ js/report.js – đừng sửa trực tiếp. */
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
  const short = id => { const t = section(id)?.title || id; return t.match(/^Lesson \d+/)?.[0] || t; };
  const exName = key => { const [a, b, p] = key.split(':'); return b === undefined ? (/^\d/.test(a) ? `Exercise ${a}` : HH7_NAME(a)) : `${HH7_NAME(b)} (${short(a)}${p ? `, tr. ${p}` : ''})`; };
  const time = sec => sec < 60 ? (sec ? 'under 1 minute' : '0 min') : sec < 3600 ? `${Math.round(sec / 60)} min` : `${Math.floor(sec / 3600)} h ${Math.round(sec % 3600 / 60)} min`;
  const date = t => t ? new Date(t).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';
  const rate = (ok, n) => n ? `${Math.round(ok / n * 100)}%` : '—';
  /* Điểm kiểm tra lưu theo phần trăm, hiển thị theo thang 10. */
  const mark = v => (Math.round(v) / 10).toLocaleString('en-GB');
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
      return `<div class="stat r-ch"><span>${esc(c.name)}${twice ? ` (volume ${c.tap})` : ''}</span><b><i style="width:${share(n, keys.length)}%"></i></b><span>${n}/${keys.length}</span></div>`;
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
    return `<section><h3>Exercise progress by chapter</h3><p>Completed ${p.ex}/${exTotal()} textbook exercises (${pct(p.ex, exTotal())}) · ${p.inner} in-lesson items · opened ${p.lessons}/${lessonTotal()} lessons.</p>${chapters(p)}</section><div class="r-cols">
      <section><h3>Sections viewed</h3>${s.views.size ? `<ul class="r-chips">${MUC.filter(([k]) => cuaMuc(s, k).length).map(([k, name]) => `<li>${name}: ${cuaMuc(s, k).reduce((n, [, v]) => n + v[0], 0)} times</li>`).join('')}</ul>` : '<p class="small">None yet.</p>'}</section>
      <section><h3>Tests (${s.tests.length})</h3>${s.tests.length ? `<ul class="r-logins">${s.tests.slice(-8).reverse().map(([t, id, v]) => `<li>${date(t)} · ${esc(examName(id))}: <b>${mark(v)}</b>/10</li>`).join('')}</ul>` : '<p class="small">No tests taken yet.</p>'}</section>
      <section><h3>Practice by model</h3>${bars(s.sims) || '<p class="small">No questions answered yet.</p>'}</section>
      <section><h3>Games</h3>${games.length ? table(['Game', 'Plays', 'Best', 'Stars'], games.map(([id, g]) => `<tr><th scope="row">${esc(gameName(id))}</th><td>${g.plays}</td><td>${g.best}</td><td>${Games.stars(g.best)}</td></tr>`)) : '<p class="small">No games played yet.</p>'}</section>
      <section><h3>Items marked “I can do it” (${s.done.size})</h3>${s.done.size ? `<ul class="r-chips">${[...s.done.keys()].map(k => `<li${s.sol.has(k) ? ' class="seen" title="Solution was opened"' : ''}>${esc(exName(k))}</li>`).join('')}</ul><p class="small">Students mark these themselves. Yellow: the solution was opened.</p>` : '<p class="small">Nothing marked yet.</p>'}</section>
      <section><h3>Lessons opened (${s.lessons.size})</h3><p>${[...s.lessons].map(short).map(esc).join(', ') || '<span class="small">No lessons opened yet.</span>'}</p>
        <h3>Recent sign-ins</h3>${s.ins.length ? `<ul class="r-logins">${s.ins.slice(-8).reverse().map(([t, sec]) => `<li>${date(t)} · ${time(sec)}</li>`).join('')}</ul>` : '<p class="small">None yet.</p>'}</section></div>`;
  }
  const filters = withClass => `<div class="r-filters">${withClass ? `<label>Class <select data-f="cls"><option value="">All</option>${[...new Set(Object.values(Auth.users()).map(u => u.cls))].sort().map(c => `<option ${c === cls ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>` : ''}
    <label>Period <select data-f="range">${[['all', 'All'], ['today', 'Today'], ['week', 'Last 7 days'], ['month', 'Last 30 days']].map(([v, n]) => `<option value="${v}" ${v === range ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    ${withClass ? `<label>Sort <select data-f="order">${[['name', 'By name'], ['logins', 'Most visits'], ['progress', 'Most progress']].map(([v, n]) => `<option value="${v}" ${v === order ? 'selected' : ''}>${n}</option>`).join('')}</select></label>` : ''}</div>`;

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
  const ghiChu = r => r.u?.tu && !r.u.ds ? 'Self-registered' : r.off ? 'Not on list' : '';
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
  const dm = t => new Date(t).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' });
  const weekday = t => new Date(t).toLocaleDateString('en-GB', { weekday: 'short' });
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
    return `<figure class="ch" data-c="truy-cap"><figcaption>Visits in the last 14 days <span>${total} visits</span></figcaption>${columns(days, d => d.logins, d => `${dm(d.t)}: ${d.logins} visits, ${d.who.size} students`)}</figure>
      <figure class="ch" data-c="lam-bai"><figcaption>Students doing exercises in the last 14 days</figcaption>${columns(days, d => d.work.size, d => `${dm(d.t)}: ${d.work.size} students working`)}</figure>
      <details class="ch-wide" data-t="ngay"><summary>Show the table by day</summary>${table(['Date', 'Visits', 'Students', 'Students working', 'Items marked done', 'Practice questions'], lines)}</details>`;
  }
  const hbars = (title, lines) => `<figure class="ch"><figcaption>${title}</figcaption><ul class="ch-rows">${lines.map(([label, value, width, tip]) => `<li tabindex="0" data-tip="${tip}" aria-label="${label}: ${tip}"><span>${label}</span><b><i style="width:${width}%"></i></b><em>${value}</em></li>`).join('')}</ul></figure>`;
  /* Chỉ tính các chương (nhóm có bài học), như biểu đồ của trang cũ. */
  function chapterChart(list) {
    return hbars('Completion by chapter', books().filter(({ c }) => c.sections.some(s => s.goals)).map(({ c, keys }) => {
      const done = list.reduce((n, r) => n + keys.filter(k => r.p.done.has(k)).length, 0), total = keys.length * list.length;
      return [esc(c.name), total ? pct(done, total) : '—', share(done, total), `${done}/${total} exercise marks`];
    }));
  }
  function scoreChart(list) {
    const scores = list.map(r => r.s.tests.length ? r.s.tests.reduce((n, x) => n + x[2], 0) / r.s.tests.length : null);
    return hbars('Spread of average test scores', [['Excellent (8.5 and above)', v => v !== null && v >= 85], ['Fair – Good (6.5 to under 8.5)', v => v !== null && v >= 65 && v < 85], ['Improving (under 6.5)', v => v !== null && v < 65], ['No test yet', v => v === null]].map(([label, fits]) => {
      const n = scores.filter(fits).length;
      return [label, n, share(n, list.length), `${n} of ${list.length} students`];
    }));
  }
  function byClass(list) {
    const classes = [...new Set(list.map(r => r.u.cls))].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }));
    if (!classes.length) return '';
    return `<section class="r-box" data-t="lop"><h2>By class</h2>${table(['Class', 'Students', 'Visits', 'Visited, last 7 days', 'Students working', 'Completion'], classes.map(c => {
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
  const CONG_THUC = `=FILTER('Form Responses 1'!B:B; LEFT('Form Responses 1'!B:B; 5)="HH7E.")`;
  /* Lần đọc gần nhất thấy gì trong bảng công bố: để biết số liệu đang tắc ở khâu nào. */
  function tinhTrang() {
    const t = Sync.tinhTrang();
    if (!t) return '';
    const canh = [];
    if (t.lo) canh.push('The link publishes the whole response sheet, which can expose student names. Stop publishing, then publish only the XemTrang sheet.');
    if (t.ct) canh.push('The formula in the XemTrang sheet shows an error. Check the name of the response sheet in the formula.');
    else if (!t.co) canh.push('The published sheet has no results yet. Open the XemTrang sheet: cell A1 should show rows starting with HH7E. If it shows #N/A, no new result has reached the form.');
    if (t.hong) canh.push(`There are ${t.hong} results that this view code cannot open.`);
    return (t.co ? `<p>The published sheet holds <b>${t.co}</b> results sent from student devices.${t.moi ? ` Latest student activity: <b>${date(t.moi)}</b>.` : ''}</p>` : '') + canh.map(c => `<p class="r-canh">⚠ ${c}</p>`).join('');
  }
  function bieuMau() {
    const last = Sync.lastPull();
    if (Sync.bang()) return `<section class="r-connect"><p><b>✔ Auto-update is on.</b> The page reads the published sheet every 5 minutes; press Update now to see it straight away. <span class="r-when">${last ? `Last update: ${date(last)}.` : 'Not loaded yet.'}</span></p>${tinhTrang()}<div class="btns"><button type="button" class="main" data-act="sync">Update now</button><button type="button" data-act="resync">Reload everything</button><button type="button" data-act="bang-tat">Turn auto-update off</button></div></section>`;
    return `<section class="r-connect"><p class="r-canh"><b>⚠ Auto-update is not on for this device, so the figures below only include students who signed in on this device.</b></p><p>Results from other devices are still sent to the Google Form. Turn it on once on this device and the figures appear here by themselves.</p>
      <ol class="r-steps"><li>In your spreadsheet add a new sheet named <b>XemTrang</b> and paste this formula into cell A1: <code>${esc(CONG_THUC)}</code> <button type="button" data-act="bang-ct">Copy the formula</button></li>
      <li>Choose <b>File → Share → Publish to web</b>, pick <b>XemTrang</b> and the <b>.csv</b> format, press <b>Publish</b> and copy the link.</li>
      <li>Paste the link and your view code into the two boxes below.</li></ol>
      <label for="r-link"><b>Published link</b></label><div class="r-code"><input type="url" id="r-link" autocomplete="off" placeholder="https://docs.google.com/spreadsheets/d/e/…/pub?…"></div>
      <label for="r-xem"><b>View code</b> (only the teacher keeps it)</label><div class="r-code"><input type="password" id="r-xem" autocomplete="off"><button type="button" class="main" data-act="bang-bat">Turn auto-update on</button></div>
      <p class="small">If the formula shows an error, change ; to a comma and type the exact name of the sheet that holds the answers.</p>
      <p class="small">No “Publish to web” item? Enter just the view code and turn it on, then paste the answers under Export &amp; manage.</p></section>`;
  }
  function connect() {
    if (window.claude) return '';
    if (Sync.fb) {
      const last = Sync.lastPull();
      return `<section class="r-connect"><p><b>✔ Students sign in with issued or self-registered accounts.</b> Figures from every device arrive every minute. <span class="r-when">${last ? `Last update: ${date(last)}.` : 'Not loaded yet.'}</span></p><div class="btns"><button type="button" class="main" data-act="sync">Update now</button><button type="button" data-act="resync">Reload everything</button><button type="button" data-tab="tai-khoan">Create and print accounts</button><button type="button" data-act="list">Download the list</button></div></section>`;
    }
    if (!Sync.on) return `<section class="r-connect"><p><b>⚠ No Google Sheet connected: only students who sign in on this device are counted.</b></p><p>Students using a phone or another computer will not appear here. Connect once and data from every device arrives by itself.</p><a class="go" href="huong-dan-thong-ke.html">Connect now</a></section>`;
    if (!Sync.reads && Sync.coKhoa) return bieuMau();
    if (!Sync.reads) return `<section class="r-connect"><p><b>✔ Collecting results through a Google Form.</b> Whatever device a student uses, their results are sent to your form automatically.</p><p>To see them here: open the form → <b>Responses</b> → <b>Link to Sheets</b>. In the sheet, click the letter <b>B</b> at the top of the column, press Ctrl+C, then paste into the code box.</p><button type="button" class="main" data-tab="xuat">Paste responses</button></section>`;
    const last = Sync.lastPull();
    return `<section class="r-connect">${Sync.code()
      ? `<p><b>Results from students’ devices</b> update every minute. <span class="r-when">${last ? `Last update: ${date(last)}.` : 'Not loaded yet.'}</span></p><div class="btns"><button type="button" class="main" data-act="sync">Update now</button><button type="button" data-act="resync">Reload everything</button><button type="button" data-act="forget">Change read code</button></div>`
      : `<label for="r-code"><b>Read code</b> (the code you set in Apps Script). Enter it only on your own device.</label><div class="r-code"><input type="password" id="r-code" autocomplete="off"><button type="button" class="main" data-act="sync">Load results</button></div>`}</section>`;
  }
  const WHY = { PERMISSION_DENIED: 'Google refused: check the teacher email in the Firestore security rules.', 'chua-dang-nhap': 'Sign out, then sign in again.', TOKEN_EXPIRED: 'Sign out, then sign in again.', INVALID_REFRESH_TOKEN: 'Sign out, then sign in again.', mang: 'Could not connect. Check the network.',
    bang: 'Could not read the published sheet. Check the link (the .csv format) and your network.', 'sai-ma-xem': 'The view code is not right.', 'sai-ma': 'Wrong read code.', 'chua-dat-ma': 'The teacher code in Apps Script has not been changed (at least 8 characters).', khoa: 'Too many wrong codes. Wait 10 minutes and try again.' };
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
    if (!quiet) say('Loading results…');
    try {
      const nhan = (n, c, e) => Auth.merge(n, c, valid(e));
      if (Sync.fb) { const r = await Sync.keo(all, nhan); got = r.so; Auth.importRoster(r.hoSo.map(u => [u.name, u.cls, u.tu])); }
      else got = Sync.reads ? await Sync.pull(all, nhan) : await Sync.docBang(all, nhan);
      msg = got ? `Received ${got} new records.` : 'No new results.';
    } catch (e) { msg = WHY[e.message] || (Sync.fb ? `Could not get the figures (${e.message}).` : 'Could not reach the Google Sheet. Check the network and the deployment (who has access: Anyone).'); }
    pulling = false;
    const el = root(), box = el.querySelector('#r-in'), typing = box?.value || el.contains(document.activeElement) && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (el.hidden || !Auth.isTeacher()) return;
    if (quiet && (!got && !doiTinhTrang() || typing)) { const when = el.querySelector('.r-when'); if (when && Sync.lastPull()) when.textContent = `Last update: ${date(Sync.lastPull())}.`; return; }
    redraw(msg);
  }

  /* Bố cục theo trang quản trị mẫu: thẻ chọn mục, tám ô số liệu, rồi bảng tài khoản học sinh. */
  const TABS = [['tong-quan', 'Overview', 'home'], ['bieu-do', 'Charts', 'chart'], ['xuat', 'Export & manage', 'folder']];
  const cacThe = () => Sync.fb ? [...TABS, ['tai-khoan', 'Account', 'pen']] : TABS;
  /* Mã học sinh suy từ tên và lớp nên máy nào cũng ra như nhau. */
  const maHS = id => `HS7-${String(parseInt(fnv(id), 16) % 10000).padStart(4, '0')}`;
  const joined = t => t ? `${new Date(t).toLocaleTimeString('en-GB')}<br>${new Date(t).toLocaleDateString('en-GB')}` : '—';
  function accounts(list, chosen) {
    const status = Sync.fb ? 'Includes every student with an account, on whichever device they sign in.' : Sync.reads || Sync.bang() ? 'Includes students who signed in on this device and on every device that reports to your Google Sheet.' : 'Currently includes students who signed in on this device and the result codes you have imported.';
    return `<section class="r-card-box" data-t="hs"><h2>All student accounts (${list.length})</h2><p class="r-lead">${status}</p>
      <div class="btns">${Sync.fb || (Sync.reads && Sync.code()) || Sync.bang() ? '<button type="button" class="main" data-act="sync">Update data</button>' : ''}<button type="button" data-tab="bieu-do">Detailed charts</button></div>
      ${list.length ? `<input type="search" data-search placeholder="Search by name…" aria-label="Search students by name" autocomplete="off" value="${esc(find)}">` + table(['ID / Registered', 'Full name', 'Class', 'Lessons', 'Exercises', 'Visits', 'Test score', 'Practice', 'Stars', 'Profile'], list.map(({ id, u, s, p, first, lastIn, week, off }) =>
        `<tr${id === picked ? ' class="on"' : ''}><td class="r-id"><b>${maHS(id)}</b><small>${joined(first || u.created)}</small></td><th scope="row">${esc(u.name)}${tag({ off, u })}</th><td>${esc(u.cls)}</td><td>${p.lessons}/${lessonTotal()}</td><td class="r-prog">${meter(p.ex, exTotal())}<small>${p.ex}/${exTotal()} · ${pct(p.ex, exTotal())}</small>${p.inner ? `<small>+ ${p.inner} in-lesson items</small>` : ''}</td><td><b>${s.logins}</b> visits<small>7 days: ${week} · ${date(lastIn)}</small></td><td>${s.tests.length ? `<b class="r-score">${avg(s.tests)}</b>` : '—'} <small>${s.tests.length} attempts</small></td><td>${s.n ? `${s.ok}/${s.n}` : '—'}</td><td>${s.stars}★</td><td><button type="button" class="r-view" data-pick="${esc(id)}" aria-expanded="${id === picked}" aria-label="View the full record of ${esc(u.name)}">View all</button></td></tr>`))
        : '<p class="r-empty">No students yet. Students press “Sign in” on this device, or upload your class list at the top of the page.</p>'}</section>
      ${chosen ? `<div class="r-detail"><h2>${esc(chosen.u.name)} · Class ${esc(chosen.u.cls)}${tag(chosen)}</h2>${detail(chosen.s, chosen.p)}<div class="btns">${Sync.fb ? '' : '<button type="button" data-act="pin">Reset PIN</button>'}<button type="button" data-act="remove">Delete this student</button></div>${chonGop(chosen.id)}</div>` : ''}`;
  }
  /* ---- Học sinh xem mục nào trong app ---- */
  const MUC = [['home', 'Home'], ['hoc', 'Lessons'], ['bt', 'Exercises'], ['lab', 'Lab 3D'], ['ve', 'Drawing'], ['ggb', 'GeoGebra'], ['stem', 'STEM'], ['game', 'Games'], ['docs', 'Resources'], ['exam', 'Tests'], ['kttx', 'Regular tests'], ['ai', 'AI Tutor']];
  const tenMuc = k => MUC.find(m => m[0] === k)?.[1] || k;
  const cuaMuc = (s, k) => [...s.views].filter(([a]) => a === k || a.startsWith(`${k}:`));
  const luot = (r, k) => cuaMuc(r.s, k).reduce((n, [, v]) => n + v[0], 0);
  const lanCuoi = (r, k) => Math.max(0, ...cuaMuc(r.s, k).map(([, v]) => v[1]));
  const rutGon = list => list.length > 4 ? `${list.slice(0, 4).join(', ')} +${list.length - 4}` : list.join(', ');
  /* Mục Lab, Bài học, Trò chơi kèm tên cụ thể em đã xem. */
  const chiTiet = { lab: r => rutGon(cuaMuc(r.s, 'lab').map(([a]) => esc(simName(a.slice(4))))), hoc: r => rutGon([...r.s.lessons].map(x => esc(short(x)))), game: r => rutGon(Object.keys(r.s.games).map(g => esc(gameName(g)))) };
  const mucView = k => ({ title: tenMuc(k), has: r => luot(r, k) > 0, yes: 'Viewed', no: 'Not viewed', sort: most(r => luot(r, k)),
    cols: [['Times opened', r => luot(r, k)], ['Latest', r => date(lanCuoi(r, k))], ...(chiTiet[k] ? [['What was viewed', chiTiet[k]]] : [])] });
  function hopMuc(list) {
    const rows = MUC.map(([k, name]) => [k, name, list.filter(r => luot(r, k) > 0).length, list.reduce((n, r) => n + luot(r, k), 0)]);
    const max = Math.max(1, ...rows.map(r => r[2]));
    return `<section class="r-card-box r-muc"><h2>Which sections students view</h2><p class="r-lead">Each section counts once per visit. Press “Who” to see the students’ names.</p>
      ${table(['Section', 'Students who viewed', 'Opens', 'Details'], rows.map(([k, name, em, n]) => `<tr><th scope="row">${name}</th><td class="r-prog">${meter(em, max)}<small>${em} em</small></td><td>${n}</td><td><button type="button" class="r-view" data-card="muc-${k}" aria-expanded="${card === `muc-${k}`}" aria-label="See who opened ${name}">Xem ai</button></td></tr>`))}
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
    return `<section class="r-connect r-gop"><p><b>There are ${list.length} names may belong to one student</b> (missing accents or spelled differently). Merge them so the figures add up in one place.</p>
      <ul>${list.slice(0, 20).map(({ from, to, tu, sang }) => `<li><span><b>${esc(tu.name)}</b> (${esc(tu.cls)}) → <b>${esc(sang.name)}</b> (${esc(sang.cls)})</span> <button type="button" data-act="gop" data-from="${esc(from)}" data-to="${esc(to)}">Merge</button></li>`).join('')}</ul></section>`;
  }
  /* Trong hồ sơ: chọn em để gộp (khi sai cả tên hoặc sai lớp). */
  function chonGop(id) {
    const u = Auth.users()[id], others = Object.entries(Auth.users()).filter(([k]) => k !== id)
      .sort(([, a], [, b]) => (a.cls !== u.cls) - (b.cls !== u.cls) || byName({ u: a }, { u: b }));
    return others.length ? `<div class="r-chon-gop"><label for="r-gop">Same person as</label><select id="r-gop">${others.map(([k, x]) => `<option value="${esc(k)}">${esc(x.name)} · ${esc(x.cls)}</option>`).join('')}</select><button type="button" data-act="gop-chon">Merge into the chosen student</button></div>` : '';
  }
  /* ---- Danh sách sau mỗi ô số liệu ---- */
  const VISIT = [['Visits', r => r.s.logins], ['Latest', r => date(r.lastIn)]];
  const recent = (a, b) => b.lastIn - a.lastIn || byName(a, b);
  const most = f => (a, b) => f(b) - f(a) || byName(a, b);
  const VIEWS = {
    hs: { title: 'Students signed in', first: 'co', today: true, has: r => r.s.logins > 0, yes: 'Signed in', no: 'Not signed in yet', cols: VISIT, sort: recent },
    tc: { title: 'Visits', today: true, has: r => r.s.logins > 0, yes: 'Have visited', no: 'Not visited yet', cols: VISIT, sort: recent },
    bt: { title: 'Exercises done', has: r => r.s.done.size > 0, yes: 'Have done work', no: 'No work yet', sort: most(r => r.p.ex * 1000 + r.p.inner),
      cols: [['Textbook exercises', r => r.p.ex], ['In-lesson items', r => r.p.inner], ['Progress', r => pct(r.p.ex, exTotal())]] },
    kt: { title: 'Tests taken', has: r => r.s.tests.length > 0, yes: 'Took a test', no: 'No test yet', sort: most(r => r.s.tests.length),
      cols: [['Tests taken', r => r.s.tests.length], ['Average mark (out of 10)', r => avg(r.s.tests)]] },
    lam: { title: 'Students doing exercises', has: r => worked(r.s), yes: 'Have done work', no: 'No work yet', sort: most(r => r.s.done.size + r.s.n + r.s.tests.length),
      cols: [['Items marked done', r => r.s.done.size], ['Practice questions', r => r.s.n], ['Tests', r => r.s.tests.length]] },
    td: { title: 'Average completion', first: 'tat', has: r => r.p.ex > 0, yes: 'Has progress', no: 'No progress yet', sort: most(r => r.p.ex),
      cols: [['Exercises done', r => `${r.p.ex}/${exTotal()}`], ['Progress', r => pct(r.p.ex, exTotal())]] },
    lt: { title: 'Practice questions correct', has: r => r.s.n > 0, yes: 'Has practised', no: 'Not practised yet', sort: most(r => r.s.ok),
      cols: [['Correct / answered', r => `${r.s.ok}/${r.s.n}`], ['Accuracy', r => rate(r.s.ok, r.s.n)]] },
    gio: { title: 'Study time', has: r => r.s.sec > 0 || r.s.plays > 0, yes: 'Has studied', no: 'No study time yet', sort: most(r => r.s.sec),
      cols: [['Study time', r => time(r.s.sec)], ['Games played', r => r.s.plays]] },
  };
  function cardList(list) {
    const v = VIEWS[card] || (card?.startsWith('muc-') ? mucView(card.slice(4)) : null);
    if (!v) return '';
    const sets = { co: list.filter(v.has), chua: list.filter(r => !v.has(r)) };
    const chips = [['co', v.yes]];
    if (v.today) { sets.nay = list.filter(r => r.lastIn >= midnight(0)); chips.push(['nay', 'Visited today']); }
    chips.push(['chua', v.no]);
    if (v.first) { sets.tat = list; chips.unshift(['tat', 'All']); }
    sets.ngoai = list.filter(r => r.off);
    if (v.cols === VISIT && sets.ngoai.length) chips.push(['ngoai', 'Not on list']);
    const shown = [...(sets[loc] || [])].sort(loc === 'chua' ? byName : v.sort);
    return `<section class="r-card-box" data-t="ds"><div class="r-ds-head"><h2>${v.title}</h2><button type="button" data-card="${card}">Close list</button></div>
      <div class="r-chon">${chips.map(([k, name]) => `<button type="button" data-loc="${k}" aria-pressed="${k === loc}">${name} (${sets[k].length})</button>`).join('')}</div>
      ${shown.length ? table(['STT', 'Full name', 'Class', ...v.cols.map(c => c[0])], shown.map((r, i) => `<tr><td>${i + 1}</td><th scope="row"><button type="button" class="r-ten" data-pick="${esc(r.id)}">${esc(r.u.name)}</button>${tag(r)}</th><td>${esc(r.u.cls)}</td>${v.cols.map(c => `<td>${c[1](r)}</td>`).join('')}</tr>`)) + '<p class="small">Click a name to see that student’s profile.</p>' : '<p class="r-empty">No students in this group.</p>'}</section>`;
  }
  function overview(list) {
    const total = f => list.reduce((n, r) => n + f(r.s), 0), today = byDay(list, 1)[0], tests = list.flatMap(r => r.s.tests);
    return `${hopGop()}<p class="r-lead">Click a figure to see the list of students.</p>${cards([
      ['Students signed in', list.filter(r => r.s.logins > 0).length, `today: ${list.filter(r => r.lastIn >= midnight(0)).length} · of ${list.length} accounts` + (list.some(r => r.off) ? ` · ${list.filter(r => r.off).length} not on the list` : ''), 'hs'],
      ['Visits', total(s => s.logins), `today: ${today.logins}`, 'tc'],
      ['Textbook exercises done', list.reduce((a, r) => a + r.p.ex, 0), `and ${list.reduce((a, r) => a + r.p.inner, 0)} in-lesson items`, 'bt'],
      ['Tests taken', tests.length, `Average score: ${avg(tests)}/10`, 'kt'],
      ['Students doing exercises', list.filter(r => worked(r.s)).length, `today: ${today.work.size} students`, 'lam'],
      ['Average completion', list.length ? pct(list.reduce((a, r) => a + r.p.ex, 0), list.length * exTotal()) : '—', `of ${exTotal()} exercises`, 'td'],
      ['Practice questions correct', total(s => s.ok), `out of ${total(s => s.n)} questions answered`, 'lt'],
      ['Study time', time(total(s => s.sec)), `${total(s => s.plays)} game plays`, 'gio']])}
      ${card?.startsWith('muc-') ? '' : cardList(list)}
      ${hopMuc(list)}
      ${accounts(list, list.find(r => r.id === picked))}`;
  }
  function charts(list) {
    const weak = Object.create(null);
    for (const { s } of list) for (const [id, [a, b]] of Object.entries(s.sims)) { const w = weak[id] || (weak[id] = [0, 0]); w[0] += a; w[1] += b; }
    const hard = Object.entries(weak).filter(([, [a, b]]) => b >= 3 && a / b < 0.7).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]).slice(0, 3);
    return `${hard.length ? `<p class="r-weak"><b>Topics to revise</b> (below 70% correct): ${hard.map(([id, [a, b]]) => `${esc(simName(id))} ${rate(a, b)}`).join(' · ')}</p>` : ''}
      ${byClass(list)}
      <div class="ch-grid">${dayCharts(list)}${chapterChart(list)}${scoreChart(list)}</div>`;
  }
  function manage() {
    return `<section class="r-box">${Sync.reads ? '<details><summary>Enter result codes (if a student’s device cannot send them)</summary>' : '<h2>Receive results from another device</h2>'}<label for="r-in">Paste the codes students sent (several at once is fine)</label><textarea id="r-in" rows="3" placeholder="HH7Z.…"></textarea>
        <div class="btns"><button type="button" class="main" data-act="import">Import codes</button><label class="filebtn">Choose result files<input type="file" id="r-files" accept=".txt,.csv,text/plain,text/csv" multiple></label></div>${Sync.reads ? '</details>' : ''}</section>
      <section class="r-box"><h2>Export and manage</h2><div class="btns"><button type="button" data-act="csv">Download scores (CSV)</button><button type="button" data-act="copy">Copy the table to paste into Excel</button><button type="button" data-act="wipe">Delete all student data</button></div>
        <details class="r-pwbox"${Sync.fb ? ' hidden' : ''}><summary>Change teacher password</summary><div class="r-pw"><input type="password" id="r-pw" placeholder="New password" aria-label="New password" autocomplete="new-password"><input type="password" id="r-pw2" placeholder="Repeat it" aria-label="Repeat the password" autocomplete="new-password"><button type="button" data-act="pw">Change</button></div></details></section>`;
  }
  /* ---- Danh sách lớp: đưa lên từ Excel, tải về ---- */
  let pending = null, typed = ''; // danh sách vừa đọc, chờ thầy cô bấm Thêm; lớp gõ tay
  function preview() {
    const { list, skipped, noClass } = pending, classes = [...new Set(list.map(x => x[1]))];
    return `<div class="r-preview"><p><b>Found ${list.length} students</b> · class ${esc(classes.join(', '))}. Check them, then press Add.</p>
      ${table(['STT', 'Full name', 'Class'], list.slice(0, 10).map(([name, c], i) => `<tr><td>${i + 1}</td><th scope="row">${esc(name)}</th><td>${esc(c)}</td></tr>`))}
      ${list.length > 10 ? `<p class="small">${list.length - 10} more students in the list.</p>` : ''}${skipped ? `<p class="small">Skipped ${skipped} rows that are not names.</p>` : ''}${noClass ? `<p class="small">${noClass} students have no class: fill in the Class box and choose the file again.</p>` : ''}
      <div class="btns"><button type="button" class="main" data-act="roster-ok">${Sync.fb ? `Create accounts for ${list.length} students` : `Add ${list.length} students`}</button><button type="button" data-act="roster-no">Cancel</button></div></div>`;
  }
  function rosterBox(list) {
    return `<section class="r-roster"><div class="btns"><label class="filebtn main">Upload student list<input type="file" id="r-roster" accept=".xlsx,.xls,.csv,.txt"></label>${list.length ? '<button type="button" data-act="list">Download the list</button>' : ''}</div>
      <p class="small">Choose an Excel (.xlsx) or CSV file with a <b>Full name</b> column and a <b>Class</b> column. The file is read only on this device.</p>
      <div class="r-defcls"><label for="r-defcls">Class (if the file has no Class column)</label><input id="r-defcls" maxlength="10" placeholder="7A" autocomplete="off" value="${esc(typed)}"></div>
      <details><summary>Or paste a list copied from Excel</summary><textarea id="r-paste" rows="5" aria-label="List pasted from Excel" placeholder="Nguyễn Văn An&#9;7A"></textarea><div class="btns"><button type="button" data-act="paste">Read the pasted list</button></div></details>
      ${pending ? preview() : ''}</section>`;
  }
  function takeRoster(result) {
    pending = result.list.length ? result : null;
    redraw(result.list.length ? '' : result.noClass ? `Found ${result.noClass} names but no class. Fill in the Class box and try again.` : 'No student names found in the list.');
    root().querySelector('.r-preview')?.scrollIntoView({ block: 'nearest' });
  }
  const rosterError = e => e?.message === 'xls' ? 'This is an old-style Excel file (.xls). Open it, save it as .xlsx and upload that.' : e?.message === 'to' ? 'The file is too large. Keep only the student list in it.' : 'This file cannot be read. Save it as CSV, or copy the cells in Excel and paste them into the box below.';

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
    catch (e) { dsTK = []; loi = WHY[e.message] || 'Could not get the account list. Check the network.'; }
    dangTai = false;
    if (!root().hidden && Auth.isTeacher()) redraw(loi || note); // giữ lời báo đang hiện (đã tạo bao nhiêu tài khoản…)
  }
  function theTaiKhoan() {
    if (!dsTK) taiDS();
    const ds = locTK(), lop = [...new Set((dsTK || []).map(a => a.cls))].sort();
    return `${rosterBox([])}
      <section class="r-card-box" data-t="dk"><h2>Self-registration</h2>${moDK === 'luat-cu'
        ? '<p class="r-lead"><b>⚠ Not open yet.</b> Paste the new security rules into Firebase once (step 5 of the guide), then reload this page.</p><a class="go" href="huong-dan-tai-khoan.html">Open the guide</a>'
        : `<label class="r-mo"><input type="checkbox" id="r-mo"${moDK === null ? ' disabled' : moDK ? ' checked' : ''}> Let people register their own accounts</label>
      <p class="r-lead">While this is on, anyone who opens the site can register and appears in the list below, labelled “Self-registered”. Turn it off once everyone is in; existing accounts keep working.</p>`}</section>
      <section class="r-card-box" data-t="tk"><h2>Student accounts${dsTK ? ` (${dsTK.length})` : ''}</h2>
      <p class="r-lead">Each account works on any device. Only the teacher account can see the list and the passwords.</p>
      <div class="btns"><button type="button" class="main" data-act="tk-in">Print slips for students</button><button type="button" data-act="tk-csv">Download the account list (Excel)</button><button type="button" data-act="tk-tai">Reload the list</button></div>
      <div class="r-filters"><label>Class <select data-f="cls"><option value="">All</option>${lop.map(c => `<option ${c === cls ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label></div>
      ${!dsTK ? '<p class="r-empty">Loading the list…</p>' : ds.length ? table(['Account', 'Password', 'Full name', 'Class', 'Manage'], ds.map(a => `<tr><td><b>${esc(maTK(a))}</b></td><td><code>${esc(a.pw)}</code></td><th scope="row">${esc(a.name)}${a.tu ? ' <span class="r-ngoai">Self-registered</span>' : ''}</th><td>${esc(a.cls)}</td><td class="r-nut"><button type="button" data-act="tk-mk" data-uid="${esc(a.uid)}">New password</button><button type="button" data-act="tk-xoa" data-uid="${esc(a.uid)}">Delete</button></td></tr>`)) : '<p class="r-empty">No accounts yet. Upload a class list above to create them.</p>'}</section>`;
  }
  async function taoTK() {
    if (!pending || dangTao) return;
    const ds = pending.list, khoa = (n, c) => Auth.chuan(`${n.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi')}|${c.toLocaleLowerCase('vi')}`);
    dangTao = true;
    say(`Creating accounts… 0/${ds.length}`);
    let tin;
    try {
      const r = await TaiKhoan.taoTaiKhoan(ds, khoa, n => say(`Creating accounts… ${n}/${ds.length}`));
      pending = null;
      tin = `Created ${r.tao} accounts.${r.boQua ? ` ${r.boQua} students already had one.` : ''}`;
    } catch (e) {
      tin = `Created ${e.tao || 0} accounts, then stopped. ` + (/TOO_MANY|QUOTA/.test(e.message) ? 'Google allows about 100 new accounts per hour. Wait an hour and press create again; existing students are skipped.' : WHY[e.message] || `Press create again; existing students are skipped (${e.message}).`);
    }
    dangTao = false; dsTK = null;
    Auth.importRoster(ds);
    redraw(tin);
  }
  /* Phiếu phát cho học sinh: in hai cột, cắt theo đường đứt. */
  function inPhieu() {
    const ds = locTK().filter(a => !a.tu); // phiếu phát chỉ cho tài khoản thầy cô cấp
    if (!ds.length) return say('There is no issued account to print yet.');
    let p = document.getElementById('r-phieu');
    if (!p) { p = document.createElement('div'); p.id = 'r-phieu'; document.body.append(p); }
    const trang = location.origin + location.pathname.replace(/index\.html$/, '');
    p.innerHTML = ds.map(a => `<article><h3>MATHVERSE 7</h3><p><b>${esc(a.name)}</b> · Class ${esc(a.cls)}</p><dl><dt>Account</dt><dd>${esc(a.code.toUpperCase())}</dd><dt>Password</dt><dd>${esc(a.pw)}</dd></dl><p class="r-web">${esc(trang)}</p><p>Keep this slip private.</p></article>`).join('');
    document.body.classList.add('in-phieu');
    addEventListener('afterprint', () => document.body.classList.remove('in-phieu'), { once: true });
    window.print();
  }

  function teacher() {
    const list = rows();
    return `<h1>Students and learning statistics</h1>
      ${Sync.fb ? '' : rosterBox(list)}
      ${connect()}
      <div class="r-tabs" role="tablist" aria-label="Management sections">${cacThe().map(([id, name, ic]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${tab === id}">${Art.icon(ic)}${name}</button>`).join('')}</div>
      ${tab === 'tai-khoan' && Sync.fb ? theTaiKhoan() : tab === 'xuat' ? manage() : filters(true) + (tab === 'bieu-do' ? charts(list) : overview(list))}`;
  }

  /* ---- Trang học sinh ---- */
  function student(me) {
    const s = sum(Auth.events(me.id), since()), p = progress(me.id);
    return `<h1>My results</h1><p class="r-lead">${esc(me.name)} · Class ${esc(me.cls)}</p>${filters(false)}
      ${cards([['Sign-ins', s.logins], ['Exercise progress', pct(p.ex, exTotal()), `${p.ex}/${exTotal()} exercises`], ['Study time', time(s.sec)], ['Practice correct', rate(s.ok, s.n), `${s.ok}/${s.n} questions`], ['Items marked done', s.done.size], ['Game stars', `${s.stars}★`, `${s.plays} plays`]])}
      ${detail(s, p)}
      ${Sync.on ? '<p class="small">Your results are sent to your teacher automatically when you are online.</p>' : `<section class="r-box"><h2>Send results to your teacher</h2><p>If you study on your own device, copy the code or download the file and send it to your teacher.</p>
        <div class="btns"><button type="button" class="main" data-act="code">Copy result code</button><button type="button" data-act="file">Download result file</button></div></section>`}`;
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
    if (code.length > 2e6) throw new Error('the code is too long');
    const [head, body, check] = code.split('.');
    let data;
    if (head === 'HH7E') data = await Sync.giaiMa(code); // mã đã mã hoá: cần mã xem
    else {
      let bytes = Uint8Array.from(atob(body), c => c.charCodeAt(0));
      if (head === 'HH7Z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
      data = new TextDecoder().decode(bytes);
      if (fnv(data) !== check) throw new Error('the code was altered or is incomplete');
    }
    const o = JSON.parse(data), now = Date.now();
    if (o.v !== 1 || typeof o.n !== 'string' || typeof o.c !== 'string' || !Array.isArray(o.e) || o.e.length > 20000) throw new Error('the code has the wrong format');
    return { n: o.n, c: o.c, e: valid(o.e, now) };
  }
  async function receive(text) {
    const flat = text.replace(/\s+/g, ''), codes = flat.match(/HH7[ZJ]\.[A-Za-z0-9+/=]+\.[0-9a-f]{8}|HH7E\.[A-Za-z0-9+/=]+\.[A-Za-z0-9+/=]+\.[0-9a-f]{8}/g) || [];
    if (!codes.length) return flat.includes('HH7') ? 'The code is incomplete. Copy the whole code again.' : 'No result code found.';
    const got = []; let bad = 0;
    for (const code of codes) {
      try { const d = await unpack(code), who = Auth.merge(d.n, d.c, d.e); if (who) got.push(`${who.name} (${who.cls})`); else bad++; }
      catch (e) { if (e.message === 'chua-co-ma-xem') return 'These codes are encrypted. Turn on auto-update with your view code, then import again.'; bad++; }
    }
    return `${got.length ? `Imported results for ${[...new Set(got)].join(', ')}.` : ''}${bad ? ` There were ${bad} damaged codes that could not be imported.` : ''}`.trim();
  }

  /* ---- Xuất bảng ---- */
  function sheet() {
    const head = ['Name', 'Class', 'Sign-ins', 'Last sign-in', 'Study time (minutes)', 'Practice questions correct', 'Practice questions answered', 'Accuracy', 'Items marked done', 'Solutions opened', 'Games played', 'Total stars', 'Tests taken', 'Average test score (out of 10)', `Exercises done (out of ${exTotal()})`, 'Exercise progress (%)', `Lessons opened (out of ${lessonTotal()})`, 'Sign-ins, last 7 days', 'First sign-in', 'In-lesson items done', ...Games.list.map(g => `${g.name} (best score)`)];
    return [head, ...rows().map(({ u, s, p, week, first }) => [u.name, u.cls, s.logins, date(s.last), Math.round(s.sec / 60), s.ok, s.n, rate(s.ok, s.n), s.done.size, s.sol.size, s.plays, s.stars, s.tests.length, s.tests.length ? avg(s.tests) : '', p.ex, String(share(p.ex, exTotal())), p.lessons, week, date(first), p.inner, ...Games.list.map(g => s.games[g.id]?.best ?? '')])];
  }
  const safe = v => { const s = String(v); return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; }; // không cho Excel chạy như công thức
  /* Danh sách học sinh đúng như bảng đang xem (theo lớp đã chọn và thứ tự sắp xếp). */
  const roster = () => [['STT', 'Student ID', 'Registered on', 'Name', 'Class', 'Lessons opened', 'Exercises done', 'Exercise progress (%)', 'Visits', 'Visits in the last 7 days', 'Last visit', 'Tests taken', 'Average test score (out of 10)', 'In-lesson items done', 'Sections viewed in the app', 'Note'],
    ...rows().map(({ id, u, s, p, first, lastIn, week, off }, i) => [i + 1, maHS(id), new Date(first || u.created || Date.now()).toLocaleDateString('en-GB'), u.name, u.cls, p.lessons, p.ex, String(share(p.ex, exTotal())), s.logins, week, date(lastIn), s.tests.length, s.tests.length ? avg(s.tests) : '', p.inner, MUC.filter(([k]) => cuaMuc(s, k).length).map(m => m[1]).join(', '), ghiChu({ off, u })])];
  const toCsv = data => '\uFEFF' + data.map(r => r.map(v => { const s = safe(v); return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(';')).join('\r\n');
  const csv = () => '\uFEFF' + sheet().map(r => r.map(v => { const s = safe(v); return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(';')).join('\r\n');
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'hs';
  async function save(filename, data) {
    try {
      const dl = await downloads;
      if (dl) await dl.save({ filename, data });
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/plain;charset=utf-8' })); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
      return `Downloaded ${filename}.`;
    } catch (e) { return e?.code === 'declined' ? 'Download cancelled.' : 'The file cannot be downloaded here. Use the copy button.'; }
  }
  async function copy(text, done) {
    try { await navigator.clipboard.writeText(text); say(done); }
    catch {
      const box = Object.assign(document.createElement('textarea'), { className: 'copybox', rows: 6, value: text, readOnly: true, ariaLabel: 'Text to copy' });
      root().querySelector('.copybox')?.remove(); root().querySelector('.r-msg').after(box); box.select(); say('The browser does not allow automatic copying. Press Ctrl+C (or press and hold, then choose “Copy”).');
    }
  }
  const say = t => { note = t; const el = root().querySelector('.r-msg'); if (el) { el.textContent = t; el.hidden = !t; } };

  /* ---- Vẽ trang và xử lí nút ---- */
  function draw() {
    const me = Auth.user(), el = root();
    el.innerHTML = `<div class="r-wrap">${!me ? '<h1>Statistics</h1><p>Sign in to see learning results.</p><div class="btns"><button type="button" class="main" data-act="login">Sign in</button></div>' : me.role === 'gv' ? teacher() : student(me)}
      <p class="r-msg" role="status"${note ? '' : ' hidden'}>${esc(note)}</p></div>`;
    daVe = JSON.stringify(Sync.tinhTrang());
    applyFind();
  }
  const open = () => { note = ''; draw(); sync(false, true, 60000); };
  const redraw = msg => { const y = root().scrollTop, x = scrollY; note = msg || ''; draw(); root().scrollTop = y; scrollTo(0, x); };
  /* Nút cần bấm hai lần mới làm, tránh xoá nhầm. */
  const sure = btn => { if (btn.dataset.sure) return true; const was = btn.textContent; btn.dataset.sure = 1; btn.textContent = 'Press again to confirm'; setTimeout(() => { delete btn.dataset.sure; btn.textContent = was; }, 5000); return false; };

  addEventListener('DOMContentLoaded', () => {
    const el = root();
    el.addEventListener('change', async e => {
      const f = e.target.dataset.f;
      if (f) { if (f === 'cls') cls = e.target.value; else if (f === 'order') order = e.target.value; else range = e.target.value; redraw(); el.querySelector(`[data-f=${f}]`)?.focus(); }
      else if (e.target.id === 'r-mo') {
        const mo = e.target.checked; e.target.disabled = true;
        try { await TaiKhoan.batDangKy(mo); moDK = mo; redraw(mo ? 'Registration is now open.' : 'Registration of new accounts is now closed.'); }
        catch (err) { redraw(WHY[err.message] || `Could not change it (${err.message}).`); }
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
      else if (act === 'code') copy(await pack(me.id), 'Code copied. Paste it into a message to your teacher.');
      else if (act === 'file') say(await save(`results-${plain(me.name)}-${plain(me.cls)}.txt`, await pack(me.id)));
      else if (me.role !== 'gv') return;
      else if (act === 'list') say(await save(`danh-sach-hoc-sinh${cls ? '-' + plain(cls) : ''}.csv`, toCsv(roster())));
      else if (act === 'paste') takeRoster(Roster.fromText(el.querySelector('#r-paste').value, typed));
      else if (act === 'roster-no') { pending = null; redraw(); }
      else if (act === 'tk-tai') { dsTK = null; redraw(); }
      else if (act === 'tk-in') inPhieu();
      else if (act === 'tk-csv') say(await save('tai-khoan-mathverse7.csv', toCsv([['Full name', 'Class', 'Account', 'Password', 'Note'], ...locTK().map(a => [a.name, a.cls, maTK(a), a.pw, a.tu ? 'Self-registered' : ''])])));
      else if (act === 'tk-mk' || act === 'tk-xoa') {
        const a = (dsTK || []).find(x => x.uid === t.dataset.uid);
        if (!a || !sure(t)) return;
        t.disabled = true;
        try {
          if (act === 'tk-mk') { a.pw = await TaiKhoan.datLaiMatKhau(a); redraw(`New password set for ${a.name}: ${a.pw}`); }
          else { await TaiKhoan.xoaTaiKhoan(a.uid); dsTK = dsTK.filter(x => x !== a); redraw(`Deleted account ${maTK(a)}. Results already collected stay in the statistics.`); }
        } catch (e) { t.disabled = false; say(WHY[e.message] || `Could not do that (${e.message}).`); }
      }
      else if (act === 'roster-ok') {
        if (Sync.fb) return taoTK();
        const r = pending && Auth.importRoster(pending.list);
        if (!r) return say('The list cannot be saved in this browser.');
        pending = null; redraw(`Added ${r.added} students to the list.${r.had ? ` ${r.had} were already there.` : ''}${r.bad ? ` ${r.bad} invalid rows.` : ''}`);
      }
      else if (act === 'sync' || act === 'resync') { const input = el.querySelector('#r-code'); if (input) { if (!input.value.trim()) return say('Please enter the read code.'); Sync.setCode(input.value); redraw(); } sync(act === 'resync'); }
      else if (act === 'forget') { Sync.setCode(''); redraw(); }
      else if (act === 'bang-ct') copy(CONG_THUC, 'Formula copied.');
      else if (act === 'bang-tat') { Sync.tatBang(); redraw('Auto-update turned off.'); }
      else if (act === 'bang-bat') {
        const link = el.querySelector('#r-link').value, ma = el.querySelector('#r-xem').value;
        if (!ma.trim()) return say('Enter the view code.');
        try { if (await Sync.batBang(link, ma)) { redraw('Auto-update is on.'); sync(true); } else redraw('View code saved. You can now paste the answers under Export & manage.'); }
        catch (e) { say(e.message === 'lien-ket' ? 'That link is not right. Paste the link from “Publish to web”.' : 'The view code is not right.'); }
      }
      else if (act === 'import') { const text = el.querySelector('#r-in').value; redraw(await receive(text)); }
      else if (act === 'csv') say(await save('thong-ke-hinh-hoc-7.csv', csv()));
      else if (act === 'copy') copy(sheet().map(r => r.map(v => safe(v).replace(/[\t\n]/g, ' ')).join('\t')).join('\n'), 'Table copied. Open Excel and paste.');
      else if (act === 'pin') { if (sure(t)) { Auth.resetPin(picked); redraw('Reset. The student chooses a new PIN at the next sign-in.'); } }
      else if (act === 'gop' || act === 'gop-chon') {
        const from = act === 'gop' ? t.dataset.from : picked, to = act === 'gop' ? t.dataset.to : el.querySelector('#r-gop').value;
        if (sure(t)) { const ok = Auth.gop(from, to); if (ok) picked = null; redraw(ok ? 'Merged. Results sent later under the old name also count for this student.' : 'These two names could not be merged.'); }
      }
      else if (act === 'remove') { if (sure(t)) { Auth.removeStudent(picked); picked = null; redraw('The student and their results were deleted.'); } }
      else if (act === 'wipe') { if (sure(t)) { Auth.wipe(); picked = null; redraw('All student data on this device was deleted.'); } }
      else if (act === 'pw') say(await Auth.setTeacher(el.querySelector('#r-pw').value, el.querySelector('#r-pw2').value) || 'Password changed.');
    });
  });
  setInterval(() => { const el = root(); if (el && !el.hidden && document.visibilityState === 'visible') sync(false, true); }, 60000);
  addEventListener('hh7:user', () => { dsTK = null; pending = null; typed = ''; picked = null; card = null; loc = 'co'; cls = ''; range = 'all'; order = 'name'; find = ''; tab = 'tong-quan'; note = ''; const el = root(); if (el && !el.hidden) draw(); else if (el) el.innerHTML = ''; });

  return { open, sum };
})();
