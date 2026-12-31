/* Tệp sinh tự động bởi i18n/build.mjs từ js/app.js – đừng sửa trực tiếp. */
/* Tốc độ chạy mô phỏng: số giây để đi hết một lượt (mặc định: bình thường). */
const Speed = (() => {
  const secs = { ratcham: 20, cham: 11, vua: 6, nhanh: 3 };
  let v = 'vua';
  try { const s = localStorage.getItem('hh7.speed'); if (Object.hasOwn(secs, s)) v = s; } catch { /* trình duyệt chặn */ }
  return { get: () => v, ms: () => secs[v] * 1000, set: s => { if (!Object.hasOwn(secs, s)) return; v = s; try { localStorage.setItem('hh7.speed', s); } catch { /* trình duyệt chặn */ } } };
})();
{
  const $ = id => document.getElementById(id), el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('hh7.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('hh7.' + k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu trữ */ } } };
  const defaults = m => Object.fromEntries(m.params.map(p => [p.k, p.v]));
  const st = { id: SIMS[0].id, vals: {}, tab: 'lab', chat: [], plan: '' };
  let D, sim, out = { rows: [], note: '' }, quiz = null, queue = [], hist = store.get(Auth.key('score'), {}), anim = 0, busy = false, target = 0;
  const S = () => st.vals[sim.id];

  /* ---- Vẽ và điều khiển ---- */
  function redraw(refit = !D.dragging) {
    const plane = (typeof sim.flat === 'function' ? sim.flat(S()) : sim.flat) || null;
    if (D.sim === sim.id ? D.plane !== plane : !plane && sim.tilt) D.look(...(plane ? sim.cam : sim.tilt));
    D.plane = plane; D.sim = sim.id;
    const own = S(); D.begin(); out = sim.draw(D, own, v => { if (S() !== own) return; /* mô hình đã đổi hoặc đã làm lại */ Object.assign(own, v); sync(); redraw(false); }); D.end(refit);
    M.set($('note'), out.note);
    if ($('grabtip').dataset.sim !== sim.id) { $('grabtip').dataset.sim = sim.id; M.set($('grabtip'), sim.keo || ''); $('grabtip').hidden = !sim.keo; }
    $('rows').replaceChildren(...out.rows.map(([k, v, c]) => { const dd = el('dd'); if (c) { const i = el('i'); i.style.background = D.col(c); dd.append(i); } dd.append(M.set(el('span'), v)); return el('div', {}, M.set(el('dt'), k), dd); }));
    playLabel();
    toMau();
  }
  /* Nút tô màu mặt trên hàng nút, chỉ hiện với mô hình hình khối; để ở đây thì không che hình. */
  const bangMau = el('span', { className: 'paintbar', role: 'group', ariaLabel: 'Face colouring', hidden: true }, el('b', { textContent: 'Colour:' }),
    ...[['day', '2-tone'], ['tung', 'Each face'], ['tu', 'Paint']].map(([to, textContent]) => { const b = el('button', { type: 'button', textContent }); b.dataset.to = to; b.onclick = () => { stop(); setVal(sim.params.find(p => p.k === 'to'), to); }; return b; }));
  document.querySelector('.views').append(bangMau);
  function toMau() {
    bangMau.hidden = !sim.params.some(p => p.k === 'to');
    for (const b of bangMau.querySelectorAll('button')) b.setAttribute('aria-pressed', S().to === b.dataset.to);
  }
  const visible = p => !p.hidden && (!p.if || p.if(S()));
  function setVal(p, v) { const before = sim.params.filter(visible).length; S()[p.k] = v; p.apply?.(S()); if (p.look && v) D.look(...p.look); if (sim.params.filter(visible).length !== before) controls(); else sync(); redraw(); }
  function controls() {
    $('controls').replaceChildren(...sim.params.filter(visible).map(p => {
      const id = 'c-' + sim.id + '-' + p.k, lab = M.set(el('label', { htmlFor: id }), p.label);
      if (p.opts) { const s = el('select', { id }, ...Object.entries(p.opts).map(([value, textContent]) => el('option', { value, textContent }))); s.dataset.k = p.k; s.onchange = () => { stop(); setVal(p, s.value); }; return el('div', { className: 'ctl' }, lab, s); }
      if (p.check) { const c = el('input', { type: 'checkbox', id }); c.dataset.k = p.k; c.onchange = () => setVal(p, c.checked); lab.className = 'chk'; lab.prepend(c); return el('div', { className: 'ctl' }, lab); }
      const r = el('input', { type: 'range', id, min: p.min, max: p.max, step: p.step }), n = el('input', { type: 'text', inputMode: 'decimal', id: id + '-n', ariaLabel: p.label + ', type a number' });
      r.dataset.k = n.dataset.k = p.k; r.oninput = () => { stop(); setVal(p, +r.value); };
      n.onchange = () => { stop(); const v = parseFloat(n.value.replace(',', '.')); if (!isNaN(v)) setVal(p, fit(p, v)); sync(); };
      return el('div', { className: 'ctl' }, lab, el('div', { className: 'r' }, r, el('div', { className: 'num' }, n, el('span', { textContent: p.unit }))));
    }));
    sync();
  }
  const fit = (p, v) => +(Math.round(Math.max(p.min, Math.min(p.max, v)) / p.step) * p.step).toFixed(3);

  /* ---- Thanh nút lớn cho tivi (chỉ hiện khi trình chiếu, lúc bảng điều khiển bên phải đã ẩn) ---- */
  function tvbar() {
    const bar = $('tvbar'), on = document.body.classList.contains('show');
    bar.hidden = !on; if (!on || !sim) { bar.replaceChildren(); return; }
    const button = (text, act, pressed) => { const b = M.set(el('button', { type: 'button' }), text); if (pressed !== undefined) b.setAttribute('aria-pressed', pressed); b.onclick = act; return b; };
    const step = d => { const i = LAB.findIndex(l => l.id === sim.id); go(LAB[(i + d + LAB.length) % LAB.length].id); };
    bar.replaceChildren(el('div', { className: 'tvg' }, button('‹ Previous model', () => step(-1)), button('Next model ›', () => step(1)), button('Start over', () => $('reset').click())),
      ...sim.params.filter(p => visible(p) && (p.opts || p.check) && !p.dock).map(p => el('div', { className: 'tvg', role: 'group' }, ...(p.opts
        ? Object.entries(p.opts).map(([v, text]) => button(text, () => { stop(); setVal(p, v); tvbar(); }, S()[p.k] === v))
        : [button(p.label, () => { stop(); setVal(p, !S()[p.k]); tvbar(); }, !!S()[p.k])]))));
    D.measure(); D.dirty = true;
  }
  function sync() { for (const e of $('controls').querySelectorAll('[data-k]')) { const v = S()[e.dataset.k]; if (e.type === 'checkbox') e.checked = v; else e.value = e.type === 'text' ? n1(v) : v; } }

  /* ---- Chạy mô phỏng ---- */
  const playing = () => sim.params.find(p => p.k === sim.play);
  function playLabel() { const p = playing(); $('play').hidden = $('speedbox').hidden = !p; if (p) $('play').textContent = anim ? 'Pause' : S()[p.k] >= p.max ? 'Reset' : 'Run simulation'; }
  function stop() { cancelAnimationFrame(anim); anim = 0; playLabel(); }
  /* asked: học sinh tự bấm chạy, khi đó luôn chạy dần kể cả máy tắt hiệu ứng. */
  function run(p, to, asked) {
    stop(); const from = S()[p.k], t0 = performance.now(), dur = Speed.ms() * (sim.dai || 1) * Math.abs(to - from) / (p.max - p.min) || 1;
    if (D.calm && !asked) { setVal(p, to); return; }
    if (p.k === 'mo' && to > 50) D.look(-0.08, 0.22);
    target = to;
    // tốc độ đều để dễ quan sát
    const step = now => { const k = Math.max(0, Math.min(1, (now - t0) / dur)); anim = k < 1 ? requestAnimationFrame(step) : 0; setVal(p, k < 1 ? from + (to - from) * k : to); };
    anim = requestAnimationFrame(step);
  }
  $('play').onclick = () => { if (anim) return stop(); const p = playing(); if (p.k === 'mo' && S().khoi) S().khoi = 0; run(p, S()[p.k] >= p.max ? p.min : p.max, true); };
  $('speed').value = Speed.get();
  $('speed').onchange = e => { Speed.set(e.target.value); if (anim) run(playing(), target, true); };

  /* Mục lục theo thứ tự sách: mỗi mô phỏng thuộc đúng một bài. */
  const LAB = MUC_LUC.flatMap(([c, ds]) => ds.flatMap(([no, ten, ids]) => ids.map(id => ({ c, no, ten, id }))));
  /* ---- Chuyển mô hình ---- */
  function open(id, snap) {
    if (sim) stop(); spin(false); D.boxDist = 0; sim = SIMS.find(m => m.id === id) || SIMS[0]; st.id = sim.id; st.vals[sim.id] = { ...defaults(sim), ...st.vals[sim.id] };
    store.set('sim', sim.id); $('name').textContent = sim.name; M.set($('lead'), `Simulation: ${sim.name}. ${sim.lead}`); $('picksim').value = sim.id;
    const bai = LAB.find(l => l.id === sim.id); $('where').textContent = bai ? chuong(bai.c) : ''; if (bai) $('name').textContent = `Lesson ${bai.no}. ${bai.ten}`; document.querySelector('#topics a[aria-current]')?.removeAttribute('aria-current');
    document.querySelectorAll('#topics a').forEach(a => a.hash === '#' + sim.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    $('steps').replaceChildren(...sim.steps.map(t => M.set(el('li'), t))); asks(); controls(); D.look(...sim.cam); redraw(true); tvbar(); if (snap) D.snap();
    queue = []; ask();
  }
  const go = id => { if (location.hash !== '#' + id) { try { history.replaceState(null, '', '#' + id); } catch { /* khung nhúng chặn */ } } open(id); };
  /* Tên hiển thị là tên bài đúng như sách; tên mô phỏng ghi nhỏ bên dưới. */
  const chuong = n => NOIDUNG.chapters.find(c => c.n === n).title, nhan = l => `Lesson ${l.no}. ${l.ten}`, ten = id => SIMS.find(m => m.id === id).name, nhieu = l => LAB.filter(x => x.no === l.no && x.ten === l.ten).length > 1;
  $('topics').append(...MUC_LUC.flatMap(([c]) => [el('h2', { textContent: chuong(c) }), ...LAB.filter(l => l.c === c).map(l => { const a = el('a', { href: '#' + l.id }, el('span', { textContent: nhan(l) }), el('small', { textContent: ten(l.id) })); a.onclick = e => { e.preventDefault(); go(l.id); }; return a; })]));
  $('picksim').append(...MUC_LUC.map(([c]) => { const o = el('optgroup', { label: chuong(c) }); o.append(...LAB.filter(l => l.c === c).map(l => el('option', { value: l.id, textContent: nhieu(l) ? `${nhan(l)} – ${ten(l.id)}` : nhan(l) }))); return o; }));
  $('picksim').onchange = e => go(e.target.value);
  addEventListener('hashchange', () => { const id = location.hash.slice(1); if (SIMS.some(m => m.id === id) && id !== st.id) open(id); });
  $('reset').onclick = () => { stop(); st.vals[sim.id] = defaults(sim); controls(); D.look(...sim.cam); redraw(true); tvbar(); };
  const views = document.querySelector('.views'), spin = on => { D.spin = on; views.querySelector('[data-v=spin]').setAttribute('aria-pressed', on); D.dirty = true; };
  views.onclick = e => {
    const v = e.target.closest('button')?.dataset.v;
    if (v === 'spin') return spin(!D.spin);
    if (v === 'full') return full(!document.body.classList.contains('full'));
    if (v === 'left' || v === 'right') { spin(false); return D.turn(v === 'left' ? -30 : 30); }
    if (v === 'iso' || v === 'front' || v === 'top') spin(false);
    ({ iso: () => D.look(...(sim.iso || [-0.55, 0.5])), front: () => D.look(0, 0.08), top: () => D.look(0, 1.569), in: () => D.zoom(1.2), out: () => D.zoom(1 / 1.2) })[v]?.();
  };
  function present(on) { if (!on) mark(false); document.body.classList.toggle('show', on); $('present').setAttribute('aria-pressed', on); $('present').textContent = on ? 'Exit presentation' : 'Present'; D.big = on || matchMedia('(pointer: coarse)').matches; tvbar(); redraw(true); if (on) document.documentElement.requestFullscreen?.().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen(); }
  $('present').onclick = () => present(!document.body.classList.contains('show'));
  /* Toàn màn hình: chỉ còn hình và các nút. Nơi trình duyệt không cho phủ kín màn hình thì vẫn ẩn hết phần thừa trong khung. */
  function mark(on) {
    const b = views.querySelector('[data-v=full]');
    document.body.classList.toggle('full', on); b.setAttribute('aria-pressed', on); b.querySelector('.lb').textContent = on ? 'Exit full screen' : 'Full screen';
  }
  function full(on) { mark(on); present(on); }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('full')) full(false); });
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (document.body.classList.contains('full')) full(false); else if (document.body.classList.contains('show')) present(false); });

  /* ---- Thẻ ---- */
  const tab = t => { st.tab = t; document.querySelectorAll('.tabs button').forEach(b => { const on = b.dataset.t === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('p-' + b.dataset.t).hidden = !on; }); };
  document.querySelectorAll('.tabs button').forEach(b => { b.onclick = () => tab(b.dataset.t); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const all = [...document.querySelectorAll('.tabs button')].filter(x => !x.hidden), n = all[(all.indexOf(b) + d + all.length) % all.length]; n.click(); n.focus(); } }; });

  /* ---- Luyện tập ---- */
  function ask() {
    const last = quiz?.q; quiz = queue.shift(); if (!quiz) for (let i = 0; i < 8; i++) { quiz = pick(sim.quiz)(); if (quiz.q !== last) break; }
    quiz.tries = 0; quiz.done = false; M.set($('q'), quiz.q); msg(quiz.ai ? 'Written by AI; a teacher should check it.' : ''); $('qshow').hidden = !Object.keys(quiz.set || {}).length;
    if (quiz.opts) $('qform').replaceChildren(...quiz.opts.map((o, i) => { const b = M.set(el('button', { type: 'button', className: 'opt' }), o); b.onclick = () => grade(i === quiz.ans, b); return b; }));
    else $('qform').replaceChildren(el('div', { className: 'answer' }, el('input', { id: 'qa', className: 'ans', inputMode: 'decimal', ariaLabel: 'Answer', placeholder: 'Answer', autocomplete: 'off' }), el('span', { textContent: quiz.unit }), el('button', { type: 'submit', textContent: 'Check' })));
  }
  const msg = (t, c = '') => { M.set($('qmsg'), t); $('qmsg').className = c; };
  function grade(ok, btn) {
    if (quiz.done) return; quiz.tries++;
    if (btn) { btn.classList.add(ok ? 'ok' : 'no'); btn.disabled = true; }
    if (quiz.tries === 1) { const h = hist[sim.id] || (hist[sim.id] = [0, 0]); h[1]++; if (ok) h[0]++; store.set(Auth.key('score'), hist); stats(); Auth.log('q', sim.id, ok ? 1 : 0); }
    if (ok || quiz.tries >= 3) { quiz.done = true; $('qform').querySelectorAll('button,input').forEach((b, i) => { b.disabled = true; if (quiz.opts && i === quiz.ans) b.classList.add('ok'); }); msg((ok ? 'Correct. ' : 'Not correct. Solution: ') + quiz.sol, ok ? 'good' : 'bad'); }
    else msg('Not correct, try again. ' + quiz.hint, 'bad');
  }
  $('qform').onsubmit = e => { e.preventDefault(); const v = parseFloat($('qa').value.replace(',', '.')); if (isNaN(v)) return msg('Please enter a number.'); grade(Math.abs(v - quiz.ans) < 0.01); };
  $('qhint').onclick = () => msg('Hint: ' + quiz.hint); $('qnext').onclick = ask;
  $('qshow').onclick = () => { control(null, quiz.set); $('stage').scrollIntoView({ block: 'nearest', behavior: D.calm ? 'auto' : 'smooth' }); };
  function stats() {
    const e = SIMS.filter(m => hist[m.id]), t = e.reduce((a, m) => [a[0] + hist[m.id][0], a[1] + hist[m.id][1]], [0, 0]); $('score').textContent = t[1] ? `Correct ${t[0]}/${t[1]} questions` : '';
    $('stats').replaceChildren(...(e.length ? e.map(m => { const [a, b] = hist[m.id], i = el('i'); i.style.width = a / b * 100 + '%'; return el('div', { className: 'stat' }, el('span', { textContent: m.name }), el('b', {}, i), el('span', { textContent: `${a}/${b}` })); }) : [el('p', { className: 'small', textContent: 'No questions yet. Results count your first answer only and are stored on this device.' })]));
  }

  /* ---- Cổng điều khiển mô hình cho AI và bài tập ---- */
  function control(id, vals) {
    const done = [], skipped = []; stop();
    if (id && id !== sim.id) { if (SIMS.some(m => m.id === id)) { go(id); done.push('open ' + sim.name); } else skipped.push(id); }
    const plays = [], keys = Object.entries(vals && typeof vals === 'object' ? vals : {});
    // Lựa chọn dạng hình đặt trước vì có thể ghi đè toạ độ đỉnh.
    keys.sort(([a], [b]) => (sim.params.find(p => p.k === b)?.opts ? 1 : 0) - (sim.params.find(p => p.k === a)?.opts ? 1 : 0));
    for (const [k, v] of keys) {
      const p = sim.params.find(q => q.k === k); if (!p) { skipped.push(k); continue; }
      if (p.opts) { if (!Object.hasOwn(p.opts, v)) { skipped.push(k); continue; } S()[k] = v; p.apply?.(S()); done.push(`${p.label}: ${p.opts[v]}`); }
      else if (p.check) { S()[k] = v === true || v === 'true'; if (p.look && S()[k]) D.look(...p.look); done.push(`${p.label}: ${S()[k] ? 'on' : 'off'}`); }
      else { const n = Number(v); if (v === null || v === '' || !isFinite(n)) { skipped.push(k); continue; } const f = p.hidden ? Math.max(p.min, Math.min(p.max, n)) : fit(p, n); if (k === sim.play && !D.calm) plays.push([p, f]); else { S()[k] = f; p.apply?.(S()); } if (!p.hidden) done.push(`${p.label} = ${n1(f)}${p.unit === '°' ? '°' : ' ' + p.unit}`); }
    }
    controls(); redraw(true); tvbar(); plays.forEach(([p, f]) => run(p, f)); return { done, skipped };
  }
  const lab = { now: () => ({ sim, s: S(), out }), control };

  /* ---- Trò chuyện với AI ---- */
  const bubble = (text, cls) => { const p = M.set(el('p', { className: cls }), text); $('log').append(p); return p; };
  function asks() { $('asks').replaceChildren(...sim.ask.map(t => { const b = M.set(el('button', { type: 'button' }), t); b.onclick = () => send(t); return b; })); }
  const lock = on => { busy = on; $('aisend').disabled = $('pl-go').disabled = $('qai').disabled = on; };
  async function online(say) { say('Connecting to AI…'); if (await AI.ready) return true; say('This page is not connected to an AI tutor yet. Models, exercises and suggested activities still work.'); return false; }
  async function send(q) {
    q = q.trim(); if (!q || busy) return; lock(true); bubble(q, 'me'); $('aiq').value = ''; const a = bubble('', 'ai'); let acts;
    try {
      if (!await online(t => M.set(a, t))) return Home.answer(a, q);
      st.chat.push({ role: 'user', content: q }); $('aistop').hidden = false; M.set(a, 'Thinking…');
      const r = await AI.chat(lab, st.chat, document.querySelector('[name=mode]:checked').value, t => M.set(a, t), d => { if (!d.length) return; if (!acts) { acts = el('p', { className: 'act' }); a.before(acts); } M.set(acts, 'Model adjusted: ' + d.join('; ')); });
      M.set(a, r.text); st.chat.push({ role: 'assistant', content: r.text });
    } catch (e) { if (st.chat.at(-1)?.role === 'user') st.chat.pop(); M.set(a, (e?.text ? e.text + '\n\n' : '') + AI.explain(e)); } finally { $('aistop').hidden = true; lock(false); }
  }
  $('aiform').onsubmit = e => { e.preventDefault(); send($('aiq').value); };
  $('aiq').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(e.target.value); } };
  $('aistop').onclick = $('pl-stop').onclick = () => AI.ctl?.abort();
  $('aiclear').onclick = () => { if (busy) return; st.chat = []; $('log').replaceChildren(); };
  $('qai').onclick = async () => { if (busy) return; lock(true); const say = t => $('qaimsg').textContent = t, id = sim.id; try { if (!await online(say)) return; say('AI is writing questions…'); const l = await AI.quiz(lab); if (sim.id !== id) return say('You switched models, so the questions were discarded.'); queue = l; say(`Added ${l.length} new questions.`); ask(); } catch (e) { say(AI.explain(e)); } finally { lock(false); } };

  /* ---- Soạn bài ---- */
  const showPlan = t => { st.plan = t; $('pl-out').hidden = !t; M.set($('pl-out'), t); $('pl-copy').hidden = !t; };
  $('planform').onsubmit = async e => {
    e.preventDefault(); if (busy) return; lock(true); const say = t => $('pl-msg').textContent = t;
    try { if (!await online(say)) return; say('AI is writing…'); $('pl-stop').hidden = false; const r = await AI.plan(lab, $('pl-type').value, $('pl-time').value, $('pl-note').value, showPlan); showPlan(r.text); say(r.truncated ? 'The document was cut off because it was too long. Choose a shorter duration or narrow the request.' : `Finished for “${sim.name}”.`); }
    catch (x) { if (x?.text) showPlan(x.text); say(AI.explain(x)); } finally { $('pl-stop').hidden = true; lock(false); }
  };
  $('pl-copy').onclick = async () => { const text = M.tex(st.plan); try { await navigator.clipboard.writeText(text); $('pl-msg').textContent = 'Copied, with formulas as $…$. In Word, select it and press Alt+\\ so MathType converts it into formulas.'; } catch { $('pl-out').textContent = text; const r = document.createRange(); r.selectNodeContents($('pl-out')); getSelection().removeAllRanges(); getSelection().addRange(r); $('pl-msg').textContent = 'The text is selected; press Ctrl+C to copy.'; } };

  /* ---- Phân quyền: thẻ Soạn bài chỉ dành cho giáo viên ---- */
  function role() { const t = Auth.isTeacher(); $('t-plan').hidden = !t; if (!t && st.tab === 'plan') tab('lab'); }
  addEventListener('hh7:user', () => {
    // đổi người dùng: bỏ hội thoại, giáo án và điểm của người trước
    AI.ctl?.abort(); AI.book = null; st.chat = []; $('log').replaceChildren(); showPlan(''); for (const k of ['aiq', 'pl-note']) $(k).value = ''; $('pl-msg').textContent = '';
    hist = store.get(Auth.key('score'), {}); if (sim) { stats(); quiz = null; queue = []; ask(); } role();
  });

  /* ---- Khởi động ---- */
  const dark = matchMedia('(prefers-color-scheme: dark)'), theme = () => { const t = document.documentElement.dataset.theme; return t === 'dark' || t === 'light' ? t : dark.matches ? 'dark' : 'light'; };
  function start(saved) {
    try { D = new Engine($('cv'), $('labels')); } catch (e) { console.error(e); $('loading').textContent = 'WebGL is not enabled in this browser, so the 3D figure cannot be built. Update your browser or turn on hardware acceleration.'; $('p-lab').hidden = true; return; }
    $('loading').hidden = true; Object.assign(st, saved); D.setTheme(theme());
    const paint = () => { D.setTheme(theme()); redraw(false); }; dark.addEventListener('change', paint);
    const themeWatch = new MutationObserver(paint); themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    D.ondrop = refit => redraw(refit); D.ongrab = () => { stop(); spin(false); }; D.onfree = () => spin(false); D.big = matchMedia('(pointer: coarse)').matches; D.resize();
    const h = location.hash.slice(1); open(SIMS.some(m => m.id === h) ? h : saved?.id || store.get('sim', SIMS[0].id), true);
    if (saved?.score && !Object.keys(hist).length && !Auth.user()) hist = saved.score;
    tab(st.tab); role(); stats(); st.chat.forEach(m => bubble(m.content, m.role === 'user' ? 'me' : 'ai')); if (st.plan) showPlan(st.plan);
    for (const [k, v] of Object.entries(saved?.fields || {})) if ($(k)) $(k).value = v; if (saved?.mode === 'full') $('m-full').checked = true;
    AI.init(); window.lab = lab;
    /* Địa chỉ có ?tv=1 (đánh dấu trên tivi) thì mở thẳng chế độ trình chiếu. */
    if (new URLSearchParams(location.search).get('tv') === '1') $('present').click();
  }
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ ...st, score: hist, mode: document.querySelector('[name=mode]:checked').value, fields: Object.fromEntries(['aiq', 'pl-type', 'pl-time', 'pl-note'].map(k => [k, $(k).value])) }));
  if (hot?.ready) hot.ready(d => start(d && Object.keys(d).length ? d : undefined)); else start(hot?.data && Object.keys(hot.data).length ? hot.data : undefined);
}
