/* Trang chủ, menu trượt và chân trang — bố cục theo app MathVerse 7 của thầy. */
const Home = (() => {
  const TEACHER = 'thầy Tiền';
  const $ = id => document.getElementById(id);
  const esc = Auth.esc;
  const load = (k, d = {}) => { try { return JSON.parse(localStorage.getItem('hh7.' + Auth.key(k))) || d; } catch { return d; } };
  const lessons = () => BOOK.flatMap(c => c.sections.filter(s => s.goals).map(s => ({ ...s, ch: c, no: Art.lessonNo(s.id) })));
  const exercises = () => BOOK.flatMap(c => c.sections).reduce((n, s) => n + s.ex.length, 0);
  const best = g => { try { return +localStorage.getItem('hh7.' + Auth.key('game.' + g.id)) || 0; } catch { return 0; } };
  const ASKS = ['Giải thích hai góc đối đỉnh cho em', 'Gợi ý cách chứng minh hai tam giác bằng nhau', 'Cho em 3 bài tập về tổng ba góc của tam giác'];

  /* Tiến độ, điểm và XP của người đang đăng nhập (khách: số liệu trên máy). */
  function progress() {
    const done = Object.keys(load('done')).length, tests = load('tests', []), games = Games.list.reduce((s, g) => s + best(g), 0);
    const [ok, n] = Object.values(load('score')).reduce((a, [r, t]) => [a[0] + r, a[1] + t], [0, 0]);
    const quiz = tests.length ? tests.reduce((s, x) => s + x.score, 0) / tests.length : n ? ok / n * 100 : null;
    return { pct: Math.min(100, Math.round(done / exercises() * 100)), quiz: quiz === null ? '–' : Math.round(quiz) + '%', xp: done * 10 + ok * 5 + games + tests.reduce((s, x) => s + x.score, 0) };
  }
  const stat = list => `<dl>${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

  function account() {
    const me = Auth.user();
    if (!me) return `<section class="h-login" aria-label="Đăng nhập"><div class="h-who"><span class="h-badge">${Art.icon('bot')}</span><p><b>Đăng nhập hệ thống</b><small>Lưu tiến độ và điểm kiểm tra</small></p></div>
      <button type="button" class="h-btn warm" data-login="hs">Học sinh đăng nhập</button><button type="button" class="h-btn ghost" data-login="gv">Giáo viên đăng nhập</button>
      <p class="h-note">${typeof TaiKhoan !== 'undefined' && TaiKhoan.on ? 'Đăng nhập bằng tài khoản được phát, hoặc bấm “Đăng ký” để tạo tài khoản mới.' : 'Lần đầu vào, học sinh nhập họ tên, lớp và tự đặt mã PIN 4 số.'}</p></section>`;
    let name, role, stats, action;
    if (Auth.isTeacher()) {
      const ids = Object.keys(Auth.users()), today = new Date().setHours(0, 0, 0, 0);
      const scores = ids.flatMap(id => Auth.events(id).filter(e => e[1] === 't').map(e => e[3])).filter(Number.isFinite);
      name = TEACHER.replace(/^t/, 'T'); role = 'Giáo viên Toán 7 (quản trị)';
      stats = [['Học sinh', ids.length], ['Học hôm nay', ids.filter(id => Auth.events(id).some(e => e[0] >= today)).length], ['Kiểm tra TB', scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) + '%' : '–']];
      action = `<a class="h-btn warm" href="#tk">${Art.icon('chart')}Mở Quản trị Giáo viên</a>`;
    } else {
      const p = progress();
      name = me.name; role = `Học sinh lớp ${me.cls}`;
      stats = [['Tiến độ', p.pct + '%'], ['Quiz TB', p.quiz], ['XP', p.xp]];
      action = `<a class="h-btn warm" href="#tk">${Art.icon('chart')}Xem kết quả của em</a>`;
    }
    const initials = name.split(/\s+/).slice(-2).map(w => w[0]).join('').toUpperCase();
    return `<section class="h-login" aria-label="Hồ sơ"><div class="h-who"><span class="h-badge">${esc(initials)}</span><p><b>${esc(name)}</b><small>${esc(role)}</small></p></div>${stat(stats)}${action}</section>`;
  }

  const assistant = () => `<section class="h-ai" aria-label="Trợ lí AI"><div class="h-ai-top"><span class="h-pill violet">${Art.icon('bot')}Trợ lí AI Toán học</span><a href="#ai">Mở rộng</a></div>
    <h2>Bạn cần hỗ trợ gì về Toán 7?</h2>
    <ul>${['Giải thích kiến thức dễ hiểu', 'Gợi ý cách giải (Socratic)', 'Mở mô hình 3D để minh hoạ'].map(t => `<li>${Art.icon('check')}${t}</li>`).join('')}</ul>
    <form id="h-form"><input id="h-q" aria-label="Câu hỏi cho trợ lí AI" autocomplete="off" placeholder="Nhập câu hỏi Toán 7…"><button type="submit" aria-label="Gửi câu hỏi">${Art.icon('send')}</button></form>
    <div class="h-asks">${ASKS.map(q => `<button type="button" data-q="${q}">${q}</button>`).join('')}</div>
    <div id="h-found" role="status"></div></section>`;

  const tiles = () => `<ul class="h-tiles">${[
    ['thu-vien', 'play', `Thư viện ${lessons().length} Bài học`, 'a'], ['hinh-hop', 'cube', 'Thí nghiệm Toán 3D', 'b'], ['ve-hinh', 'pen', 'Vẽ hình · GeoGebra', 'h'], ['stem', 'chip', 'Dự án STEM thực tiễn', 'c'],
    ['tu-lieu', 'book', 'Kho học liệu Việt – Anh', 'd'], ['game', 'game', 'Trò chơi học tập', 'e'], ['de-kt', 'test', 'Luyện tập – Đánh giá', 'f'], ['ai', 'bot', 'Trợ lí AI Toán học', 'g']
  ].map(([hash, ic, name, tone]) => `<li><a href="#${hash}"><span class="h-icon ${tone}">${Art.icon(ic)}</span><b>${name}</b></a></li>`).join('')}</ul>`;

  const chapters = () => `<section class="h-panel"><div class="h-panel-top"><span class="h-pill">${Art.icon('book')}SGK Toán 7 (${NOIDUNG.chapters.length} chương · ${lessons().length} bài học)</span><a href="#thu-vien">Xem đủ ${lessons().length} bài dạng thẻ ›</a></div>
    <ul class="h-chapters">${NOIDUNG.chapters.map(c => {
      const list = lessons().filter(l => l.ch.name.startsWith(`Chương ${c.roman}.`));
      return `<li><a href="#hoc-${list[0].id}"><span class="h-pic"><img src="img/chuong-${c.n}.${[3, 4, 9, 10].includes(c.n) ? 'jpg' : 'svg'}" alt="" loading="lazy"><i class="h-tag">Chương ${c.roman}</i><i class="h-count">${list.length} bài</i></span><b>${c.short}</b><span class="h-formula">${M.html(c.formula)}</span></a></li>`;
    }).join('')}</ul></section>`;

  function boxes() {
    const me = Auth.user(), p = progress();
    const list = items => `<ul>${items.map(t => `<li>${Art.icon('check')}${t}</li>`).join('')}</ul>`;
    return `<div class="h-boxes">
      <section class="b-blue"><h2>${Art.icon('cube')}Phòng thí nghiệm Toán học số</h2><a href="#hinh-hop"><img src="img/nha.jpg" alt="Mô hình ngôi nhà ghép từ hình hộp và lăng trụ" loading="lazy"></a>${list([`${SIMS.length} mô phỏng, mỗi bài học một mô phỏng riêng`, 'Kéo, xoay, khai triển, gieo, quay, chia từng bước', 'Chạy mô phỏng chậm để quan sát'])}</section>
      <section class="b-orange"><h2>${Art.icon('chip')}Dự án STEM nổi bật</h2><a href="#stem"><img src="img/cau-2.jpg" alt="Sản phẩm cầu treo giàn tam giác của Nhóm 2" loading="lazy"></a><h3>Cầu treo giàn tam giác · Eco House 3D</h3><p>Ảnh sản phẩm lớp 7A1 và quy trình 7 bước STEM.</p></section>
      <section class="b-cyan"><h2>${Art.icon('chart')}Thống kê học tập</h2>${me ? `<div class="h-numbers">${stat(Auth.isTeacher() ? [['Học sinh trên máy', Object.keys(Auth.users()).length]] : [['Tiến độ', p.pct + '%'], ['Quiz TB', p.quiz], ['XP', p.xp]])}</div><a class="h-btn solid" href="#tk">Xem chi tiết</a>` : '<p>Số liệu học tập được tính từ bài em làm trên máy này.</p><button type="button" class="h-btn solid" data-login="hs">Đăng nhập xem tiến độ</button>'}</section>
      <section class="b-green"><h2>${Art.icon('folder')}Học liệu ngoại tuyến</h2>${list(['Bản tệp zip học được khi không có mạng', `${lessons().length} bài học và ${exercises()} bài tập có lời giải`, `${SIMS.length} mô phỏng và ${Games.list.length} trò chơi`, 'Riêng Trợ lí AI cần mạng và được kết nối'])}</section></div>`;
  }

  const footer = () => `<footer class="h-foot"><p><span class="h-icon a">${Art.icon('book')}</span><b>MATHVERSE 7 • Nền tảng mô phỏng 3D Toán 7</b></p><p>SGK Toán 7 Kết nối tri thức • Đủ 10 chương • Trợ lí AI của ${TEACHER}</p></footer>`;

  /* Khi không có AI (mở từ tệp, máy chủ riêng): tìm bài học có từ trùng với câu hỏi. */
  function related(q) {
    const stop = new Set('của là gì cho em hai các một và thế nào có không tôi về bài cách giải thích hãy giúp với trong như làm sao tập cần hỏi được'.split(' '));
    const words = q.toLowerCase().split(/[^\p{L}\d]+/u).filter(w => w && !stop.has(w));
    const pairs = words.slice(1).map((w, i) => words[i] + ' ' + w);
    return lessons().map(s => {
      const title = s.title.toLowerCase(), body = [...s.know, ...s.goals].join(' ').toLowerCase();
      const has = (text, w) => new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'u').test(text);
      const score = words.reduce((n, w) => n + (has(title, w) ? 3 : has(body, w) ? 1 : 0), 0) + pairs.reduce((n, w) => n + (has(title, w) ? 6 : has(body, w) ? 2 : 0), 0);
      return [score, s];
    }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
  }

  /* Trả lời tra cứu trong khung trò chuyện khi trang chưa kết nối AI. */
  function answer(box, q) {
    const [s] = related(q);
    if (!s) { M.set(box, 'Trang này chưa kết nối trợ lí AI. Em thử hỏi bằng tên kiến thức, ví dụ “hai góc đối đỉnh”, hoặc mở mục Bài học.'); return; }
    M.set(box, `Trang này chưa kết nối trợ lí AI. Đây là phần tra cứu từ ${s.title}:\n• ${s.know.slice(0, 3).join('\n• ')}\n\nEm tự trả lời thử: ${s.check[0][0]}\n`);
    box.append(Object.assign(document.createElement('a'), { href: '#hoc-' + s.id, textContent: 'Mở bài học' }));
  }

  /* Gửi câu hỏi sang trang Trợ lí AI. */
  async function ask(q) {
    q = q.trim(); if (!q) return;
    const out = $('h-found');
    out.textContent = 'Đang kết nối trợ lí…';
    if (!await AI.ready) {
      const list = related(q);
      out.innerHTML = `<p>Trang này chưa kết nối trợ lí AI. ${list.length ? 'Bài có liên quan:' : 'Em tìm trong mục Bài học nhé.'}</p>${list.map(s => `<a href="#hoc-${s.id}">${esc(s.title)}</a>`).join('')}`;
      return;
    }
    out.textContent = '';
    addEventListener('hashchange', () => { AI.book = null; $('aiq').value = q; $('aiform').requestSubmit(); }, { once: true });
    location.hash = 'ai';
  }

  function open() {
    const box = $('homepage');
    box.innerHTML = `<div class="h-wrap"><div class="h-main">
      <section class="h-hero"><div class="h-intro"><p class="h-kicker">${Art.icon('spark')}Hệ sinh thái dạy học Toán 7 thông minh</p><h1>MATHVERSE <span>7</span></h1><p class="h-slogan"><span>Nền tảng mô phỏng</span><b>3D</b><span>Toán 7</span></p>
        <ul class="h-chips"><li class="c1">SGK Thống Nhất</li><li class="c2">AI Socratic</li><li class="c3">STEM 3D</li><li class="c4">Học liệu số</li><li class="c5">Việt – Anh</li></ul>
        <p>Kiến tạo học tập Toán 7 trực quan – tương tác – cá nhân hoá theo định hướng phát triển năng lực học sinh (${lessons().length} bài học có lời giải, bài nào cũng có mô phỏng riêng).</p>
        <div class="h-cta"><a class="h-btn warm" href="#thu-vien">${Art.icon('book')}Thư viện ${lessons().length} Bài học ${Art.icon('arrow')}</a><a class="h-btn" href="#hoc-c3-b8">${Art.icon('play')}Vào học Bài 8</a><a class="h-btn ghost" href="#hinh-hop">${Art.icon('cube')}Phòng Lab 3D</a></div></div>
        <a class="h-preview" href="#hinh-hop"><span><img src="img/cau-1.jpg" alt="Mô hình cầu treo giàn tam giác của Nhóm 1, lớp 7A1"><i>Mô hình thật lớp 7A1</i></span><b>Khám phá Phòng Lab 3D <em>›</em></b></a></section>
      ${tiles()}${chapters()}</div>
      <aside class="h-side">${account()}${assistant()}</aside>${boxes()}</div>${footer()}`;
    box.querySelectorAll('[data-login]').forEach(b => b.onclick = () => Auth.open(b.dataset.login));
    $('h-form').onsubmit = e => { e.preventDefault(); ask($('h-q').value); };
    box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => ask(b.dataset.q));
    box.scrollTop = 0;
  }

  /* Menu trượt bên trái: các khu chính và mục lục bài học. */
  function drawer() {
    const d = $('drawer');
    const links = [['home', 'home', 'Trang chủ'], ['thu-vien', 'book', 'Thư viện bài học'], ['bt-c3-b8', 'pen', `Bài tập (${exercises()} bài)`], ['hinh-hop', 'cube', 'Phòng Lab 3D'], ['ve-hinh', 'pen', 'Hướng dẫn vẽ hình'], ['geogebra', 'pen', 'GeoGebra: vẽ hình động'], ['stem', 'chip', 'Dự án STEM thực tiễn'], ['game', 'game', `Trò chơi Toán học (${Games.list.length})`], ['de-kt', 'test', 'Luyện tập – Kiểm tra'], ['tu-lieu', 'folder', 'Kho học liệu Việt – Anh'], ['ai', 'bot', 'Trợ lí AI (Socratic)'], ['tk', 'chart', 'Thành tích và tiến độ']];
    d.innerHTML = `<div class="d-head"><p><b>Mục lục Toán 7</b><small>${NOIDUNG.chapters.length} chương • ${lessons().length} bài học</small></p><button type="button" class="d-close" aria-label="Đóng menu">×</button></div>
      <nav aria-label="Các khu">${links.filter(([h]) => h !== 'tk' || Auth.user()).map(([h, ic, n]) => `<a href="#${h}">${Art.icon(ic)}${n}</a>`).join('')}</nav><h2>SGK Toán 7 – Kết nối tri thức</h2>
      ${BOOK.map((c, i) => `${c.tap !== BOOK[i - 1]?.tap ? `<h2>Tập ${c.tap}</h2>` : ''}<details><summary>${esc(c.name)}<i>${c.sections.length}</i></summary>${c.sections.map(s => `<a href="#${s.goals ? 'hoc' : 'bt'}-${s.id}">${esc(s.title)}</a>`).join('')}</details>`).join('')}`;
    d.querySelector('.d-close').onclick = () => d.close();
    d.onclick = e => { if (e.target === d || e.target.closest('a')) d.close(); };
    d.showModal();
  }

  addEventListener('DOMContentLoaded', () => { $('menu').onclick = drawer; });
  return { open, footer, progress, answer, TEACHER };
})();
