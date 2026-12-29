/* Tệp sinh tự động bởi i18n/build.mjs từ js/games.js – đừng sửa trực tiếp. */
/* Trò chơi hình học: khung chung. Mỗi tệp trong js/games/ đăng kí trò bằng Games.add(). */
const Games = (() => {
  const list = [];
  let run = null; // trò đang chơi
  const root = () => document.getElementById('games');
  const rich = s => M.html(s);

  /* ---- Tiện ích dùng chung ---- */
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = rnd(0, i); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const num = (v, d = 1) => String(+v.toFixed(d));
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  /* Toạ độ màn hình của điểm cách o một đoạn r theo hướng deg (ngược chiều kim đồng hồ). */
  const polar = (o, r, deg) => [o[0] + r * Math.cos(deg * Math.PI / 180), o[1] - r * Math.sin(deg * Math.PI / 180)];
  const xy = p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
  const sector = (o, r, a1, a2) => `M${xy(o)}L${xy(polar(o, r, a1))}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${xy(polar(o, r, a2))}Z`;
  const line = (p, q, cls = 'gl') => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" class="${cls}"/>`;
  const text = (p, s, cls = '') => `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" class="${cls}">${s}</text>`;
  const dot = (p, r = 3.5, cls = 'gdot') => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" class="${cls}"/>`;
  const svg = (w, h, label = 'Game figure') => `<svg class="g-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"></svg>`;
  /* Vị trí con trỏ theo toạ độ của hình SVG. */
  const pointer = (el, e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(el.getScreenCTM().inverse()); return [p.x, p.y]; };

  /* ---- Kỉ lục và sao (lưu trên máy) ---- */
  const best = id => { try { const v = localStorage.getItem('hh7.' + Auth.key('game.' + id)); return v === null ? null : +v; } catch { return null; } };
  const keep = (id, v) => { try { localStorage.setItem('hh7.' + Auth.key('game.' + id), Math.max(v, best(id) ?? 0)); } catch { /* trình duyệt chặn lưu */ } };
  const stars = s => s >= 85 ? 3 : s >= 60 ? 2 : s >= 35 ? 1 : 0;
  const starRow = n => `<span class="g-stars" role="img" aria-label="${n} out of 3 stars">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;

  function stop() {
    if (!run) return;
    run.dead = true; run.off.forEach(f => f()); run = null;
  }

  /* Khung cảnh 3D phía sau (css/games.css chọn ảnh theo data-bg) và sáu khối hình bay. */
  const scenery = id => { root().dataset.bg = id; return '<div class="g-float" aria-hidden="true">' + '<i></i>'.repeat(6) + '</div>'; };
  const GROUPS = [['show', 'Knowledge arena'], ['quest', 'Races and adventures'], ['skill', 'Skill practice']];
  const card = g => {
    const b = best(g.id);
    return `<li><a href="#game-${g.id}"><img class="g-thumb" src="img/games/${g.id}-s.webp" alt="" width="480" height="270" loading="lazy"><span class="g-name">${g.name}</span><span class="g-topic">${g.topic}</span><span class="g-desc">${g.desc}</span><span class="g-best">${b === null ? 'Not played' : `${starRow(stars(b))} Best ${b}`}</span></a></li>`;
  };

  function hub() {
    stop();
    const total = list.reduce((s, g) => s + stars(best(g.id) ?? 0), 0);
    root().innerHTML = `${scenery('hub')}<div class="g-wrap g-hub"><header class="g-banner"><p class="g-kicker">Grade 7 math games – Geometry</p><h1>Geometry games</h1>
      <p class="g-lead">${list.length} games for chapters III, IV, IX, X. Each is worth up to 100 points and 3 stars. You have <strong>${total}/${list.length * 3}</strong> stars.${Auth.user() ? '' : ' <button type="button" class="g-login">Sign in</button> so your teacher can see your results.'}</p>
      ${kids}<div class="g-jump">${GROUPS.map(([key, title]) => `<button type="button" data-jump="${key}">${title}<i>${list.filter(g => (g.group || 'skill') === key).length}</i></button>`).join('')}</div></header>
      ${GROUPS.map(([key, title]) => `<h2 class="g-group" id="nhom-${key}">${title}</h2><ul class="g-cards">${list.filter(g => (g.group || 'skill') === key).map(card).join('')}</ul>`).join('')}</div>`;
    root().querySelectorAll('[data-jump]').forEach(b => b.onclick = () => root().querySelector('#nhom-' + b.dataset.jump).scrollIntoView({ block: 'start' }));
    root().querySelector('.g-login')?.addEventListener('click', () => Auth.open('hs'));
    root().scrollTop = 0; scrollTo(0, 0);
  }

  /* Màn hình bìa của mỗi trò: biển gỗ treo tên trò chơi, nút vào chơi, hai bạn học sinh. */
  const WORDS = { back: '‹ All games', plank: 'Game', go: 'Play' };
  const kids = '<img class="g-kid trai" src="img/games/be-trai.webp" alt=""><img class="g-kid gai" src="img/games/be-gai.webp" alt="">';
  function cover(g) {
    stop();
    const el = root();
    el.innerHTML = `${scenery(g.id)}<div class="g-cover"><p class="g-top"><a href="#game">${WORDS.back}</a></p>
      <div class="g-sign"><b class="g-leaf"></b><b class="g-leaf"></b><span class="g-plank">${WORDS.plank}</span>
      <h1 class="g-title">${g.name.split(' ').map(w => `<span data-t="${w}">${w}</span>`).join(' ')}</h1><span class="g-sub">${g.topic}</span></div>
      <button type="button" class="g-go"><i></i>${WORDS.go}</button>${kids}<img class="g-fly" src="img/games/buom.webp" alt=""></div>`;
    el.scrollTop = 0; scrollTo(0, 0);
    el.querySelector('.g-go').onclick = () => play(g);
  }

  function play(g) {
    stop();
    const el = root();
    el.innerHTML = `${scenery(g.id)}<div class="g-wrap" data-game="${g.id}"><p class="g-top"><a href="#game">‹ All games</a></p>
      <header class="g-bar"><h1>${g.name}</h1><p class="g-hud"></p></header>${g.group ? `<details class="g-how" open><summary>How to play</summary>${rich(g.how)}</details>` : `<p class="g-how">${rich(g.how)}</p>`}
      <div class="g-task" aria-live="polite"></div><div class="g-board"></div><p class="g-msg" role="status"></p><div class="g-acts"></div></div>`;
    el.scrollTop = 0; scrollTo(0, 0);
    const q = s => el.querySelector(s);
    const c = run = {
      dead: false, off: [], board: q('.g-board'),
      hud: o => q('.g-hud').innerHTML = Object.entries(o).map(([k, v]) => `<span>${k} <b>${v}</b></span>`).join(''),
      task: s => q('.g-task').innerHTML = rich(s),
      say: (s, kind = '') => { const m = q('.g-msg'); m.className = 'g-msg ' + kind; m.innerHTML = s ? rich(s) : ''; },
      /* Hàng nút: mỗi mục [nhãn, hàm, là nút chính]. */
      acts: (...items) => {
        const box = q('.g-acts');
        box.replaceChildren(...items.map(([label, fn, main]) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = rich(label); if (main) b.className = 'main'; b.onclick = fn; return b; }));
        return [...box.children];
      },
      after: (ms, fn) => { const t = setTimeout(() => c.dead || fn(), ms); c.off.push(() => clearTimeout(t)); },
      /* Vào trận thì gấp luật chơi lại cho đỡ chiếm chỗ. */
      begin: () => { const d = q('details.g-how'); if (d) d.open = false; },
      /* Nghe sự kiện, tự gỡ khi rời trò. */
      on: (target, type, fn) => { target.addEventListener(type, fn); c.off.push(() => target.removeEventListener(type, fn)); },
      every: (ms, fn) => { const t = setInterval(fn, ms), end = () => clearInterval(t); c.off.push(end); return end; },
      /* Vòng lặp hoạt hình; fn nhận số giây trôi qua, trả về false để dừng. */
      frames: fn => {
        let last = performance.now(), id;
        const step = now => { if (c.dead) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (fn(Math.max(0, dt)) !== false) id = requestAnimationFrame(step); };
        id = requestAnimationFrame(step);
        const end = () => cancelAnimationFrame(id); c.off.push(end); return end;
      },
      end: (score, note = '') => {
        score = Math.max(0, Math.min(100, Math.round(score)));
        const prev = best(g.id); keep(g.id, score); Auth.log('g', g.id, score);
        c.off.forEach(f => f()); c.off = [];
        q('.g-task').innerHTML = ''; c.say('');
        c.board.innerHTML = `<div class="g-end">${starRow(stars(score))}<p class="g-score">${score}<small>/100 points</small></p>
          <p>${prev === null || score > prev ? 'A new personal best!' : `Your best: ${prev} points.`}</p>${note ? `<p>${rich(note)}</p>` : ''}</div>`;
        c.acts(['Play again', () => play(g), true], ['Choose another game', () => { location.hash = 'game'; }], ['Back to the lesson', () => { location.hash = 'hoc-' + g.lesson; }]);
      }
    };
    g.start(c);
  }

  return {
    add: g => list.push(g), list, hub, stop, stars,
    open: id => { const g = list.find(x => x.id === id); if (g) cover(g); else hub(); },
    u: { rnd, pick, shuffle, num, dist, polar, xy, sector, line, text, dot, svg, pointer, rich }
  };
})();
