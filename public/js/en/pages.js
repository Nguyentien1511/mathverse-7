/* Tệp sinh tự động bởi i18n/build.mjs từ js/pages.js – đừng sửa trực tiếp. */
/* Bốn trang: Thư viện bài học, Dự án STEM, Kho học liệu song ngữ, Luyện tập – Đánh giá. */
const Pages = (() => {
  const $ = id => document.getElementById(id);
  const esc = Auth.esc, rich = s => M.html(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem('hh7.' + Auth.key(k))) || d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem('hh7.' + Auth.key(k), JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };
  const root = () => $('extra');
  const chapterOf = c => BOOK.find(x => x.name.startsWith(`Chapter ${c.roman}.`));
  const lessons = () => NOIDUNG.chapters.flatMap(c => chapterOf(c).sections.filter(s => s.goals).map(s => ({ ...s, c, no: Art.lessonNo(s.id) })));
  /* Câu tiếng Anh: chỉ dựng phần giữa hai dấu $, để chữ "a" không bị hiểu là biến số. */
  const english = s => s.split(/(\$[^$]+\$)/).map((part, i) => i % 2 ? rich(part) : esc(part)).join('');
  const speak = (text, lang) => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(text), { lang, rate: 0.9 })); };
  const sayButton = (text, lang, label, cls = '') => window.speechSynthesis ? `<button type="button" class="say ${cls}" data-say="${esc(text)}" data-lang="${lang}" aria-label="Listen: ${esc(text)}">${Art.icon('sound')}${label}</button>` : '';
  const page = (html) => { const el = root(); el.innerHTML = `<div class="p-wrap">${html}</div>${Home.footer()}`; el.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, b.dataset.lang)); return el; };

  /* ================= Thư viện bài học ================= */
  const filter = { hk: 0, ch: 0, q: '' };
  function library() {
    const all = lessons(), done = load('done', {});
    const hk = [1, 2].map(k => all.filter(l => l.c.hk === k).length);
    const el = page(`<header class="p-head"><div><h1>${Art.icon('book')}Knowledge library – ${all.length} Geometry 7 lessons</h1><p>Follows the Grade 7 math textbook (Connecting Knowledge): chapters III and IV in term 1, chapters IX and X in term 2.</p></div>
        <div class="p-filter"><div role="group" aria-label="Term">${[[0, `All (${all.length})`], [1, `Term 1 (${hk[0]})`], [2, `Term 2 (${hk[1]})`]].map(([v, n]) => `<button type="button" data-hk="${v}" aria-pressed="${filter.hk === v}">${n}</button>`).join('')}</div>
        <input type="search" id="lib-q" aria-label="Search lessons" placeholder="Search lessons…" value="${esc(filter.q)}"></div></header>
      <div class="p-chips" role="group" aria-label="Chapter">${[[0, '4 chapters'], ...NOIDUNG.chapters.map(c => [c.n, `Ch.${c.roman}: ${c.short}`])].map(([v, n]) => `<button type="button" data-ch="${v}" aria-pressed="${filter.ch === v}">${n}</button>`).join('')}</div>
      <div class="p-guide"><img src="img/robot.jpg" alt=""><p><b>MATHVERSE 7 study helper</b><span>Every lesson has a cover picture, goals, key knowledge, 3D models, exercises with solutions and a guiding AI tutor.</span></p>${sayButton('Every lesson has goals, key knowledge, three-dimensional models, exercises with solutions and a guiding artificial intelligence tutor.', 'en-GB', 'Nghe')}</div>
      <ul class="p-cards"></ul><p class="p-none" hidden>No matching lesson. Try another word.</p>`);
    const draw = () => {
      const q = filter.q.trim().toLowerCase();
      const list = all.filter(l => (!filter.hk || l.c.hk === filter.hk) && (!filter.ch || l.c.n === filter.ch) && (!q || (l.title + ' ' + l.goals.join(' ')).toLowerCase().includes(q)));
      el.querySelector('.p-none').hidden = !!list.length;
      el.querySelector('.p-cards').innerHTML = list.map(l => {
        const k = l.ex.filter(e => done[e.n]).length;
        return `<li><a class="p-pic" href="#hoc-${l.id}" tabindex="-1" aria-hidden="true"><img src="${Art.cover(l.no)}" alt="" loading="lazy"><i class="h-tag">Lesson ${l.no} • HK ${l.c.hk}</i></a><div class="p-body"><small>Chapter ${l.c.roman} • ${l.c.short}</small><h2><a href="#hoc-${l.id}">${esc(l.title.replace(/^Lesson \d+\. /, ''))}</a></h2><p>${rich(l.goals[0])}</p>
          <div class="p-links"><a href="#hoc-${l.id}">Study now ${Art.icon('arrow')}</a>${l.sims?.length ? `<a class="chip" href="#${l.sims[0][0]}">Simulate</a>` : ''}</div><a class="p-ex" href="#bt-${l.id}">${Art.icon('pen')}Exercises done: ${k}/${l.ex.length}</a></div></li>`;
      }).join('');
    };
    el.querySelectorAll('[data-hk], [data-ch]').forEach(b => b.onclick = () => {
      const key = b.dataset.hk !== undefined ? 'hk' : 'ch';
      filter[key] = +b.dataset[key];
      el.querySelectorAll(`[data-${key}]`).forEach(x => x.setAttribute('aria-pressed', +x.dataset[key] === filter[key]));
      draw();
    });
    el.querySelector('#lib-q').oninput = e => { filter.q = e.target.value; draw(); };
    draw();
  }

  /* ================= Dự án STEM ================= */
  let openProject = null;
  function stem() {
    const data = load('stem', {});
    const of = p => data[p.id] || (data[p.id] = { done: {}, note: '', load: {} });
    const pct = p => Math.round(Object.keys(of(p).done).length / p.steps.length * 100);
    const PHOTOS = [['cau-1.jpg', 'Group 1: triangular truss suspension bridge'], ['cau-2.jpg', 'Group 2: finished product'], ['quy-trinh-1.jpg', 'Building process, part 1'], ['quy-trinh-2.jpg', 'Building process, part 2'], ['nha.jpg', 'Eco House 3D reference model']];
    const detail = p => {
      const d = of(p);
      return `<section class="s-detail" aria-label="${esc(p.title)}"><h2>${esc(p.title)}: 7 STEM steps</h2><ol>${p.steps.map((s, i) => `<li><label><input type="checkbox" data-step="${i}" ${d.done[i] ? 'checked' : ''}> <b>Step ${i + 1}. ${rich(s.t)}</b></label><p>${rich(s.d)}</p></li>`).join('')}</ol>
        ${p.load ? `<h3>Load test table (your group measures and records)</h3><div class="s-scroll"><table><thead><tr><th scope="col">Load</th><th scope="col">Sag of triangular truss (mm)</th><th scope="col">Sag of rectangular frame (mm)</th></tr></thead><tbody>${[500, 1000, 1500, 2000].map(g => `<tr><th scope="row">${g} g</th>${['tg', 'cn'].map(k => `<td><input inputmode="decimal" data-load="${g}-${k}" value="${esc(d.load[`${g}-${k}`] || '')}" aria-label="Sag of ${k === 'tg' ? 'triangular truss' : 'rectangular frame'} under a load of ${g} g"></td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
        <label class="s-note">Group STEM notes<textarea rows="4" data-note placeholder="Materials, dimensions, difficulties, fixes…">${esc(d.note)}</textarea></label>
        <div class="p-links"><a class="h-btn solid" href="#${p.sim}">${Art.icon('cube')}Open 3D model</a></div></section>`;
    };
    const el = page(`<section class="p-card"><header class="s-top"><div><h1>${Art.icon('chip')}Smart City STEM projects</h1><p>Linked to photos of class 7A1 products • 7 STEM steps and a load test table • Supervisor: Nguyễn Văn Tiền</p></div><span class="h-pill soft">7 STEM steps</span></header>
      <ul class="s-projects">${NOIDUNG.stem.map(p => `<li><span class="p-pic"><img src="img/${p.img}" alt="" loading="lazy"><i class="h-tag">${p.badge}</i></span><div class="p-body"><h2>${esc(p.title)}</h2><p>${rich(p.sub)}</p>
        <p class="s-step"><span>Done <b data-count="${p.id}">${Object.keys(of(p).done).length}</b>/${p.steps.length} steps</span><b data-pct="${p.id}">${pct(p)}%</b></p><i class="h-bar"><em data-bar="${p.id}" style="width:${pct(p)}%"></em></i>
        <button type="button" data-open="${p.id}" aria-expanded="${openProject === p.id}">Open the 7 steps${p.load ? ' and load test table' : ''} ›</button></div></li>`).join('')}</ul>
      <div id="s-open"></div>
      <h2 class="s-title">Product and process photos (press to enlarge)</h2><ul class="s-gallery">${PHOTOS.map(([f, t]) => `<li><button type="button" data-photo="${f}" data-title="${t}"><img src="img/${f}" alt="" loading="lazy"><span>${t}</span></button></li>`).join('')}</ul></section>
      <dialog id="s-zoom"><button type="button" aria-label="Close">×</button><img alt=""><p></p></dialog>`);
    const show = () => {
      const p = NOIDUNG.stem.find(x => x.id === openProject), box = el.querySelector('#s-open');
      box.innerHTML = p ? detail(p) : '';
      el.querySelectorAll('[data-open]').forEach(b => b.setAttribute('aria-expanded', b.dataset.open === openProject));
      if (!p) return;
      const d = of(p);
      box.querySelectorAll('[data-step]').forEach(c => c.onchange = () => {
        if (c.checked) d.done[c.dataset.step] = 1; else delete d.done[c.dataset.step];
        save('stem', data);
        el.querySelector(`[data-count="${p.id}"]`).textContent = Object.keys(d.done).length;
        el.querySelector(`[data-pct="${p.id}"]`).textContent = pct(p) + '%';
        el.querySelector(`[data-bar="${p.id}"]`).style.width = pct(p) + '%';
      });
      box.querySelectorAll('[data-load]').forEach(i => i.oninput = () => { d.load[i.dataset.load] = i.value.slice(0, 12); save('stem', data); });
      box.querySelector('[data-note]').oninput = e => { d.note = e.target.value.slice(0, 2000); save('stem', data); };
    };
    el.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { openProject = openProject === b.dataset.open ? null : b.dataset.open; show(); if (openProject) el.querySelector('#s-open').scrollIntoView({ block: 'start' }); });
    const zoom = el.querySelector('#s-zoom');
    el.querySelectorAll('[data-photo]').forEach(b => b.onclick = () => { const img = zoom.querySelector('img'); img.src = 'img/' + b.dataset.photo; img.alt = zoom.querySelector('p').textContent = b.dataset.title; zoom.showModal(); });
    zoom.onclick = e => { if (e.target === zoom || e.target.tagName === 'BUTTON') zoom.close(); };
    show();
  }

  /* ================= Kho học liệu Việt – Anh ================= */
  let chapter = 3, card = 0, quizCard = false;
  function docs() {
    const c = NOIDUNG.chapters.find(x => x.n === chapter), list = lessons().filter(l => l.c.n === chapter), known = load('learned', {});
    card = (card + c.terms.length) % c.terms.length;
    const t = c.terms[card];
    const el = page(`<div class="p-chips" role="group" aria-label="Chapter">${NOIDUNG.chapters.map(x => `<button type="button" data-c="${x.n}" aria-pressed="${x.n === chapter}">Ch.${x.roman}: ${x.short}</button>`).join('')}</div>
      <header class="p-card d-top"><div><p class="h-pill soft">Term ${c.hk} • Grade 7 math</p><h1>${c.title}</h1><p>${rich(c.summary)}</p></div><a class="h-btn solid" href="#${c.lab}">${Art.icon('spark')}Practise in the 3D Lab</a></header>
      <div class="d-cols"><section class="p-card"><h2>${Art.icon('book')}Lessons and key formulas</h2>${list.map(l => `<article class="d-lesson"><div><small>Lesson ${l.no}</small><h3><a href="#hoc-${l.id}">${esc(l.title.replace(/^Lesson \d+\. /, ''))}</a></h3><p>${rich(l.know[0])}</p></div><label><input type="checkbox" data-learned="${l.id}" ${known[l.id] ? 'checked' : ''}> Learned</label></article>`).join('')}</section>
        <section class="p-card d-flash" aria-label="Bilingual dictionary"><div class="d-flash-top"><span class="h-pill soft">Vietnamese – English dictionary</span><button type="button" class="quick" aria-pressed="${quizCard}">Quick quiz</button></div><h2>Terms of Chapter ${c.roman}</h2>
          <div class="d-card"><i>${card + 1}/${c.terms.length}</i><b>${esc(t.vi)}</b>${quizCard ? '<button type="button" class="reveal">Show English</button>' : ''}<div class="d-en" ${quizCard ? 'hidden' : ''}><strong lang="en">${esc(t.en)}</strong><small lang="en">${esc(t.ipa)}</small></div><p>${rich(t.defVi)}</p>${t.defEn ? `<p lang="en" class="d-def" ${quizCard ? 'hidden' : ''}>${english(t.defEn)}</p>` : ''}</div>
          <div class="d-nav"><button type="button" data-go="-1" aria-label="Previous term">‹</button>${sayButton(t.en, 'en-GB', 'Listen (EN-US)', 'main')}<button type="button" data-go="1" aria-label="Next term">›</button></div></section></div>
      <section class="p-card"><h2>Bilingual math terms – Chapter ${c.roman}</h2><ul class="d-terms">${c.terms.map(x => `<li><div><b>${esc(x.vi)}</b><strong lang="en">${esc(x.en)}</strong><p>${rich(x.defVi)}</p></div>${sayButton(x.en, 'en-GB', '')}</li>`).join('')}</ul></section>`);
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { chapter = +b.dataset.c; card = 0; docs(); });
    el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { card += +b.dataset.go; docs(); el.querySelector(`[data-go="${b.dataset.go}"]`).focus({ preventScroll: true }); });
    el.querySelector('.quick').onclick = () => { quizCard = !quizCard; docs(); };
    el.querySelector('.reveal')?.addEventListener('click', e => { e.target.hidden = true; el.querySelectorAll('.d-en, .d-def').forEach(x => x.hidden = false); });
    el.querySelectorAll('[data-learned]').forEach(x => x.onchange = () => { if (x.checked) known[x.dataset.learned] = 1; else delete known[x.dataset.learned]; save('learned', known); });
  }

  /* ================= Luyện tập – Đánh giá ================= */
  const EXAMS = [['ch3', 'Chapter III', [3]], ['ch4', 'Chapter IV', [4]], ['ch9', 'Chapter IX', [9]], ['ch10', 'Chapter X', [10]], ['gk1', 'Mid-term 1', [3, 4]], ['cn', 'End of year', [3, 4, 9, 10]]];
  const COUNT = 10, MINUTES = 15;
  /* Xếp câu hỏi trong ngân hàng vào chương theo từ khoá. */
  const chapterOfQuestion = q => /cuboid|rectangular box|cube|prism|tank/i.test(q) ? 10
    : /opposite side|opposite angle|oblique|shortest|median|centroid|orthocentre|altitude|equidistant from the three|three (angle )?bisectors|three medians|three altitudes|three perpendicular|longest side|largest angle|third side|three sides of a triangle|set of three lengths|perpendicular bisectors lie|AB < AD|right[- ]angle(d)? at B|opposite the (larger|smaller)/i.test(q) ? 9
    : /vertical angle|adjacent supplementary|angle bisector|(?<!perpendicular )bisector of|bisectors of two|alternate|co-interior|a \/\/ b|parallel|Euclid|theorem|hypothesis|both perpendicular/i.test(q) ? 3 : 4;
  function compose(chs) {
    const pool = [[], [], [], []], seen = new Set();
    const add = item => { if (seen.has(item[1]) || !chs.includes(chapterOfQuestion(item[1]))) return; seen.add(item[1]); pool[item[0]].push(item); };
    Quiz.BANK.forEach(add);
    for (const level of [2, 3]) for (const gen of Quiz.GEN[level]) add(gen());
    pool.forEach((list, i) => { pool[i] = Games.u.shuffle(list); });
    const out = [...pool[1].splice(0, 4), ...pool[2].splice(0, 4), ...pool[3].splice(0, 2)];
    for (const level of [2, 1, 3]) while (out.length < COUNT && pool[level].length) out.push(pool[level].pop());
    return out.sort((a, b) => a[0] - b[0]).map(Quiz.make);
  }
  let exam = null, ticking = 0;
  const left = () => Math.max(0, Math.round((exam.end - Date.now()) / 1000));
  const clockText = () => `${Math.floor(left() / 60)}:${String(left() % 60).padStart(2, '0')}`;
  function grade() {
    clearInterval(ticking);
    exam.result = exam.items.filter((x, i) => exam.picked[i] === x.ans).length;
    const score = Math.round(exam.result / exam.items.length * 100);
    const history = load('tests', []);
    history.push({ id: exam.id, score, at: Date.now() });
    save('tests', history.slice(-50));
    Auth.log('t', exam.id, score);
    if (!root().hidden && root().querySelector('.e-test')) { exams(); root().scrollTop = 0; scrollTo(0, 0); }
  }
  function start(id) {
    const [, name, chs] = EXAMS.find(e => e[0] === id);
    exam = { id, name, items: compose(chs), picked: [], end: Date.now() + MINUTES * 60000, result: null, ask: false };
    clearInterval(ticking);
    ticking = setInterval(() => { const c = root().querySelector('.e-clock b'); if (c) c.textContent = clockText(); if (!left()) grade(); }, 1000);
    exams(); root().scrollTop = 0; scrollTo(0, 0);
  }
  function questions() {
    const over = exam.result !== null;
    return exam.items.map((x, i) => `<fieldset class="e-q"><legend><b>Question ${i + 1}:</b> ${rich(x.q)}</legend><div class="e-opts">${x.opts.map((o, k) => {
      const mark = over ? (k === x.ans ? 'ok' : exam.picked[i] === k ? 'no' : '') : '';
      return `<label class="${mark}"><input type="radio" name="q${i}" value="${k}" data-i="${i}" ${exam.picked[i] === k ? 'checked' : ''} ${over ? 'disabled' : ''}><b>${'ABCD'[k]}.</b> <span>${rich(o)}</span></label>`;
    }).join('')}</div>${over ? `<p class="e-why ${exam.picked[i] === x.ans ? 'good' : 'bad'}">${exam.picked[i] === x.ans ? 'Correct.' : exam.picked[i] === undefined ? 'You did not choose.' : 'Not correct.'} Answer: ${'ABCD'[x.ans]}. ${rich(x.why)}</p>` : ''}</fieldset>`).join('');
  }
  function exams() {
    const history = load('tests', []), bestOf = id => Math.max(-1, ...history.filter(h => h.id === id).map(h => h.score));
    const el = page(`<header class="p-card e-head"><p>Grade 7 math – Practice and assessment</p><h1>${Art.icon('test')}Geometry 7 tests</h1><div class="p-chips">${EXAMS.map(([id, name]) => `<button type="button" data-exam="${id}" aria-pressed="${exam?.id === id}">${name}${bestOf(id) >= 0 ? ` · ${(bestOf(id) / 10).toLocaleString('en-GB')} pts` : ''}</button>`).join('')}</div></header>
      ${exam ? `<section class="p-card e-test"><div class="e-top"><div><h2>Test: ${exam.name} – Grade 7 math</h2><p>${MINUTES} minutes • ${exam.items.length} questions, choose one answer for each.</p></div>
          ${exam.result === null ? `<p class="e-clock">Time left <b>${clockText()}</b></p>` : `<p class="e-score"><b>${(Math.round(exam.result / exam.items.length * 100) / 10).toLocaleString('en-GB')}</b>/10<small>Correct ${exam.result}/${exam.items.length} questions</small></p>`}</div>
          ${questions()}
          <div class="p-links">${exam.result === null ? '<button type="button" class="h-btn solid" id="e-send">Submit</button><button type="button" id="e-cancel">Cancel this test</button>' : `<button type="button" class="h-btn solid" data-exam="${exam.id}">New test on the same topic</button>`}<p id="e-msg" role="status"></p></div></section>`
        : `<section class="p-card e-intro"><h2>Choose a test above to start</h2><p>Each test has ${COUNT} questions, ${MINUTES} minutes, from recall to application; calculation questions change numbers every time. Submit to get your score and explanations.</p></section>`}
      <section class="p-card"><h2>${Art.icon('pen')}Practice by lesson – textbook exercises with solutions</h2><div class="e-lessons">${NOIDUNG.chapters.map(c => `<div><h3>Chapter ${c.roman}</h3>${chapterOf(c).sections.map(s => `<a href="#bt-${s.id}">${esc(s.title.replace(/\. .*$/, ''))}<small>${s.ex.length} exercises</small></a>`).join('')}</div>`).join('')}</div></section>`);
    el.querySelectorAll('[data-exam]').forEach(b => b.onclick = () => {
      /* Đang làm dở thì phải bấm lần nữa mới bỏ đề. */
      if (exam && exam.result === null && !b.dataset.again) { b.dataset.again = 1; el.querySelector('#e-msg').textContent = 'Press again to drop the current test and open another.'; return; }
      start(b.dataset.exam);
    });
    el.querySelectorAll('.e-q input').forEach(r => r.onchange = () => { exam.picked[+r.dataset.i] = +r.value; exam.ask = false; });
    el.querySelector('#e-send')?.addEventListener('click', () => {
      const blank = exam.items.length - exam.items.filter((x, i) => exam.picked[i] !== undefined).length;
      if (blank && !exam.ask) { exam.ask = true; el.querySelector('#e-msg').textContent = `There are ${blank} unanswered questions. Press Submit again to submit anyway.`; return; }
      grade();
    });
    el.querySelector('#e-cancel')?.addEventListener('click', e => {
      if (!e.target.dataset.again) { e.target.dataset.again = 1; el.querySelector('#e-msg').textContent = 'Press again to cancel; this attempt will not be counted.'; return; }
      clearInterval(ticking); exam = null; exams();
    });
  }

  const VIEWS = { lib: library, stem, docs, exam: exams };
  // đổi người dùng thì bỏ đề đang làm của người trước
  addEventListener('hh7:user', () => { clearInterval(ticking); exam = null; openProject = null; });
  return { open: v => { window.speechSynthesis?.cancel(); VIEWS[v](); root().scrollTop = 0; }, chapterOfQuestion, compose, EXAMS };
})();
