/* Tệp sinh tự động bởi i18n/build.mjs từ js/home.js – đừng sửa trực tiếp. */
/* Trang chủ, menu trượt và chân trang — bố cục theo app MathVerse 7 của thầy. */
const Home = (() => {
  const TEACHER = 'Mr. Tiền';
  const $ = id => document.getElementById(id);
  const esc = Auth.esc;
  const load = (k, d = {}) => { try { return JSON.parse(localStorage.getItem('hh7.' + Auth.key(k))) || d; } catch { return d; } };
  const lessons = () => BOOK.flatMap(c => c.sections.filter(s => s.goals).map(s => ({ ...s, ch: c, no: Art.lessonNo(s.id) })));
  const exercises = () => BOOK.flatMap(c => c.sections).reduce((n, s) => n + s.ex.length, 0);
  const best = g => { try { return +localStorage.getItem('hh7.' + Auth.key('game.' + g.id)) || 0; } catch { return 0; } };
  const ASKS = ['Explain vertical angles to me', 'Give me a hint for proving two triangles congruent', 'Give me 3 exercises on the angle sum of a triangle'];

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
    if (!me) return `<section class="h-login" aria-label="Sign in"><div class="h-who"><span class="h-badge">${Art.icon('bot')}</span><p><b>Sign in</b><small>Save your progress and test scores</small></p></div>
      <button type="button" class="h-btn warm" data-login="hs">Student sign-in</button><button type="button" class="h-btn ghost" data-login="gv">Teacher sign-in</button>
      <p class="h-note">${typeof TaiKhoan !== 'undefined' && TaiKhoan.on ? 'Sign in with an issued account, or press “Register” to create a new one.' : 'First time: students enter name and class, and choose a 4-digit PIN.'}</p></section>`;
    let name, role, stats, action;
    if (Auth.isTeacher()) {
      const ids = Object.keys(Auth.users()), today = new Date().setHours(0, 0, 0, 0);
      const scores = ids.flatMap(id => Auth.events(id).filter(e => e[1] === 't').map(e => e[3])).filter(Number.isFinite);
      name = TEACHER.replace(/^t/, 'T'); role = 'Grade 7 math teacher (admin)';
      stats = [['Students', ids.length], ['Active today', ids.filter(id => Auth.events(id).some(e => e[0] >= today)).length], ['Test average', scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) + '%' : '–']];
      action = `<a class="h-btn warm" href="#tk">${Art.icon('chart')}Open teacher dashboard</a>`;
    } else {
      const p = progress();
      name = me.name; role = `Student, class ${me.cls}`;
      stats = [['Progress', p.pct + '%'], ['Quiz TB', p.quiz], ['XP', p.xp]];
      action = `<a class="h-btn warm" href="#tk">${Art.icon('chart')}View my results</a>`;
    }
    const initials = name.split(/\s+/).slice(-2).map(w => w[0]).join('').toUpperCase();
    return `<section class="h-login" aria-label="Profile"><div class="h-who"><span class="h-badge">${esc(initials)}</span><p><b>${esc(name)}</b><small>${esc(role)}</small></p></div>${stat(stats)}${action}</section>`;
  }

  const assistant = () => `<section class="h-ai" aria-label="AI tutor"><div class="h-ai-top"><span class="h-pill violet">${Art.icon('bot')}AI math tutor</span><a href="#ai">Expand</a></div>
    <h2>What do you need help with in Grade 7 math?</h2>
    <ul>${['Clear explanations', 'Socratic hints', 'Opens 3D models to illustrate'].map(t => `<li>${Art.icon('check')}${t}</li>`).join('')}</ul>
    <form id="h-form"><input id="h-q" aria-label="Question for the AI tutor" autocomplete="off" placeholder="Type a Grade 7 math question…"><button type="submit" aria-label="Send question">${Art.icon('send')}</button></form>
    <div class="h-asks">${ASKS.map(q => `<button type="button" data-q="${q}">${q}</button>`).join('')}</div>
    <div id="h-found" role="status"></div></section>`;

  const tiles = () => `<ul class="h-tiles">${[
    ['thu-vien', 'play', `Library of ${lessons().length} lessons`, 'a'], ['hinh-hop', 'cube', '3D math lab', 'b'], ['ve-hinh', 'pen', 'Drawing · GeoGebra', 'h'], ['stem', 'chip', 'Real-world STEM projects', 'c'],
    ['tu-lieu', 'book', 'Study resources', 'd'], ['game', 'game', 'Learning games', 'e'], ['de-kt', 'test', 'Practice and tests', 'f'], ['ai', 'bot', 'AI math tutor', 'g']
  ].map(([hash, ic, name, tone]) => `<li><a href="#${hash}"><span class="h-icon ${tone}">${Art.icon(ic)}</span><b>${name}</b></a></li>`).join('')}</ul>`;

  const chapters = () => `<section class="h-panel"><div class="h-panel-top"><span class="h-pill">${Art.icon('book')}Grade 7 Maths (${NOIDUNG.chapters.length} chapters · ${lessons().length} lessons)</span><a href="#thu-vien">See all ${lessons().length} lesson cards ›</a></div>
    <ul class="h-chapters">${NOIDUNG.chapters.map(c => {
      const list = lessons().filter(l => l.ch.name.startsWith(`Chapter ${c.roman}.`));
      return `<li><a href="#hoc-${list[0].id}"><span class="h-pic"><img src="img/chuong-${c.n}.${[3, 4, 9, 10].includes(c.n) ? 'jpg' : 'svg'}" alt="" loading="lazy"><i class="h-tag">Chapter ${c.roman}</i><i class="h-count">${list.length} lessons</i></span><b>${c.short}</b><span class="h-formula">${M.html(c.formula)}</span></a></li>`;
    }).join('')}</ul></section>`;

  function boxes() {
    const me = Auth.user(), p = progress();
    const list = items => `<ul>${items.map(t => `<li>${Art.icon('check')}${t}</li>`).join('')}</ul>`;
    return `<div class="h-boxes">
      <section class="b-blue"><h2>${Art.icon('cube')}Digital math lab</h2><a href="#hinh-hop"><img src="img/nha.jpg" alt="A house model built from a cuboid and a prism" loading="lazy"></a>${list([`${SIMS.length} simulations, one of its own for every lesson`, 'Drag, rotate, unfold, roll, spin, step through', 'Slow simulations for careful observation'])}</section>
      <section class="b-orange"><h2>${Art.icon('chip')}Featured STEM projects</h2><a href="#stem"><img src="img/cau-2.jpg" alt="Triangular-truss suspension bridge built by Group 2" loading="lazy"></a><h3>Triangular truss bridge · Eco House 3D</h3><p>Photos of class 7A1 products and a 7-step STEM process.</p></section>
      <section class="b-cyan"><h2>${Art.icon('chart')}Learning statistics</h2>${me ? `<div class="h-numbers">${stat(Auth.isTeacher() ? [['Students on this device', Object.keys(Auth.users()).length]] : [['Progress', p.pct + '%'], ['Quiz TB', p.quiz], ['XP', p.xp]])}</div><a class="h-btn solid" href="#tk">View details</a>` : '<p>Figures come from the work you do on this device.</p><button type="button" class="h-btn solid" data-login="hs">Sign in to see progress</button>'}</section>
      <section class="b-green"><h2>${Art.icon('folder')}Offline materials</h2>${list(['The zip copy works without internet', `${lessons().length} lessons and ${exercises()} exercises with solutions`, `${SIMS.length} simulations and ${Games.list.length} games`, 'Only the AI tutor needs internet and a connection'])}</section></div>`;
  }

  const footer = () => `<footer class="h-foot"><p><span class="h-icon a">${Art.icon('book')}</span><b>MATHVERSE 7 • 3D simulation platform, Grade 7 Maths</b></p><p>Grade 7 Maths textbook (Connecting Knowledge) • All 10 chapters • AI assistant of ${TEACHER}</p></footer>`;

  /* Khi không có AI (mở từ tệp, máy chủ riêng): tìm bài học có từ trùng với câu hỏi. */
  function related(q) {
    const stop = new Set('the a an is are what how to me my of in on and or for with please explain give can do you i it this that about'.split(' '));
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
    if (!s) { M.set(box, 'This page is not connected to an AI tutor yet. Try asking with the name of a concept, e.g. “vertical angles”, or open Lessons.'); return; }
    M.set(box, `This page is not connected to an AI tutor yet. Here is a look-up from ${s.title}:\n• ${s.know.slice(0, 3).join('\n• ')}\n\nTry answering this yourself: ${s.check[0][0]}\n`);
    box.append(Object.assign(document.createElement('a'), { href: '#hoc-' + s.id, textContent: 'Open the lesson' }));
  }

  /* Gửi câu hỏi sang trang Trợ lí AI. */
  async function ask(q) {
    q = q.trim(); if (!q) return;
    const out = $('h-found');
    out.textContent = 'Connecting to the tutor…';
    if (!await AI.ready) {
      const list = related(q);
      out.innerHTML = `<p>This page is not connected to an AI tutor yet. ${list.length ? 'Related lessons:' : 'Please look in Lessons.'}</p>${list.map(s => `<a href="#hoc-${s.id}">${esc(s.title)}</a>`).join('')}`;
      return;
    }
    out.textContent = '';
    addEventListener('hashchange', () => { AI.book = null; $('aiq').value = q; $('aiform').requestSubmit(); }, { once: true });
    location.hash = 'ai';
  }

  function open() {
    const box = $('homepage');
    box.innerHTML = `<div class="h-wrap"><div class="h-main">
      <section class="h-hero"><div class="h-intro"><p class="h-kicker">${Art.icon('spark')}A smart learning space for Grade 7 Maths</p><h1>MATHVERSE <span>7</span></h1><p class="h-slogan"><b>3D</b><span>simulation platform</span><span>Grade 7 Maths</span></p>
        <ul class="h-chips"><li class="c1">National textbook</li><li class="c2">AI Socratic</li><li class="c3">STEM 3D</li><li class="c4">Digital resources</li><li class="c5">Vietnamese – English</li></ul>
        <p>Visual, interactive, personalised learning for Grade 7 Maths (${lessons().length} lessons with worked solutions, each with its own simulation).</p>
        <div class="h-cta"><a class="h-btn warm" href="#thu-vien">${Art.icon('book')}Library of ${lessons().length} lessons ${Art.icon('arrow')}</a><a class="h-btn" href="#hoc-c3-b8">${Art.icon('play')}Start Lesson 8</a><a class="h-btn ghost" href="#hinh-hop">${Art.icon('cube')}3D Lab</a></div></div>
        <a class="h-preview" href="#hinh-hop"><span><img src="img/cau-1.jpg" alt="Triangular-truss suspension bridge model by Group 1, class 7A1"><i>Real model, class 7A1</i></span><b>Explore the 3D Lab <em>›</em></b></a></section>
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
    const links = [['home', 'home', 'Home'], ['thu-vien', 'book', 'Lesson library'], ['bt-c3-b8', 'pen', `Exercises (${exercises()})`], ['hinh-hop', 'cube', '3D Lab'], ['ve-hinh', 'pen', 'How to draw figures'], ['geogebra', 'pen', 'GeoGebra: dynamic drawing'], ['stem', 'chip', 'Real-world STEM projects'], ['game', 'game', `Math games (${Games.list.length})`], ['de-kt', 'test', 'Practice – Tests'], ['tu-lieu', 'folder', 'Study resources'], ['ai', 'bot', 'AI tutor (Socratic)'], ['tk', 'chart', 'Achievements and progress']];
    d.innerHTML = `<div class="d-head"><p><b>Grade 7 Maths contents</b><small>${NOIDUNG.chapters.length} chapters • ${lessons().length} lessons</small></p><button type="button" class="d-close" aria-label="Close menu">×</button></div>
      <nav aria-label="Sections">${links.filter(([h]) => h !== 'tk' || Auth.user()).map(([h, ic, n]) => `<a href="#${h}">${Art.icon(ic)}${n}</a>`).join('')}</nav><h2>Textbook: Connecting Knowledge</h2>
      ${BOOK.map((c, i) => `${c.tap !== BOOK[i - 1]?.tap ? `<h2>Volume ${c.tap}</h2>` : ''}<details><summary>${esc(c.name)}<i>${c.sections.length}</i></summary>${c.sections.map(s => `<a href="#${s.goals ? 'hoc' : 'bt'}-${s.id}">${esc(s.title)}</a>`).join('')}</details>`).join('')}`;
    d.querySelector('.d-close').onclick = () => d.close();
    d.onclick = e => { if (e.target === d || e.target.closest('a')) d.close(); };
    d.showModal();
  }

  addEventListener('DOMContentLoaded', () => { $('menu').onclick = drawer; });
  return { open, footer, progress, answer, TEACHER };
})();
