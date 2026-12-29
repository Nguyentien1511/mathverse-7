/* Tệp sinh tự động bởi i18n/build.mjs từ js/games/goc.js – đừng sửa trực tiếp. */
/* Bốn trò về góc, đường thẳng song song và chứng minh. */
{
  const { rnd, pick, shuffle, num, polar, sector, line, text, dot, svg, pointer, rich } = Games.u;
  const SUB = '₀₁₂₃₄';

  /* ================= 1. Nhắm góc ================= */
  Games.add({
    id: 'nham-goc', name: 'Angle sniper', topic: 'Lessons 8 · 12', lesson: 'c3-b8',
    desc: 'Drag a ray to the exact measure without a protractor.',
    how: 'Work out the angle to build, then drag the red ray (or press ← →). Press “Lock in” to show the protractor. Within 2° earns full points.',
    icon: '<path d="M30 58H140M30 58L105 12" class="gl"/><path d="M62 58A32 32 0 0 0 57 41" class="gacc"/><circle cx="105" cy="12" r="6" class="gred"/>',
    start(c) {
      const O = [240, 240], R = 175;
      const kinds = {
        plain: () => { const a = 5 * rnd(5, 31); return { t: a, q: `Build ^xOy = ${a}°.`, why: `The angle to build is ${a}°.` }; },
        sup: () => { const a = 5 * rnd(6, 28); return { t: 180 - a, q: `Build ^xOy adjacent supplementary to an angle of ${a}°.`, why: `Adjacent supplementary angles add to 180°, so ^xOy = 180° − ${a}° = ${180 - a}°.` }; },
        bis: () => { const z = 2 * rnd(30, 80); return { t: z / 2, z, q: `Given ^xOz = ${z}°. Build ray Oy as the bisector of ^xOz.`, why: `A bisector splits an angle into two equal angles: ${z}° : 2 = ${z / 2}°.` }; },
        vert: () => { const a = 5 * rnd(5, 30); return { t: a, q: `Build ^xOy equal to the vertical angle of an angle of ${a}°.`, why: `Vertical angles are equal, so ^xOy = ${a}°.` }; },
        tri: () => { const a = 5 * rnd(6, 14), b = 5 * rnd(6, 14); return { t: 180 - a - b, q: `A triangle has two angles ${a}° and ${b}°. Build ^xOy equal to the third angle.`, why: `Third angle: 180° − ${a}° − ${b}° = ${180 - a - b}°.` }; },
        iso: () => { const top = 10 * rnd(3, 12); return { t: (180 - top) / 2, q: `An isosceles triangle has apex angle ${top}°. Build ^xOy equal to a base angle.`, why: `Base angle: (180° − ${top}°) : 2 = ${(180 - top) / 2}°.` }; },
        right: () => { const a = 5 * rnd(4, 14); return { t: 90 - a, q: `A right triangle has an acute angle of ${a}°. Build ^xOy equal to the other acute angle.`, why: `The two acute angles are complementary: 90° − ${a}° = ${90 - a}°.` }; }
      };
      const rounds = [kinds.plain(), ...shuffle(['sup', 'bis', 'vert', 'tri', 'iso', 'right', 'plain']).map(k => kinds[k]())];
      let i = 0, score = 0, ang = 0, base = 0, locked = false, down = false;
      c.board.innerHTML = svg(480, 330, 'Drag ray Oy to make angle xOy');
      const el = c.board.firstChild; el.tabIndex = 0; el.classList.add('g-drag');

      const draw = () => {
        const r = rounds[i];
        let h = '';
        if (locked) {
          h += `<path d="${sector(O, 104, base, base + r.t)}" class="gsec-ok"/>`;
          for (let d = 0; d <= 180; d += 10) h += line(polar(O, d % 30 ? 112 : 106, base + d), polar(O, 120, base + d), 'gtick') + (d % 30 ? '' : text(polar(O, 134, base + d), d, 'gsmall'));
          h += `<path d="M${polar(O, 120, base)}A120 120 0 0 0 ${polar(O, 120, base + 180)}" class="gtick"/>` + line(O, polar(O, R, base + r.t), 'gok gdash');
        }
        if (r.z) h += line(O, polar(O, R, base + r.z)) + text(polar(O, R + 17, base + r.z), 'z', 'v');
        const Y = polar(O, R, base + ang);
        h += line(O, polar(O, R, base)) + line(O, Y, 'gray') + dot(O) + dot(Y, 11, 'gred') + text(polar(O, R + 17, base), 'x', 'v') + text(polar(O, R + 23, base + ang), 'y', 'v') + text([O[0], O[1] + 20], 'O', 'v');
        if (locked) h += text(polar(O, 72, base + r.t / 2), `${r.t}°`, 'gbig');
        el.innerHTML = h;
      };
      const turn = a => { ang = Math.max(0, Math.min(180, a)); draw(); };
      const aim = e => {
        const p = pointer(el, e); let a = Math.atan2(O[1] - p[1], p[0] - O[0]) * 180 / Math.PI - base;
        a = ((a + 540) % 360) - 180; turn(a < 0 ? (a < -90 ? 180 : 0) : a);
      };
      el.onpointerdown = e => { if (locked) return; down = true; el.setPointerCapture(e.pointerId); aim(e); };
      el.onpointermove = e => { if (down && !locked) aim(e); };
      el.onpointerup = el.onpointercancel = () => { down = false; };
      el.onkeydown = e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d && !locked) { e.preventDefault(); turn(Math.round(ang) + d * (e.shiftKey ? 5 : 1)); } };

      const hud = () => c.hud({ 'Round': `${i + 1}/${rounds.length}`, 'Score': num(score) });
      const next = () => {
        const r = rounds[i]; locked = false; base = rnd(-18, 18);
        do ang = rnd(10, 170); while (Math.abs(ang - r.t) < 25);
        hud(); c.task(r.q); c.say(''); draw(); c.acts(['Lock in', submit, true]);
      };
      const submit = () => {
        if (locked) return; locked = true;
        const r = rounds[i], made = Math.round(ang), err = Math.abs(made - r.t), pts = err <= 2 ? 12.5 : err <= 5 ? 10 : err <= 10 ? 7 : err <= 20 ? 3 : 0;
        score += pts; hud(); draw();
        c.say(`${err <= 2 ? 'Bullseye!' : err <= 5 ? 'Very close.' : err <= 10 ? 'Fairly close.' : 'Still off.'} ${r.why} You built ${made}°, off by ${err}°. You get ${num(pts)} points.`, err <= 10 ? 'good' : 'bad');
        c.acts([i < rounds.length - 1 ? 'Next round' : 'See results', () => { i++; if (i < rounds.length) next(); else c.end(score, 'Tip: use 90° and 45° as landmarks to estimate.'); }, true]);
      };
      next();
    }
  });

  /* ================= 2. Mưa số đo ================= */
  Games.add({
    id: 'mua-so-do', name: 'Angle rain', topic: 'Lessons 8 · 9 · 12', lesson: 'c4-b12',
    desc: 'Tap the answer bubble before it hits the ground.',
    how: 'Each question has 4 falling bubbles. Tap the correct measure. A wrong tap, or letting the right bubble land, costs a heart. 12 questions and 3 hearts.',
    icon: '<circle cx="35" cy="22" r="16" class="gbubble"/><circle cx="82" cy="44" r="18" class="gbubble"/><circle cx="127" cy="20" r="14" class="gbubble"/><text x="35" y="22">60°</text><text x="82" y="44">120°</text><text x="127" y="20">45°</text><path d="M8 66H152" class="gl"/>',
    start(c) {
      const make = k => {
        const a = rnd(25, 75), b = rnd(30, 80), even = 2 * rnd(20, 70);
        const q = {
          kb: () => { const x = rnd(25, 155); return [`The angle adjacent supplementary to ${x}°`, 180 - x, [x, Math.abs(90 - x), 360 - x], `180° − ${x}° = ${180 - x}°`]; },
          dd: () => { const x = rnd(25, 155); return [`The angle vertical to ${x}°`, x, [180 - x, Math.abs(90 - x), 2 * x], 'vertical angles are equal']; },
          pg: () => [`A bisector splits an angle of ${even}° into two angles, each equal to`, even / 2, [even, 180 - even, 90 - even / 2], `${even}° : 2 = ${even / 2}°`],
          tg: () => [`A triangle has two angles ${a}° and ${b}°. The third angle is`, 180 - a - b, [a + b, 180 - a, 180 - b], `180° − ${a}° − ${b}° = ${180 - a - b}°`],
          dinh: () => [`An isosceles triangle has apex angle ${even}°. A base angle is`, (180 - even) / 2, [180 - even, even, even / 2], `(180° − ${even}°) : 2 = ${(180 - even) / 2}°`],
          day: () => [`An isosceles triangle has a base angle of ${a}°. The apex angle is`, 180 - 2 * a, [180 - a, a, 90 - a], `180° − 2 · ${a}° = ${180 - 2 * a}°`],
          vg: () => [`A right triangle has an acute angle of ${a}°. The other acute angle is`, 90 - a, [180 - a, a, 90 + a], `90° − ${a}° = ${90 - a}°`],
          slt: () => { const x = rnd(35, 145); return [`a // b, one angle is ${x}°. Its alternate interior angle is`, x, [180 - x, Math.abs(90 - x), x / 2], 'alternate interior angles are equal']; },
          tcp: () => { const x = rnd(35, 145); return [`a // b, one angle is ${x}°. Its co-interior angle is`, 180 - x, [x, Math.abs(90 - x), 360 - x], `co-interior angles are supplementary: 180° − ${x}° = ${180 - x}°`]; }
        }[k]();
        const [ask, ans, traps, why] = q, wrong = [];
        for (const v of shuffle(traps).concat(ans + 10, ans - 10, ans + 5, ans + 20)) if (wrong.length < 3 && v > 0 && v !== ans && !wrong.includes(v)) wrong.push(v);
        return { ask, ans, wrong, why };
      };
      const rounds = shuffle(['kb', 'dd', 'pg', 'tg', 'dinh', 'day', 'vg', 'slt', 'tcp', 'kb', 'tg', 'tcp']).map(make);
      const slow = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.65 : 1;
      let i = 0, lives = 3, score = 0, balls = [], halt = () => {}, paused = false, open = false;
      c.board.innerHTML = '<div class="g-sky"></div>';
      const sky = c.board.firstChild;
      const hud = () => c.hud({ 'Question': `${Math.min(i + 1, rounds.length)}/${rounds.length}`, 'Score': Math.round(score), 'Hearts': '♥'.repeat(lives) || '0' });
      const finish = () => c.end(score, lives ? 'You completed all 12 questions.' : `You ran out of hearts at question ${i + 1}.`);
      const settle = (msg, kind, ms) => {
        open = false; halt(); c.say(msg, kind); hud();
        balls.forEach(x => { x.el.disabled = true; if (x.v === rounds[i].ans) x.el.classList.add('ok'); });
        c.after(ms, () => { if (!lives || i === rounds.length - 1) return finish(); i++; ask(); });
      };
      const ask = () => {
        const r = rounds[i]; hud(); c.task(`${r.ask} …`); c.say(''); paused = false; open = true;
        const lanes = shuffle([0, 1, 2, 3]);
        balls = shuffle([r.ans, ...r.wrong]).map((v, k) => {
          const el = document.createElement('button'); el.type = 'button'; el.className = 'g-bubble'; el.style.left = `${12.5 + 25 * lanes[k]}%`; el.innerHTML = rich(`${v}°`);
          const ball = { el, v, y: -rnd(0, 70) };
          el.style.transform = `translate(-50%, ${ball.y}px)`;
          el.onclick = () => {
            if (!open || paused) return;
            if (v === r.ans) { score += 100 / rounds.length; settle(`Correct: ${r.why}.`, 'good', 1100); }
            else { lives--; el.disabled = true; el.classList.add('no'); hud(); if (!lives) settle(`Not correct. ${r.why}.`, 'bad', 2400); else c.say('Not correct, choose again.', 'bad'); }
          };
          return ball;
        });
        sky.replaceChildren(...balls.map(x => x.el));
        const speed = (34 + i * 2.5) * slow;
        halt = c.frames(dt => {
          if (paused || !open) return true;
          for (const x of balls) {
            x.y += speed * dt; x.el.style.transform = `translate(-50%, ${x.y}px)`;
            if (x.v === r.ans && x.y > sky.clientHeight - x.el.offsetHeight) { lives--; settle(`The bubble hit the ground. ${r.why}.`, 'bad', 2400); return false; }
          }
          return true;
        });
        c.acts(['Pause', e => { paused = !paused; e.currentTarget.textContent = paused ? 'Resume' : 'Pause'; }]);
      };
      hud(); c.task('Ready?'); c.acts(['Start', ask, true]);
    }
  });

  /* ================= 3. Thám tử cặp góc ================= */
  Games.add({
    id: 'tham-tu-goc', name: 'Angle pair detective', topic: 'Lessons 9 · 10', lesson: 'c3-b9',
    desc: '60 seconds to hunt alternate, corresponding and co-interior angles.',
    how: 'Given a // b, line c meets a at A and b at B. Tap the angle asked for (the red angle is given). Correct: 8 points; wrong: −4. You have 60 seconds.',
    icon: '<path d="M10 20H150M10 50H150M55 66L105 4" class="gl"/><path d="M92 20A14 14 0 0 1 101 9L92 20Z" class="gsec-src"/><path d="M68 50A14 14 0 0 1 77 39L68 50Z" class="gsec-ok"/>',
    start(c) {
      const inner = { A: [3, 4], B: [1, 2] }, SLT = { A3: 'B1', A4: 'B2', B1: 'A3', B2: 'A4' }, TCP = { A3: 'B2', A4: 'B1', B2: 'A3', B1: 'A4' };
      const name = k => `^${k[0]}${SUB[k[1]]}`, other = v => v === 'A' ? 'B' : 'A', turn = (i, d) => (i - 1 + d + 4) % 4 + 1;
      let theta = 60, rho = 0, q = null, left = 60, score = 0, right = 0, wrong = 0, open = false;
      c.board.innerHTML = svg(480, 360, 'Two parallel lines cut by a third line');
      const el = c.board.firstChild;
      const size = i => i % 2 ? theta : 180 - theta;
      const question = () => {
        const v = pick(['A', 'B']), i = rnd(1, 4), k = v + i, inside = pick(['A3', 'A4', 'B1', 'B2']);
        return pick([
          () => ({ src: inside, ok: [SLT[inside]], q: `Tap the alternate interior angle of ${name(inside)}.` }),
          () => ({ src: inside, ok: [TCP[inside]], q: `Tap the co-interior angle of ${name(inside)}.` }),
          () => ({ src: k, ok: [other(v) + i], q: `Tap the corresponding angle of ${name(k)}.` }),
          () => ({ src: k, ok: [v + turn(i, 2)], q: `Tap the vertical angle of ${name(k)}.` }),
          () => ({ src: k, ok: [v + turn(i, 1), v + turn(i, -1)], q: `Tap an angle adjacent supplementary to ${name(k)}.` }),
          () => { const want = pick([size(i), 180 - size(i)]), w = other(v); return { src: k, ok: [1, 2, 3, 4].filter(j => size(j) === want).map(j => w + j), q: `Given ${name(k)} = ${size(i)}°. Tap an angle at vertex ${w} that measures ${want}°.` }; }
        ])();
      };
      const draw = () => {
        const O = [240, 180], cos = Math.cos(rho * Math.PI / 180), sin = Math.sin(rho * Math.PI / 180);
        const at = (x, y) => [O[0] + x * cos - y * sin, O[1] - (x * sin + y * cos)];
        const t = theta * Math.PI / 180, dx = 65 / Math.tan(t), u = [Math.cos(t), Math.sin(t)];
        const P = { A: at(dx, 65), B: at(-dx, -65) };
        const top = at(dx + 88 * u[0], 65 + 88 * u[1]), bottom = at(-dx - 88 * u[0], -65 - 88 * u[1]);
        let h = line(at(-190, 65), at(190, 65)) + line(at(-190, -65), at(190, -65)) + line(top, bottom);
        const spans = { 1: [0, theta], 2: [theta, 180], 3: [180, 180 + theta], 4: [180 + theta, 360] };
        for (const v of ['A', 'B']) for (const i of [1, 2, 3, 4]) {
          const [a, b] = spans[i], k = v + i, mid = (a + b) / 2 + rho;
          h += `<path d="${sector(P[v], 52, a + rho, b + rho)}" class="gsec${k === q.src ? ' src' : ''}" data-k="${k}" tabindex="0" role="button" aria-label="Angle ${k}"/>` + text(polar(P[v], 34, mid), i, 'gsmall');
        }
        h += dot(P.A) + dot(P.B) + text(polar(P.A, 67, (theta + 180) / 2 + rho), 'A', 'v') + text(polar(P.B, 67, (360 + 180 + theta) / 2 + rho), 'B', 'v');
        h += text(at(206, 65), 'a', 'v') + text(at(206, -65), 'b', 'v') + text(at(dx + 103 * u[0], 65 + 103 * u[1]), 'c', 'v');
        el.innerHTML = h;
      };
      const next = () => {
        theta = pick([rnd(50, 72), rnd(108, 130)]); rho = pick([0, rnd(-20, 20), rnd(160, 200)]); q = question(); open = true;
        c.task(q.q); draw();
      };
      const hud = () => c.hud({ 'Time': `${left} s`, 'Correct': right, 'Score': score });
      const tap = k => {
        if (!open || !k || k === q.src) return;
        open = false;
        const good = q.ok.includes(k);
        el.querySelector(`[data-k="${k}"]`).classList.add(good ? 'ok' : 'no');
        if (good) { right++; score = Math.min(100, score + 8); c.say('Correct!', 'good'); }
        else { wrong++; score = Math.max(0, score - 4); q.ok.forEach(x => el.querySelector(`[data-k="${x}"]`).classList.add('ok')); c.say(`The right angle is ${q.ok.map(name).join(' or ')} (shown in teal).`, 'bad'); }
        hud(); c.after(good ? 500 : 1700, () => { c.say(''); next(); });
      };
      el.onclick = e => tap(e.target.dataset.k);
      el.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.k) { e.preventDefault(); tap(e.target.dataset.k); } };
      hud(); c.task('Recall: where are alternate interior, corresponding and co-interior angles? Press “Start” when ready.');
      c.acts(['Start', () => {
        c.acts(); next();
        c.every(1000, () => { left--; hud(); if (left <= 0) c.end(score, `You answered ${right} correctly and ${wrong} wrongly.`); });
      }, true]);
    }
  });

  /* ================= 4. Lắp chứng minh ================= */
  const PROOFS = [
    {
      t: 'Vertical angles are equal', gt: '^O₁ and ^O₃ are vertical angles', kl: '^O₁ = ^O₃',
      fig: 'O 80,60 s; _l 10,60; _r 150,60; _u 125,10; _d 35,110; s _l _r; s _u _d; p O; txt 110,47 1; txt 80,35 2; txt 50,73 3',
      steps: [['^O₁ + ^O₂ = 180° (adjacent supplementary).', '^O₃ + ^O₂ = 180° (adjacent supplementary).'], ['Suy ra ^O₁ + ^O₂ = ^O₃ + ^O₂.'], ['Therefore ^O₁ = ^O₃.']],
      traps: [['^O₁ + ^O₃ = 180° (adjacent supplementary).', '^O₁ and ^O₃ are vertical, not adjacent supplementary.']]
    },
    {
      t: 'The angles of a triangle add up to 180°', gt: 'ΔABC', kl: '^A + ^B + ^C = 180°',
      fig: 'x 10,20 w; y 160,20 e; A 80,20 n; B 25,100 sw; C 150,100 se; s A B C A; d x y; a x A B; a C B A; aa y A C; aa B C A',
      steps: [['Draw line xy // BC through A.'], ['^xAB = ^B (alternate interior angles).', '^yAC = ^C (alternate interior angles).'], ['^xAB + ^BAC + ^yAC = ^xAy = 180°.'], ['Therefore ^A + ^B + ^C = 180°.']],
      traps: [['^xAB = ^C (alternate interior angles).', 'The alternate angle of ^xAB is angle B, because the transversal is AB.']]
    },
    {
      t: 'The base angles of an isosceles triangle are equal', gt: 'ΔABC, AB = AC', kl: '^B = ^C',
      fig: 'A 80,15 n; B 30,105 sw; C 130,105 se; D 80,105 s; s A B C A; d A D; t A B 1; t A C 1; a B A D; a D A C',
      steps: [['Draw the bisector AD of angle A (D on BC).'], ['AB = AC (given).', '^BAD = ^CAD (AD is the bisector).', 'AD is a common side.'], ['Hence ΔABD = ΔACD (SAS).'], ['So ^B = ^C (corresponding angles).']],
      traps: [['BD = CD (given).', 'BD = CD is not given.'], ['Hence ΔABD = ΔACD (SSS).', 'BD = CD is not yet known, so SSS cannot be used.']]
    },
    {
      t: 'A point on the perpendicular bisector is equidistant from the endpoints', gt: 'd is the perpendicular bisector of AB, M on d', kl: 'MA = MB',
      fig: 'A 20,95 w; B 140,95 e; I 80,95 sw; M 80,28 ne; _t 80,6; _b 80,118; s _t _b; s A B; s M A; s M B; r M I B; t A I 1; t I B 1; p M; txt 91,10 d',
      steps: [['Let I be the intersection of d and AB.'], ['IA = IB (d passes through the midpoint of AB).', '^MIA = ^MIB = 90° (d is perpendicular to AB).', 'MI is a common side.'], ['Hence ΔMIA = ΔMIB (SAS).'], ['Suy ra MA = MB.']],
      traps: [['MA = MB (given).', 'This is what we must prove, not a given.']]
    },
    {
      t: 'Two lines perpendicular to the same line are parallel', gt: 'a ⊥ c, b ⊥ c', kl: 'a // b',
      fig: '_a1 10,40; _a2 150,40; _b1 10,90; _b2 150,90; _c1 60,8; _c2 60,122; A 60,40 nw; B 60,90 nw; s _a1 _a2; s _b1 _b2; s _c1 _c2; r _a2 A _c1; r _a2 B _c1; txt 74,28 1; txt 74,78 1; txt 162,40 a; txt 162,90 b; txt 71,12 c',
      steps: [['a ⊥ c at A, so ^A₁ = 90°.', 'b ⊥ c at B, so ^B₁ = 90°.'], ['Suy ra ^A₁ = ^B₁.'], ['^A₁ and ^B₁ are corresponding angles.'], ['Therefore a // b (test for parallel lines).']],
      traps: [['^A₁ and ^B₁ are vertical angles.', 'Vertical angles must share a vertex.'], ['a // b (given).', 'This is what we must prove.']]
    },
    {
      t: 'The median to the base of an isosceles triangle is perpendicular to the base', gt: 'AB = AC, M is the midpoint of BC', kl: 'AM ⊥ BC',
      fig: 'A 80,15 n; B 30,105 sw; C 130,105 se; M 80,105 s; s A B C A; s A M; t A B 1; t A C 1; t B M 2; t M C 2',
      steps: [['AB = AC (given).', 'MB = MC (M is the midpoint of BC).', 'AM is a common side.'], ['Hence ΔAMB = ΔAMC (SSS).'], ['Suy ra ^AMB = ^AMC.'], ['And ^AMB + ^AMC = 180° (adjacent supplementary).'], ['Therefore ^AMB = 90°, that is AM ⊥ BC.']],
      traps: [['^AMB = 90° (given).', 'Only M being the midpoint is given.']]
    }
  ];
  Games.add({
    id: 'lap-chung-minh', name: 'Build the proof', topic: 'Lessons 11 · 12 · 16', lesson: 'c3-b11',
    desc: 'Put the steps into a correct proof and avoid the traps.',
    how: 'Tap the steps in the order of the argument. Some steps are wrong. Each theorem is worth 25 points; each wrong pick costs 5. 4 theorems.',
    icon: '<rect x="20" y="6" width="120" height="14" rx="4" class="gbox"/><rect x="20" y="28" width="120" height="14" rx="4" class="gbox"/><rect x="34" y="50" width="120" height="14" rx="4" class="gbox-hi"/><path d="M8 13l4 4 6-8M8 35l4 4 6-8" class="gok"/>',
    start(c) {
      const rounds = shuffle(PROOFS).slice(0, 4);
      let i = 0, score = 0;
      const next = () => {
        const p = rounds[i]; let step = 0, errors = 0, open = p.steps[0].slice();
        c.task(`Theorem: ${p.t}.`); c.say('');
        c.hud({ 'Theorem': `${i + 1}/${rounds.length}`, 'Score': score });
        c.board.innerHTML = `<div class="g-proof"><div class="g-given">${figure(p.fig)}<p><b>GT</b> ${rich(p.gt)}</p><p><b>KL</b> ${rich(p.kl)}</p></div>
          <div><h2>Proof</h2><ol class="g-chain"></ol><p class="g-label">Steps to choose from</p><div class="g-pool"></div></div></div>`;
        c.acts();
        const chain = c.board.querySelector('.g-chain'), pool = c.board.querySelector('.g-pool');
        const all = shuffle([...p.steps.flat().map(s => ({ s })), ...p.traps.map(([s, why]) => ({ s, why }))]);
        pool.replaceChildren(...all.map(({ s, why }) => {
          const b = document.createElement('button'); b.type = 'button'; b.innerHTML = rich(s);
          b.onclick = () => {
            const at = open.indexOf(s);
            if (why === undefined && at >= 0) {
              open.splice(at, 1); b.remove(); chain.insertAdjacentHTML('beforeend', `<li>${rich(s)}</li>`); c.say('Correct step.', 'good');
              if (!open.length) { step++; if (step < p.steps.length) open = p.steps[step].slice(); else done(); }
              return;
            }
            errors++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
            if (why !== undefined) { b.disabled = true; c.say(`This step is wrong: ${why}`, 'bad'); }
            else c.say('Not yet: something it relies on is still missing.', 'bad');
          };
          return b;
        }));
        const done = () => {
          const pts = Math.max(5, 25 - 5 * errors); score += pts;
          pool.querySelectorAll('button').forEach(b => b.disabled = true);
          c.board.querySelector('.g-label').textContent = 'Unused step';
          c.hud({ 'Theorem': `${i + 1}/${rounds.length}`, 'Score': score });
          c.say(`Proof complete. You get ${pts} points.`, 'good');
          c.acts([i < rounds.length - 1 ? 'Next theorem' : 'See results', () => { i++; if (i < rounds.length) next(); else c.end(score, 'Every step of a proof needs a reason: a given, a definition or a known theorem.'); }, true]);
        };
      };
      next();
    }
  });
}
