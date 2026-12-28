/* Tệp sinh tự động bởi i18n/build.mjs từ js/games/bank.js – đừng sửa trực tiếp. */
/* Phần dùng chung cho các trò đấu trường: ngân hàng câu hỏi, âm thanh, bốn lựa chọn, chia đội. */
const Quiz = (() => {
  const { rnd, pick, shuffle, rich, num } = Games.u;

  /* [mức, câu hỏi, đáp án đúng, sai 1, sai 2, sai 3, giải thích] — mức 1 nhận biết, 2 thông hiểu, 3 vận dụng. */
  const BANK = [
    [1, 'Vertical angles are', 'equal', 'supplementary', 'complementary', 'adjacent'],
    [1, 'Two adjacent supplementary angles add up to', '180°', '90°', '360°', '120°'],
    [1, 'The bisector of an angle divides it into', 'two equal angles', 'two supplementary angles', 'two complementary angles', 'three equal angles'],
    [1, 'If a // b, alternate interior angles are', 'equal', 'supplementary', 'complementary', 'adjacent supplementary'],
    [1, 'If a // b, co-interior angles are', 'supplementary', 'equal', 'complementary', 'vertical'],
    [1, 'Through a point not on a line, how many lines are parallel to that line?', 'Exactly one', 'None', 'Exactly two', 'Infinitely many', 'Euclid\'s postulate.'],
    [1, 'Two distinct lines both perpendicular to a third line are', 'parallel to each other', 'perpendicular to each other', 'intersecting', 'the same line'],
    [1, 'The angles of a triangle add up to', '180°', '90°', '360°', '270°'],
    [1, 'A triangle with three equal sides is called', 'an equilateral triangle', 'a right triangle', 'an obtuse triangle', 'an isosceles right triangle'],
    [1, 'Each angle of an equilateral triangle is', '60°', '45°', '90°', '30°'],
    [1, 'In an isosceles triangle, the two base angles are', 'equal', 'supplementary', 'complementary', 'both 90°'],
    [1, 'The perpendicular bisector of segment AB is the line', 'perpendicular to AB at its midpoint', 'through A and perpendicular to AB', 'parallel to AB', 'through the midpoint of AB in any direction'],
    [1, 'In a right triangle, the longest side is', 'the hypotenuse', 'the shorter leg', 'the longer leg', 'a side opposite an acute angle'],
    [1, 'A median of a triangle joins a vertex to', 'the midpoint of the opposite side', 'the foot of the altitude', 'another vertex', 'the intersection of the three bisectors'],
    [1, 'The point where the three medians meet is the', 'centroid', 'orthocentre', 'midpoint', 'centre of symmetry'],
    [1, 'The point where the three altitudes meet is the', 'orthocentre', 'centroid', 'midpoint', 'centre of symmetry'],
    [1, 'The point equidistant from the three vertices is where which three lines meet?', 'perpendicular bisectors', 'medians', 'angle bisectors', 'cao'],
    [1, 'The point inside a triangle equidistant from the three sides is where which three lines meet?', 'angle bisectors', 'medians', 'perpendicular bisectors', 'cao'],
    [1, 'How many vertices does a cuboid have?', '8', '6', '12', '4'],
    [1, 'How many edges does a cuboid have?', '12', '8', '6', '10'],
    [1, 'The faces of a cube are', '6 equal squares', '4 squares and 2 rectangles', '6 triangles', '8 squares'],
    [1, 'The volume of a cube of edge a is', 'a³', '4a²', '6a²', '3a'],
    [1, 'The lateral faces of a right prism are', 'rectangles', 'triangles', 'isosceles trapeziums', 'circles'],
    [1, 'How many faces does a right triangular prism have?', '5', '6', '3', '4'],
    [1, 'A theorem is usually stated in the form', 'If … then …', 'Why …?', 'Draw …', 'Given … calculate …'],
    [1, 'In a theorem “If … then …”, the part between “If” and “then” is the', 'hypothesis', 'conclusion', 'proof', 'postulate'],
    [1, 'The shortest segment from an outside point to a line is', 'the perpendicular segment', 'any oblique segment', 'the median', 'a parallel segment'],
    [1, 'In a triangle, opposite the larger angle is', 'the longer side', 'the shorter side', 'an equal side', 'the smaller vertex'],

    [2, 'ΔABC = ΔDEF and AB = 5 cm. Which side is certainly 5 cm?', 'DE', 'EF', 'DF', 'BC', 'AB and DE are corresponding sides.'],
    [2, 'ΔMNP = ΔQRS and ^N = 80°. Which angle is certainly 80°?', '^R', '^Q', '^S', '^M', 'N and R are corresponding vertices.'],
    [2, 'M is on the perpendicular bisector of AB and MA = 6 cm. MB equals', '6 cm', '3 cm', '12 cm', '9 cm', 'A point on the perpendicular bisector is equidistant from A and B.'],
    [2, 'Which set of three lengths can be the sides of a triangle?', '3 cm, 4 cm, 5 cm', '2 cm, 3 cm, 6 cm', '4 cm, 5 cm, 9 cm', '1 cm, 2 cm, 4 cm', 'The two shorter sides must add to more than the longest.'],
    [2, 'ΔABC has ^A = 80°, ^B = 60°. The longest side is', 'BC', 'AB', 'AC', 'cannot be determined', 'The side opposite the largest angle ^A is BC.'],
    [2, 'ΔABC has AB = 3 cm, BC = 5 cm, AC = 4 cm. The largest angle is', '^A', '^B', '^C', 'three equal angles', 'The angle opposite the longest side BC is ^A.'],
    [2, 'The total surface area of a cube of edge 3 cm is', '54 cm²', '27 cm²', '36 cm²', '9 cm²', '6 · 3 · 3 = 54.'],
    [2, 'A right triangular prism has base perimeter 12 cm and height 7 cm. Its lateral surface area is', '84 cm²', '19 cm²', '42 cm²', '168 cm²', 'Base perimeter times height.'],
    [2, 'A cube of volume 125 cm³ has edge', '5 cm', '25 cm', '15 cm', '41 cm', '5 · 5 · 5 = 125.'],

    [3, 'Of two adjacent supplementary angles, one is twice the other. The larger is', '120°', '90°', '60°', '150°', 'Split 180° into 3 parts; the larger angle takes 2.'],
    [3, 'ΔABC has ^C = 60° and ^A is twice ^B. ^A measures', '80°', '40°', '60°', '90°', '^A + ^B = 120°, and ^A takes 2 of 3 parts.'],
    [3, 'The bisectors of two adjacent supplementary angles make an angle of', '90°', '180°', '45°', '60°', 'Half the sum of the two adjacent supplementary angles.'],
    [3, 'Two adjacent supplementary angles differ by 40°. The smaller is', '70°', '110°', '40°', '80°', '(180° − 40°) : 2 = 70°.'],
    [3, 'An isosceles triangle has one angle of 100°. The other two are', '40° and 40°', '50° and 30°', '80° and 80°', '45° and 35°', 'The obtuse angle must be the apex angle.'],
    [3, 'An isosceles triangle has sides 3 cm and 7 cm. Its perimeter is', '17 cm', '13 cm', '10 cm', '21 cm', 'The third side must be 7 cm because 3 + 3 < 7.'],
    [3, 'G is the centroid of ΔABC, AM a median. The ratio GM : AG is', '1 : 2', '2 : 1', '1 : 3', '2 : 3'],
    [3, 'The orthocentre of a right triangle is', 'the right-angle vertex', 'the midpoint of the hypotenuse', 'a point outside the triangle', 'centroid', 'The two legs are also two altitudes.'],
    [3, 'In an obtuse triangle, the perpendicular bisectors lie meeting', 'outside the triangle', 'inside the triangle', 'on the longest side', 'at the obtuse vertex'],
    [3, 'Triangles ABC and DEF have AB = DE, AC = DF. Which extra condition gives congruence by SAS?', '^A = ^D', '^B = ^E', '^C = ^F', '^B = ^F', 'The angle must be between the two sides.'],
    [3, 'Triangles ABC and DEF have BC = EF, ^B = ^E. Which extra condition gives congruence by ASA?', '^C = ^F', '^A = ^D', 'AB = DE', 'AC = DF', 'The two angles must be on side BC.'],
    [3, 'ΔABC is isosceles at A, M is the midpoint of BC. Which statement is NOT necessarily true?', 'AM = BC', 'AM ⊥ BC', 'AM is the bisector of ^A', 'ΔABM = ΔACM'],
    [3, 'If the edge of a cube doubles, its volume becomes', '8 times', '2 times', '4 times', '6 times', '2 · 2 · 2 = 8.'],
    [3, 'A right prism has a right-triangle base with legs 3 cm and 4 cm; height 10 cm. Its volume is', '60 cm³', '120 cm³', '70 cm³', '30 cm³', 'Base area 6 cm² times height 10 cm.'],
    [3, 'A right prism has a triangular base with sides 3 cm, 4 cm, 5 cm; height 10 cm. Its lateral surface area is', '120 cm²', '60 cm²', '132 cm²', '150 cm²', '(3 + 4 + 5) · 10 = 120.'],
    [3, 'A cuboid tank 2 m long, 1 m wide and 1.5 m high, full, holds how many litres of water?', '3000 litres', '300 litres', '4500 litres', '30000 litres', 'Volume 3 m³, and each cubic metre is 1000 litres.'],
    [3, 'ΔABC is right-angled at B, D is between B and C. Which is correct?', 'AB < AD < AC', 'AD < AB < AC', 'AC < AD < AB', 'AB < AC < AD', 'The oblique segment with the longer projection is longer.']
  ];

  /* Câu tính toán sinh số mới mỗi lần. */
  const fill = (ans, traps, step) => {
    const out = [];
    for (const v of shuffle(traps)) if (out.length < 3 && v > 0 && v !== ans && !out.includes(v)) out.push(v);
    for (let k = 1; out.length < 3; k++) for (const v of [ans + k * step, ans - k * step]) if (out.length < 3 && v > 0 && !out.includes(v)) out.push(v);
    return out;
  };
  const q = (level, ask, ans, traps, why, unit = '°', step = 10) => [level, ask, `${num(ans)}${unit}`, ...fill(ans, traps, step).map(v => `${num(v)}${unit}`), why];
  const box = () => [rnd(3, 9), rnd(2, 6), rnd(2, 7)];
  const GEN = {
    2: [
      () => { const x = rnd(25, 155); return q(2, `^xOy = ${x}°. The angle adjacent supplementary to ^xOy is`, 180 - x, [x, Math.abs(90 - x), 360 - x], `180° − ${x}° = ${180 - x}°.`); },
      () => { const x = rnd(25, 155); return q(2, `Two intersecting lines form an angle of ${x}°. Its vertical angle is`, x, [180 - x, Math.abs(90 - x), 2 * x], 'Vertical angles are equal.'); },
      () => { const x = 2 * rnd(20, 80); return q(2, `Oz is the bisector of ^xOy = ${x}°. ^xOz measures`, x / 2, [x, 180 - x, 180 - x / 2], `${x}° : 2 = ${x / 2}°.`); },
      () => { const x = rnd(40, 140); return q(2, `a // b, one co-interior angle is ${x}°. The other co-interior angle is`, 180 - x, [x, Math.abs(90 - x), 360 - x], `180° − ${x}° = ${180 - x}°.`); },
      () => { const a = rnd(35, 75), b = rnd(35, 80); return q(2, `ΔABC has ^A = ${a}°, ^B = ${b}°. ^C measures`, 180 - a - b, [a + b, 180 - a, 180 - b], `180° − ${a}° − ${b}° = ${180 - a - b}°.`); },
      () => { const t = 2 * rnd(15, 70); return q(2, `ΔABC is isosceles at A with ^A = ${t}°. ^B measures`, (180 - t) / 2, [180 - t, t, t / 2], `(180° − ${t}°) : 2 = ${(180 - t) / 2}°.`); },
      () => { const x = rnd(20, 70); return q(2, `A right triangle has an acute angle of ${x}°. The other acute angle is`, 90 - x, [180 - x, x, 90 + x], `90° − ${x}° = ${90 - x}°.`); },
      () => { const [a, b, c] = box(); return q(2, `The volume of a cuboid of length ${a} cm, width ${b} cm, cao ${c} cm is`, a * b * c, [2 * (a + b) * c, a * b + c, 2 * (a * b + b * c + c * a)], `${a} · ${b} · ${c} = ${a * b * c}.`, ' cm³'); },
      () => { const [a, b, c] = box(); return q(2, `The lateral area of a cuboid of length ${a} cm, width ${b} cm, cao ${c} cm is`, 2 * (a + b) * c, [a * b * c, 2 * (a * b + b * c + c * a), (a + b) * c], `2 · (${a} + ${b}) · ${c} = ${2 * (a + b) * c}.`, ' cm²'); },
      () => { const m = 3 * rnd(2, 8); return q(2, `G is the centroid of ΔABC, median AM = ${m} cm. AG is`, 2 * m / 3, [m / 3, m / 2, m], `AG = 2/3 · ${m} = ${2 * m / 3}.`, ' cm', 1); }
    ],
    3: [
      () => { const a = rnd(35, 75), b = rnd(40, 80); return q(3, `ΔABC has ^A = ${a}°, ^B = ${b}°. The exterior angle at C is`, a + b, [180 - a - b, 180 - a, 180 - b], `An exterior angle equals the sum of the two non-adjacent interior angles: ${a}° + ${b}° = ${a + b}°.`); },
      () => { const x = rnd(3, 7), y = x + rnd(2, 5), c = rnd(y - x + 1, x + y - 1); return [3, `Two sides of a triangle are ${x} cm and ${y} cm. The third side could be`, `${c} cm`, `${y - x} cm`, `${x + y} cm`, `${x + y + rnd(1, 3)} cm`, `The third side is greater than ${y - x} cm and less than ${x + y} cm.`]; },
      () => { const x = rnd(3, 7), y = x + rnd(1, 4), n = 2 * x - 1; return q(3, `Two sides of a triangle are ${x} cm and ${y} cm. How many whole-number values (in cm) can the third side take?`, n, [2 * x, 2 * x + 1, x, y], `From ${y - x + 1} to ${x + y - 1}: there are ${n} values.`, '', 1); },
      () => { const [a, b, c] = box(); return q(3, `A cuboid has a base ${a} cm × ${b} cm and volume ${a * b * c} cm³. Its height is`, c, [a, b, a + b], `${a * b * c} : (${a} · ${b}) = ${c}.`, ' cm', 1); }
    ]
  };

  /* Trộn đáp án. */
  const make = ([level, ask, right, w1, w2, w3, why]) => { const opts = shuffle([right, w1, w2, w3]); return { level, q: ask, opts, ans: opts.indexOf(right), why: why || '' }; };
  /* Trả về hàm rút câu theo mức, không lặp trong một ván; xen câu tính toán. */
  function deck() {
    const used = new Set();
    return level => {
      const fresh = BANK.filter(x => x[0] === level && !used.has(x[1]));
      for (let tries = 0; tries < 30; tries++) {
        const fromGen = GEN[level] && (Math.random() < 0.45 || !fresh.length), item = fromGen ? pick(GEN[level])() : pick(fresh.length ? fresh : BANK.filter(x => x[0] === level));
        if (!used.has(item[1])) { used.add(item[1]); return make(item); }
      }
      return make(pick(BANK.filter(x => x[0] === level)));
    };
  }

  /* ---- Âm thanh tự tạo ---- */
  let audio = null, muted = false;
  try { muted = localStorage.getItem('hh7.mute') === '1'; } catch { /* trình duyệt chặn */ }
  const TUNES = {
    ok: [[660, 0, 0.12], [880, 0.1, 0.2]], no: [[220, 0, 0.22, 'sawtooth'], [156, 0.18, 0.35, 'sawtooth']], tick: [[1100, 0, 0.04, 'square', 0.05]],
    pick: [[520, 0, 0.07, 'triangle']], hit: [[180, 0, 0.1, 'square'], [360, 0.05, 0.12, 'square']], win: [[523, 0, 0.14], [659, 0.14, 0.14], [784, 0.28, 0.14], [1047, 0.42, 0.45]],
    bell: [[1568, 0, 1.6, 'triangle', 0.2], [1175, 0.02, 1.4], [2349, 0.01, 0.8, 'sine', 0.05], [1568, 0.5, 1.6, 'triangle', 0.14]]
  };
  function sound(name) {
    if (muted) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      for (const [f, at, len, type = 'sine', vol = 0.12] of TUNES[name]) {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
      }
    } catch { /* máy không phát được âm thanh */ }
  }
  function muteButton() {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'g-mute';
    const label = () => { b.textContent = muted ? 'Sound: off' : 'Sound: on'; b.setAttribute('aria-pressed', !muted); };
    b.onclick = () => { muted = !muted; try { localStorage.setItem('hh7.mute', muted ? '1' : '0'); } catch { /* trình duyệt chặn */ } label(); };
    label(); return b;
  }

  /* ---- Bốn lựa chọn A B C D, chọn được bằng phím 1–4 hoặc A–D ---- */
  function options(c, box2, item, choose) {
    box2.innerHTML = `<div class="q-opts">${item.opts.map((o, i) => `<button type="button" data-i="${i}"><i>${'ABCD'[i]}</i><span>${rich(o)}</span></button>`).join('')}</div>`;
    const list = [...box2.querySelectorAll('button')];
    let open = true;
    const tap = i => { if (open && !list[i].disabled && !list[i].classList.contains('gone')) choose(i); };
    list.forEach((b, i) => b.onclick = () => tap(i));
    c.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || !list[0].isConnected) return;
      const i = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
      if (e.key.length === 1 && i >= 0) tap(i);
    });
    return {
      list,
      lock: () => { open = false; list.forEach(b => b.disabled = true); },
      /* Tô đáp án đúng; chosen là ô đã chọn (nếu sai tô đỏ). */
      reveal: chosen => { open = false; list.forEach((b, i) => { b.disabled = true; b.classList.remove('sel'); if (i === item.ans) b.classList.add('ok'); else if (i === chosen) b.classList.add('no'); }); },
      hide: i => { list[i].classList.add('gone'); list[i].disabled = true; }
    };
  }

  /* ---- Đồng hồ đếm ngược ---- */
  function clock(c, el, seconds, onEnd) {
    let left = seconds, end = () => {};
    const paint = () => { el.style.setProperty('--p', left / seconds); el.textContent = left; el.classList.toggle('low', left <= 5); };
    paint();
    end = c.every(1000, () => { left--; paint(); if (left <= 5 && left > 0) sound('tick'); if (left <= 0) { end(); onEnd(); } });
    return { stop: () => end(), left: () => left };
  }

  /* ---- Chọn số đội ---- */
  function teams(c, choices, start) {
    c.task('Choose how to play.');
    c.board.innerHTML = `<div class="g-setup"><div class="g-choices" role="group" aria-label="Number of teams">${choices.map(([n, label], i) => `<button type="button" data-n="${n}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div><div class="g-names"></div></div>`;
    let n = choices[0][0];
    const names = c.board.querySelector('.g-names');
    const draw = () => { names.innerHTML = n > 1 ? Array.from({ length: n }, (_, i) => `<label class="t${i}">Team name ${i + 1}<input type="text" maxlength="16" value="Team ${i + 1}"></label>`).join('') : ''; };
    c.board.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; c.board.querySelectorAll('[data-n]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    draw();
    c.acts(['Start', () => c.begin() || start(n, n > 1 ? [...names.querySelectorAll('input')].map((x, i) => x.value.trim() || `Team ${i + 1}`) : ['Me']), true]);
  }

  return { deck, make, sound, muteButton, options, clock, teams, BANK, GEN };
})();
