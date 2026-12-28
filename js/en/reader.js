/* Tệp sinh tự động bởi i18n/build.mjs từ js/reader.js – đừng sửa trực tiếp. */
/* Sách bài học và bài tập (Toán 7, Kết nối tri thức). Dữ liệu nằm trong js/sgk/*.js. */
const BOOK = [];
/** Một bài tập: số bài, trang SGK, đề tóm tắt, lời giải (từng ý), hình, gợi ý. */
const E = (n, p, q, a, f, h) => ({ n, p, q, a: [].concat(a), f, h });

/* Hình vẽ: mỗi lệnh cách nhau bằng ";".
   A 10,20 [hướng nhãn]  điểm (tên bắt đầu bằng _ thì ẩn)     s A B C  nét liền     d A B  nét đứt
   a A O B 60°  cung góc (aa: cung kép)    r A O B  góc vuông    t A B n  vạch đánh dấu n
   p A  chấm    txt 10,20 chữ    grid x,y cột hàng ô  lưới ô vuông
   circ x,y r  đường tròn    cube i,j,k ...  chồng khối lập phương vẽ phối cảnh */
function figure(src) {
  const P = {}, names = [], cmds = [];
  for (const c of src.split(';').map(s => s.trim()).filter(Boolean)) {
    const m = c.match(/^(\S+) (-?[\d.]+),(-?[\d.]+)(?: ([nsew]{1,2}))?$/);
    if (m && !['txt', 'grid', 'circ', 'cube'].includes(m[1])) { P[m[1]] = [+m[2], +m[3], m[4]]; names.push(m[1]); }
    else cmds.push(c.split(/\s+/));
  }
  const xs = [], ys = [], out = [], taken = [], see = (x, y) => { xs.push(x); ys.push(y); };
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const text = (x, y, s, cls) => { taken.push([x, y]); see(x - s.length * 3, y - 7); see(x + s.length * 3, y + 7); out.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="${cls}">${typeset(s, cls)}</text>`); };
  /* Chữ trên hình: biến (chữ cái đứng riêng) in nghiêng; từ, số, đơn vị và nhãn a), b) in đứng.
     Dấu phẩy trên và dấu độ đặt cao như trong công thức. */
  const raised = (ch, cls) => `<tspan class="${cls}" dy="-4.2" font-size="9">${ch}</tspan><tspan dy="4.2">\u200b</tspan>`;
  const typeset = (s, cls) => {
    let h = esc(s);
    if (cls === 'm' && !/^[a-d]\)$/.test(s)) h = h.replace(/(?<![\p{L}&])[A-Za-z](?![\p{L};])/gu, (c, i, all) => 'mgl'.includes(c) && /\d ?$/.test(all.slice(0, i)) ? c : `<tspan class="v">${c}</tspan>`).replace(/\+/g, '\u2009+\u2009');
    return h.replace(/['′’]/g, () => raised('′', 'pr')).replace(/°/g, () => raised('∘', 'pr'));
  };
  const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l, l]; };
  names.forEach(n => see(P[n][0], P[n][1]));
  for (const [k, ...a] of cmds) {
    if (k === 's' || k === 'd') out.push(`<polyline points="${a.map(n => P[n][0] + ',' + P[n][1]).join(' ')}" class="${k}"/>`);
    else if (k === 'a' || k === 'aa') {
      const [A, O, B] = a.slice(0, 3).map(n => P[n]), u = unit(O, A), v = unit(O, B), label = a.slice(3).join(' ');
      const arc = r => `<path d="M${O[0] + u[0] * r} ${O[1] + u[1] * r}A${r} ${r} 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${O[0] + v[0] * r} ${O[1] + v[1] * r}" class="arc"/>`;
      out.push(arc(13)); if (k === 'aa') out.push(arc(16));
      if (label) { let bx = u[0] + v[0], by = u[1] + v[1]; const l = Math.hypot(bx, by) || 1; const ang = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))); const r = Math.max(24, Math.min(40, 11 / Math.sin(ang / 2 || 1))); text(O[0] + bx / l * r, O[1] + by / l * r, label, 'm'); }
    } else if (k === 'r') {
      const [A, O, B] = a.map(n => P[n]), u = unit(O, A), v = unit(O, B), s = 8;
      out.push(`<polyline points="${O[0] + u[0] * s},${O[1] + u[1] * s} ${O[0] + (u[0] + v[0]) * s},${O[1] + (u[1] + v[1]) * s} ${O[0] + v[0] * s},${O[1] + v[1] * s}" class="arc"/>`);
    } else if (k === 't') {
      const A = P[a[0]], B = P[a[1]], n = +a[2], u = unit(A, B);
      for (let i = 0; i < n; i++) { const d = u[2] / 2 + (i - (n - 1) / 2) * 3.5, x = A[0] + u[0] * d, y = A[1] + u[1] * d; out.push(`<path d="M${x - u[1] * 4.5 - u[0] * 1.2} ${y + u[0] * 4.5 - u[1] * 1.2}L${x + u[1] * 4.5 + u[0] * 1.2} ${y - u[0] * 4.5 + u[1] * 1.2}" class="arc"/>`); }
    } else if (k === 'p') a.forEach(n => out.push(`<circle cx="${P[n][0]}" cy="${P[n][1]}" r="2.6"/>`));
    else if (k === 'txt') { const [x, y] = a[0].split(',').map(Number); const s = a.slice(1).join(' '); text(x, y, s, /^[A-Z][′']?$/.test(s) ? 'pt' : 'm'); } // một chữ in hoa là tên điểm
    else if (k === 'circ') { const [x, y] = a[0].split(',').map(Number), r = +a[1]; see(x - r, y - r); see(x + r, y + r); out.push(`<circle cx="${x}" cy="${y}" r="${r}" class="arc"/>`); }
    else if (k === 'cube') { const z = 30, iso = (x, y, h) => { const q = [(x - y) * .866 * z, (x + y) * .5 * z - h * z]; see(...q); return q.map(v => v.toFixed(1)).join(','); };
      for (const [x, y, h] of a.map(t => t.split(',').map(Number)).sort((u, v) => u[0] + u[1] + u[2] - v[0] - v[1] - v[2])) for (const [cls, pts] of [['top', [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], ['left', [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]]], ['right', [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]]]) out.push(`<polygon points="${pts.map(([i, j, l]) => iso(x + i, y + j, h + l)).join(' ')}" class="${cls}"/>`); }
    else if (k === 'grid') { const [x, y] = a[0].split(',').map(Number), [c, r, z] = a.slice(1).map(Number); see(x, y); see(x + c * z, y + r * z); let d = ''; for (let i = 0; i <= c; i++) d += `M${x + i * z} ${y}v${r * z}`; for (let j = 0; j <= r; j++) d += `M${x} ${y + j * z}h${c * z}`; out.unshift(`<path d="${d}" class="grid"/>`); }
  }
  const real = names.filter(n => n[0] !== '_'), cx = names.reduce((s, n) => s + P[n][0], 0) / (names.length || 1), cy = names.reduce((s, n) => s + P[n][1], 0) / (names.length || 1);
  const dirs = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [.7, -.7], nw: [-.7, -.7], se: [.7, .7], sw: [-.7, .7] };
  /* Đặt tên điểm: giữ hướng đã chọn, chỉ xoay sang chỗ thoáng khi nhãn đè lên nét hoặc nhãn khác. */
  const segs = cmds.filter(c => c[0] === 's' || c[0] === 'd').flatMap(([, ...a]) => a.slice(1).map((n, i) => [P[a[i]], P[n]]));
  const gap = (x, y, [a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
  const clear = (x, y) => Math.min(99, ...segs.map(s => gap(x, y, s)), ...taken.map(q => Math.hypot(x - q[0], y - q[1]) - 4));
  for (const n of real) {
    const [x, y, d] = P[n], v = d ? dirs[d] : unit([cx, cy], [x, y]), base = Math.atan2(v[1], v[0]);
    let best = [x + v[0] * 10, y + v[1] * 10];
    if (clear(...best) < 6.5) {
      let top = -99;
      for (const r of [10, 11.5, 13]) for (let k = -7; k <= 8; k++) {
        const a = base + k * Math.PI / 8, q = [x + Math.cos(a) * r, y + Math.sin(a) * r], score = Math.min(clear(...q), 8) - Math.abs(k) * 0.25 - (r - 10) * 0.3;
        if (score > top) { top = score; best = q; }
      }
    }
    text(...best, n, 'pt');
  }
  const x0 = Math.min(...xs) - 6, y0 = Math.min(...ys) - 6, w = Math.max(...xs) + 6 - x0, h = Math.max(...ys) + 6 - y0;
  return `<svg class="fig" viewBox="${x0} ${y0} ${w} ${h}" width="${Math.round(w * 1.55)}" role="img" aria-label="Figure">${out.join('')}</svg>`;
}

{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  /* Kí hiệu toán dựng bằng KaTeX (js/math.js). */
  const rich = s => M.html(s);
  const load = k => { try { return JSON.parse(localStorage.getItem('hh7.' + k)) || {}; } catch { return {}; } };
  let done = load(Auth.key('done')), view = 'sim', cur = null, openAll = false;
  const all = () => BOOK.flatMap(c => c.sections.map(s => ({ ...s, ch: c })));
  const find = id => all().find(s => s.id === id);
  const nums = s => s.ex.map(e => e.n);
  const range = s => s.ex.length > 1 ? `exercises ${s.ex[0].n} to ${s.ex.at(-1).n}` : `exercises ${s.ex[0].n}`;
  const list = (items, tag = 'ul') => `<${tag}>${items.map(i => `<li>${rich(i)}</li>`).join('')}</${tag}>`;
  const reveal = (sum, body, cls = '') => `<details class="${cls}"><summary>${sum}</summary>${body}</details>`;

  /* Một bài tập hoặc một mục trong bài. key dùng để lưu trạng thái đã làm. */
  const item = (e, title, tag, key) => `<article class="ex"><header><${tag}>${esc(title)}</${tag}><span>Textbook p. ${e.p}</span><label><input type="checkbox" data-done="${esc(key)}" ${tag === 'h2' ? `id="done-${key}"` : ''} ${done[key] ? 'checked' : ''}> I can do it</label></header>
    <p class="q">${rich(e.q)}</p>${e.f ? [].concat(e.f).map(figure).join('') : ''}
    ${e.h ? reveal('Hint', `<p>${rich(e.h)}</p>`) : ''}
    ${reveal('Solution', list(e.a), 'sol')}
    <button type="button" class="ask" data-ask="${esc(e.n)}" data-p="${e.p}">Ask AI about this ${/^\d/.test(e.n) ? 'exercise' : 'item'}</button> <button type="button" class="copy">Copy $ $ code</button></article>`;
  const allsol = () => `<button type="button" id="allsol" aria-pressed="${openAll}">${openAll ? 'Close all solutions' : 'Open all solutions'}</button>`;
  const copyall = '<button type="button" class="copy" data-all>Copy whole lesson ($ $ code)</button>';
  /* Chép nội dung với công thức ở dạng $…$ để dán vào Word rồi chuyển bằng MathType. */
  async function copy(btn) {
    const text = M.copyText(btn.dataset.all === undefined ? btn.closest('.ex') : $('page'));
    btn.parentElement.querySelector('.copybox')?.remove();
    try { await navigator.clipboard.writeText(text); const was = btn.textContent; btn.textContent = 'Copied'; setTimeout(() => btn.textContent = was, 1800); }
    catch { const box = Object.assign(document.createElement('textarea'), { className: 'copybox', rows: 8, value: text, readOnly: true, ariaLabel: 'Code to copy' }); btn.after(box); box.select(); }
  }

  const twice = (s, e) => s.inner.filter(x => x.n === e.n).length > 1;
  const inner = s => `<section id="inner"><h2>Solutions to in-lesson items</h2><p>Activities, Questions, Practice, Application, Tasks and puzzles, in lesson order. Prompts are summarised and figures redrawn; read the full prompt in the textbook, volume ${s.ch.tap}.</p>
    <nav class="jumps" aria-label="Items in this lesson">${s.inner.map((e, i) => `<button type="button" data-go="${i}">${esc(HH7_NAME(e.n))}${twice(s, e) ? ` (tr. ${e.p})` : ''}</button>`).join('')}</nav>
    <div class="btns">${allsol()}${copyall}</div>${s.inner.map(e => item(e, HH7_NAME(e.n), 'h3', `${s.id}:${e.n}${twice(s, e) ? ':' + e.p : ''}`)).join('')}</section>`;

  function lesson(s) {
    return `<div class="banner"><img src="${Art.cover(Art.lessonNo(s.id))}" alt=""></div><p class="where">${esc(s.ch.name)}</p><h1>${esc(s.title)}</h1>
    <section><h2>After this lesson you can</h2>${list(s.goals)}${s.inner ? `<div class="btns"><button type="button" id="jump">Go to in-lesson solutions (${s.inner.length} items)</button></div>` : ''}</section>
    <section class="keep"><h2>Key knowledge</h2>${list(s.know)}${s.fig ? figure(s.fig) : ''}</section>
    <section><h2>Learn step by step</h2><ol class="steps">${s.steps.map(([q, a]) => `<li><p>${rich(q)}</p>${reveal('Check your answer', `<p>${rich(a)}</p>`)}</li>`).join('')}</ol></section>
    <section><h2>Worked example</h2><p><strong>${rich(s.example[0])}</strong></p>${list(s.example.slice(1), 'ol')}</section>
    ${s.inner ? inner(s) : ''}
    <section><h2>Common mistakes</h2>${list(s.mistakes)}</section>
    <section><h2>Self-check</h2>${s.check.map(([q, a]) => reveal(rich(q), `<p>${rich(a)}</p>`)).join('')}</section>
    <div class="btns">${(s.sims || []).map((m, i) => `<button type="button" data-sim="${s.id}:${i}">Open 3D model: ${esc(m[2])}</button>`).join('')}<a class="go" href="#bt-${s.id}">Do ${range(s)}</a></div>`;
  }

  function exercises(s) {
    return `<p class="where">${esc(s.ch.name)}</p><h1>${esc(s.title)}</h1>
    <p>Try it yourself first, then open the solution. Prompts are summarised; read the full prompt in the textbook, volume ${s.ch.tap}.</p>
    <div class="btns">${s.goals ? `<a class="go" href="#hoc-${s.id}">Back to the lesson</a>` : ''}${allsol()}${copyall}</div>
    ${s.ex.map(e => item(e, `Exercise ${e.n}`, 'h2', e.n)).join('')}
    ${next(s)}`;
  }
  const next = s => { const l = all(), n = l[l.findIndex(x => x.id === s.id) + 1]; return n ? `<div class="btns"><a class="go" href="#${n.goals ? 'hoc' : 'bt'}-${n.id}">Next: ${esc(n.title)}</a></div>` : ''; };

  function toc() {
    const mode = view === 'hoc' ? 'hoc' : 'bt';
    $('toc').innerHTML = BOOK.map(c => `<h2>${esc(c.name)}</h2>` + c.sections.filter(s => mode === 'bt' || s.goals).map(s => {
      const k = nums(s).filter(n => done[n]).length;
      return `<a href="#${mode}-${s.id}" ${s.id === cur ? 'aria-current="page"' : ''}>${esc(s.title)}${mode === 'bt' ? `<small>${k}/${s.ex.length} exercises done</small>` : ''}</a>`;
    }).join('')).join('');
    $('pickpage').innerHTML = BOOK.map(c => `<optgroup label="${esc(c.name)}">${c.sections.filter(s => mode === 'bt' || s.goals).map(s => `<option value="${mode}-${s.id}" ${s.id === cur ? 'selected' : ''}>${esc(s.title)}</option>`).join('')}</optgroup>`).join('');
  }

  function show(v, id) {
    if (v !== view) scrollTo(0, 0); // đổi khu thì bắt đầu từ đầu trang
    view = v; document.querySelectorAll('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === (v === 'hoc' ? 'lib' : v)));
    const nav = $('modes'), on = nav.querySelector('[aria-pressed=true]'); if (on) nav.scrollLeft = on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2;
    const reading = v === 'hoc' || v === 'bt', extra = ['lib', 'stem', 'docs', 'exam'].includes(v), plain = reading || extra || v === 'tk' || v === 'home' || v === 'ai';
    $('extra').hidden = !extra; $('fab').hidden = !(extra || v === 'home'); // trang đọc bài đã có mục lục ở góc trái
    if (plain && document.body.classList.contains('show')) $('present').click();
    $('homepage').hidden = v !== 'home'; $('app').hidden = v !== 'sim' && v !== 'ai'; $('book').hidden = !reading; $('games').hidden = v !== 'game'; $('report').hidden = v !== 'tk'; $('present').hidden = plain;
    document.body.classList.toggle('aiview', v === 'ai');
    if (v === 'game') return Games.open(id);
    Games.stop();
    if (extra) return Pages.open(v);
    window.speechSynthesis?.cancel();
    if (v === 'tk') return Report.open();
    if (v === 'home') return Home.open();
    if (v === 'ai') { $('t-ai').click(); scrollTo(0, 0); return; }
    if (v === 'sim') return;
    let s = find(id) || find(cur) || all()[0]; if (v === 'hoc' && !s.goals) { const l = all(); s = l.slice(0, l.findIndex(x => x.id === s.id)).reverse().find(x => x.goals) || l[0]; }
    const fresh = cur !== s.id || $('page').dataset.view !== v; cur = s.id; if (fresh) openAll = false;
    $('page').dataset.view = v; $('page').innerHTML = v === 'hoc' ? lesson(s) : exercises(s); toc();
    if (fresh) { $('reader').scrollTop = 0; scrollTo(0, 0); if (v === 'hoc') Auth.log('l', s.id); }
  }
  /* Địa chỉ của các trang riêng; không trùng mã phần tử nào để trình duyệt khỏi tự cuộn. */
  const PAGES = { '#ai': 'ai', '#tk': 'tk', '#thu-vien': 'lib', '#stem': 'stem', '#tu-lieu': 'docs', '#de-kt': 'exam' };
  function route() {
    const m = location.hash.match(/^#(hoc|bt)-([\w-]+)$/), g = location.hash.match(/^#game(?:-([\w-]+))?$/);
    if (m) show(m[1], m[2]); else if (g) show('game', g[1]); else if (PAGES[location.hash]) show(PAGES[location.hash]); else if (location.hash.length > 1 && location.hash !== '#home') show('sim'); else show('home');
  }
  const goto = h => { if (location.hash === '#' + h) return route(); location.hash = h; };

  $('modes').onclick = e => { const m = e.target.closest('[data-m]')?.dataset.m; if (!m) return; const hash = { home: 'home', ai: 'ai', lib: 'thu-vien', stem: 'stem', docs: 'tu-lieu', exam: 'de-kt' }[m]; if (hash) return goto(hash); if (m === 'sim') { show('sim'); const id = window.lab?.now().sim.id; if (id) try { history.replaceState(null, '', '#' + id); } catch { /* khung nhúng chặn */ } } else if (m === 'game' || m === 'tk') goto(m); else goto(`${m}-${cur || all()[0].id}`); };
  $('pickpage').onchange = e => goto(e.target.value);
  $('page').addEventListener('change', e => { const n = e.target.dataset.done; if (!n) return; if (e.target.checked) done[n] = 1; else delete done[n]; Auth.log('d', n, e.target.checked ? 1 : 0);
    try { localStorage.setItem('hh7.' + Auth.key('done'), JSON.stringify(done)); } catch { /* trình duyệt chặn lưu */ } toc(); });
  $('page').addEventListener('click', e => {
    const sum = e.target.closest('details.sol > summary');
    if (sum && !sum.parentElement.open) Auth.log('s', sum.closest('.ex').querySelector('[data-done]').dataset.done);
    const t = e.target.closest('button'); if (!t) return;
    if (t.classList.contains('copy')) copy(t);
    else if (t.id === 'allsol') { openAll = !openAll; if (openAll) $('page').querySelectorAll('.ex [data-done]').forEach(x => Auth.log('s', x.dataset.done)); $('page').querySelectorAll('details.sol').forEach(d => d.open = openAll); t.setAttribute('aria-pressed', openAll); t.textContent = openAll ? 'Close all solutions' : 'Open all solutions'; }
    else if (t.id === 'jump') $('inner').scrollIntoView();
    else if (t.dataset.go) $('page').querySelectorAll('#inner .ex')[+t.dataset.go].scrollIntoView();
    else if (t.dataset.sim) {
      const [id, i] = t.dataset.sim.split(':'), [sim, vals] = find(id).sims[+i]; if (!window.lab) return;
      show('sim'); lab.control(sim, vals || {}); try { history.replaceState(null, '', '#' + sim); } catch { /* khung nhúng chặn */ }
    } else if (t.dataset.ask) {
      const s = find(cur), x = [...s.ex, ...(s.inner || [])].find(q => q.n === t.dataset.ask && String(q.p) === t.dataset.p);
      show('sim'); if (s.sims && window.lab) lab.control(s.sims[0][0], s.sims[0][1] || {});
      if (typeof AI !== 'undefined') AI.book = x;
      $('t-ai').click(); $('aiq').value = `Help me with ${/^\d/.test(x.n) ? `exercises ${x.n}` : `item ${HH7_NAME(x.n)} page ${x.p}`} (Grade 7 Math, Connecting Knowledge): ${x.q.replace(/\^/g, 'angle')}`; $('aiq').focus(); $('aiq').scrollIntoView({ block: 'center' });
    }
  });
  $('aiclear').addEventListener('click', () => { if (typeof AI !== 'undefined') AI.book = null; });
  // đổi người dùng: nạp lại tiến độ của người đó
  addEventListener('hh7:user', () => { done = load(Auth.key('done')); cur = null; openAll = false; if (view !== 'sim') route(); });
  addEventListener('hashchange', route);
  addEventListener('DOMContentLoaded', route);
}
