/* Tệp sinh tự động bởi i18n/build.mjs từ js/games/tamgiac.js – đừng sửa trực tiếp. */
/* Bốn trò về tam giác: bằng nhau, điểm đặc biệt, ghi nhớ, bất đẳng thức. */
{
  const { rnd, pick, shuffle, num, dist, polar, xy, line, text, dot, svg, pointer, rich } = Games.u;
  const add = (p, q) => [p[0] + q[0], p[1] + q[1]], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], mul = (p, k) => [p[0] * k, p[1] * k];
  const unit = (p, q) => { const d = sub(q, p), l = Math.hypot(...d) || 1; return [d[0] / l, d[1] / l]; };
  const mid = (p, q) => mul(add(p, q), 0.5);
  const angle = (o, p, q) => { const u = unit(o, p), v = unit(o, q); return Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) * 180 / Math.PI; };
  /* Kí hiệu trên hình: vạch bằng nhau, cung góc, góc vuông. */
  const ticks = (p, q, n) => { const u = unit(p, q), v = [-u[1], u[0]], m = mid(p, q); let h = ''; for (let i = 0; i < n; i++) { const o = add(m, mul(u, (i - (n - 1) / 2) * 6)); h += line(add(o, mul(v, 7)), sub(o, mul(v, 7)), 'gmark'); } return h; };
  const arcs = (o, p, q, n) => { const u = unit(o, p), v = unit(o, q); let h = ''; for (let i = 0; i < n; i++) { const r = 20 + i * 5; h += `<path d="M${xy(add(o, mul(u, r)))}A${r} ${r} 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${xy(add(o, mul(v, r)))}" class="gacc"/>`; } return h; };
  const square = (o, p, q, s = 13) => { const u = mul(unit(o, p), s), v = mul(unit(o, q), s); return `<path d="M${xy(add(o, u))}L${xy(add(add(o, u), v))}L${xy(add(o, v))}" class="gacc"/>`; };

  /* ================= 5. Trạm phân loại ================= */
  const CASES = ['c.c.c', 'c.g.c', 'g.c.g', 'Hypotenuse – acute angle', 'Hypotenuse – leg', 'Not necessarily congruent'];
  /* Tam giác ABC theo toạ độ toán: góc B, góc C và cạnh BC. */
  const byAngles = (B, C, a = 6) => { const c = a * Math.sin(C * Math.PI / 180) / Math.sin((B + C) * Math.PI / 180); return [[c * Math.cos(B * Math.PI / 180), c * Math.sin(B * Math.PI / 180)], [0, 0], [a, 0]]; };
  const scalene = () => { let B, C; do { B = rnd(40, 75); C = rnd(35, 70); } while (Math.abs(B - C) < 10 || Math.abs(180 - B - C - B) < 8 || 180 - B - C < 45 || 180 - B - C > 95); return byAngles(B, C); };
  const rightTri = () => { const p = pick([6, 6.5, 7]), q = pick([3.5, 4, 4.5]); return [[0, 0], [p, 0], [0, q]]; };
  const make = kind => {
    const L = 'ABC';
    if (kind === 'ccc') { const t = scalene(); return { t1: t, t2: t, marks: [['t', 0, 1, 1], ['t', 1, 2, 2], ['t', 2, 0, 3]], ans: 0, why: 'Three pairs of corresponding sides are equal.' }; }
    if (kind === 'cgc') { const t = scalene(), v = rnd(0, 2), a = (v + 1) % 3, b = (v + 2) % 3; return { t1: t, t2: t, marks: [['t', v, a, 1], ['t', v, b, 2], ['a', v, 1]], ans: 1, why: `Two sides and angle ${L[v]} between them are correspondingly equal.` }; }
    if (kind === 'gcg') { const t = scalene(), e = rnd(0, 2), a = e, b = (e + 1) % 3; return { t1: t, t2: t, marks: [['t', a, b, 1], ['a', a, 1], ['a', b, 2]], ans: 2, why: `Side ${L[a]}${L[b]} and the two angles on it are correspondingly equal.` }; }
    if (kind === 'chgn') { const t = rightTri(); return { t1: t, t2: t, marks: [['r', 0], ['t', 1, 2, 1], ['a', 1, 1]], ans: 3, why: 'Two right triangles with equal hypotenuse and acute angle.' }; }
    if (kind === 'chcgv') { const t = rightTri(); return { t1: t, t2: t, marks: [['r', 0], ['t', 1, 2, 1], ['t', 0, 1, 2]], ans: 4, why: 'Two right triangles with equal hypotenuse and one leg.' }; }
    if (kind === 'ssa') {
      const B = rnd(33, 40) * Math.PI / 180, c = 6, b = c * (Math.sin(B) + (1 - Math.sin(B)) * 0.5), A = [c * Math.cos(B), c * Math.sin(B)], h = Math.sqrt(b * b - A[1] * A[1]);
      return { t1: [A, [0, 0], [A[0] + h, 0]], t2: [A, [0, 0], [A[0] - h, 0]], marks: [['t', 0, 1, 1], ['t', 0, 2, 2], ['a', 1, 1]], ans: 5, why: 'The marked angle is not between the two sides. The figure shows two different triangles.' };
    }
    if (kind === 'aaa') { const t = scalene(); return { t1: t, t2: t.map(p => mul(p, 0.66)), marks: [['a', 0, 1], ['a', 1, 2], ['a', 2, 3]], ans: 5, why: 'Three equal angles give the same shape only; the sizes can differ.' }; }
    const A = rnd(55, 70), c = 6, b = 4.5, tri = a => [[0, 0], [c, 0], [b * Math.cos(a * Math.PI / 180), b * Math.sin(a * Math.PI / 180)]];
    return { t1: tri(A), t2: tri(A + 40), marks: [['t', 0, 1, 1], ['t', 0, 2, 2]], ans: 5, why: 'Only two sides are equal; the included angle and third side may differ.' };
  };
  /* Đặt hai tam giác vào hai nửa khung với cùng tỉ lệ; tam giác thứ hai được xoay, lật. */
  const layout = k => {
    const turn = pick([0, rnd(-30, 30), rnd(150, 210)]) * Math.PI / 180, flip = pick([1, -1]);
    const move = (t, a, f) => t.map(([x, y]) => [(x * f) * Math.cos(a) - y * Math.sin(a), (x * f) * Math.sin(a) + y * Math.cos(a)]);
    const t1 = move(k.t1, 0, 1), t2 = move(k.t2, turn, flip);
    const box = t => [Math.max(...t.map(p => p[0])) - Math.min(...t.map(p => p[0])), Math.max(...t.map(p => p[1])) - Math.min(...t.map(p => p[1]))];
    const s = Math.min(...[t1, t2].map(t => { const [w, h] = box(t); return Math.min(180 / w, 170 / h); }));
    return [t1, t2].map((t, i) => {
      const cx = (Math.max(...t.map(p => p[0])) + Math.min(...t.map(p => p[0]))) / 2, cy = (Math.max(...t.map(p => p[1])) + Math.min(...t.map(p => p[1]))) / 2;
      return t.map(([x, y]) => [120 + 240 * i + (x - cx) * s, 120 - (y - cy) * s]);
    });
  };
  const triangle = (t, names, marks, cls) => {
    const g = mul(add(add(t[0], t[1]), t[2]), 1 / 3);
    let h = `<path d="M${t.map(xy).join('L')}Z" class="${cls}"/>`;
    for (const m of marks) {
      if (m[0] === 't') h += ticks(t[m[1]], t[m[2]], m[3]);
      else { const o = t[m[1]], p = t[(m[1] + 1) % 3], q = t[(m[1] + 2) % 3]; h += m[0] === 'r' ? square(o, p, q) : arcs(o, p, q, m[2]); }
    }
    return h + t.map((p, i) => text(add(p, mul(unit(g, p), 15)), names[i], 'v')).join('');
  };
  Games.add({
    id: 'tram-phan-loai', name: 'Sorting station', topic: 'Lessons 13 · 14 · 15', lesson: 'c4-b14',
    desc: 'Read the marks on two triangles and choose the right congruence case.',
    how: 'Parts marked the same way are equal. Choose the case that proves the triangles congruent, or “Not necessarily congruent”. 10 pairs.',
    icon: '<path d="M10 58L40 10L68 58Z" class="gface"/><path d="M92 58L122 10L150 58Z" class="gface2"/><path d="M20 31l9 6M131 37l9-6M39 53v10M121 53v10" class="gmark"/>',
    start(c) {
      const rounds = shuffle(['ccc', 'cgc', 'gcg', 'chgn', 'chcgv', 'ssa', 'aaa', 'two', pick(['ccc', 'cgc', 'gcg']), pick(['ssa', 'chcgv', 'chgn'])]);
      let i = 0, score = 0;
      const next = () => {
        const k = make(rounds[i]), [a, b] = layout(k);
        c.board.innerHTML = svg(480, 240, 'Two triangles with equal parts marked');
        c.board.firstChild.innerHTML = triangle(a, ['A', 'B', 'C'], k.marks, 'gface') + triangle(b, ['M', 'N', 'P'], k.marks, 'gface2');
        c.hud({ 'Pair': `${i + 1}/${rounds.length}`, 'Score': score });
        c.task('Which station does this pair belong to?'); c.say('');
        const btns = c.acts(...CASES.map((name, j) => [name, () => {
          btns.forEach(x => x.disabled = true);
          const good = j === k.ans; if (good) score += 10;
          btns[k.ans].classList.add('ok'); if (!good) btns[j].classList.add('no');
          c.hud({ 'Pair': `${i + 1}/${rounds.length}`, 'Score': score });
          c.say(`${good ? 'Correct.' : 'Not correct.'} ${k.why}${k.ans < 5 ? ` So ΔABC = ΔMNP (${CASES[k.ans].toLowerCase()}).` : ''}`, good ? 'good' : 'bad');
          const more = document.createElement('button'); more.type = 'button'; more.className = 'main'; more.textContent = i < rounds.length - 1 ? 'Next pair' : 'See results';
          more.onclick = () => { i++; if (i < rounds.length) next(); else c.end(score, 'The angle must be between the two sides (SAS) and the two angles must be on the side (ASA).'); };
          btns[0].parentElement.append(more);
        }]));
        btns[0].parentElement.classList.add('g-bins');
      };
      next();
    }
  });

  /* ================= 6. Chọn đất xây làng ================= */
  const cross = (p, d, q, e) => { const t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / (d[0] * e[1] - d[1] * e[0]); return add(p, mul(d, t)); };
  const perp = d => [-d[1], d[0]];
  const foot = (p, a, b) => { const u = unit(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return add(a, mul(u, t)); };
  const circum = (a, b, cc) => cross(mid(a, b), perp(unit(a, b)), mid(b, cc), perp(unit(b, cc)));
  const incenter = (a, b, cc) => { const x = dist(b, cc), y = dist(cc, a), z = dist(a, b); return mul(add(add(mul(a, x), mul(b, y)), mul(cc, z)), 1 / (x + y + z)); };
  const centroid = (a, b, cc) => mul(add(add(a, b), cc), 1 / 3);
  const inside = p => p[0] > 25 && p[0] < 455 && p[1] > 25 && p[1] < 335;
  const house = (p, n) => `<path d="M${p[0] - 9} ${p[1] + 8}V${p[1] - 2}L${p[0]} ${p[1] - 11}L${p[0] + 9} ${p[1] - 2}V${p[1] + 8}Z" class="ghouse"/>` + text([p[0] + 19, p[1] - 8], n, 'v');
  const threeTowns = obtuse => {
    for (;;) {
      const A = [rnd(150, 330), rnd(obtuse ? 120 : 50, obtuse ? 170 : 110)], B = [rnd(50, 150), rnd(200, 260)], C = [rnd(330, 430), rnd(200, 260)];
      const a = [angle(A, B, C), angle(B, C, A), angle(C, A, B)];
      if ((obtuse ? a[0] > 98 && a[0] < 116 : a.every(x => x > 42 && x < 80)) && inside(circum(A, B, C))) return [A, B, C];
    }
  };
  const retry = f => { for (;;) { const r = f(); if (r && inside(r.goal)) return r; } };
  const km = v => `${num(v / 40)} km`;
  const PLOTS = {
    well: () => retry(() => {
      const A = [rnd(70, 180), rnd(60, 160)], B = [rnd(300, 420), rnd(60, 200)], p = [20, rnd(280, 320)], q = [460, p[1] + rnd(-30, 20)];
      const goal = cross(mid(A, B), perp(unit(A, B)), p, unit(p, q));
      return { goal, q: 'Dig a well on line d equidistant from house A and house B.', given: line(p, q, 'groad') + text([452, q[1] - 16], 'd', 'v') + house(A, 'A') + house(B, 'B'), show: line(A, B, 'gl gdash') + line(mid(A, B), goal, 'gok gdash') + square(mid(A, B), B, goal, 10), why: 'Points equidistant from A and B lie on the perpendicular bisector of AB; take its intersection with d.', far: g => `to A is ${km(dist(g, A))}, to B is ${km(dist(g, B))}` };
    }),
    pump: () => retry(() => {
      const p = [20, rnd(230, 330)], q = [460, rnd(230, 330)], A = [rnd(110, 370), rnd(50, 130)], goal = foot(A, p, q);
      return { goal, q: 'Place a pumping station on river d so the pipe to house A is shortest.', given: line(p, q, 'griver') + text([450, q[1] - 18], 'd', 'v') + house(A, 'A'), show: line(A, goal, 'gok gdash') + square(goal, A, q, 11), why: 'The perpendicular is shorter than any oblique segment, so the station is the foot of the perpendicular from A to d.', far: g => `pipe length ${km(dist(g, A))}, shortest is ${km(dist(goal, A))}` };
    }),
    school: (obtuse = false) => {
      const [A, B, C] = threeTowns(obtuse), goal = circum(A, B, C);
      return { goal, q: obtuse ? 'Put a transmitter equidistant from three villages A, B, C.' : 'Build a school equidistant from three villages A, B, C.', given: house(A, 'A') + house(B, 'B') + house(C, 'C'), show: `<path d="M${[A, B, C].map(xy).join('L')}Z" class="gl gdash" fill="none"/>` + [[A, B], [B, C], [C, A]].map(([x, y]) => line(mid(x, y), goal, 'gok gdash')).join(''), why: `A point equidistant from three vertices is the intersection of the three perpendicular bisectors${obtuse ? '; for an obtuse triangle it lies outside' : ''}.`, far: g => `to A, B, C are ${km(dist(g, A))}, ${km(dist(g, B))}, ${km(dist(g, C))}` };
    },
    lamp: () => retry(() => {
      const O = [40, 320], beta = rnd(46, 72), X = polar(O, 420, 6), Y = polar(O, 300, beta), x = rnd(250, 350), p = [x, 20], q = [x + rnd(-45, 45), 340];
      const bis = polar(O, 100, (6 + beta) / 2), goal = cross(O, unit(O, bis), p, unit(p, q));
      const near = g => dist(g, foot(g, O, X)), other = g => dist(g, foot(g, O, Y));
      return { goal, q: 'Put a street lamp on line d equidistant from the two roads Ox and Oy.', given: line(O, X, 'groad') + line(O, Y, 'groad') + line(p, q, 'gl') + text([28, 330], 'O', 'v') + text(polar(O, 435, 6), 'x', 'v') + text(polar(O, 318, beta), 'y', 'v') + text([p[0] + 14, 32], 'd', 'v'), show: line(O, goal, 'gok gdash') + line(goal, foot(goal, O, X), 'gok') + line(goal, foot(goal, O, Y), 'gok'), why: 'Points equidistant from the sides of an angle lie on its bisector; take its intersection with d.', far: g => `to Ox is ${km(near(g))}, to Oy is ${km(other(g))}` };
    }),
    park: () => {
      const [A, B, C] = threeTowns(false), goal = incenter(A, B, C), sides = [[B, C], [C, A], [A, B]];
      return { goal, q: 'Make a car park inside the plot, equidistant from three roads.', given: `<path d="M${[A, B, C].map(xy).join('L')}Z" class="groad" fill="none"/>`, show: [A, B, C].map(v => line(v, goal, 'gl gdash')).join('') + sides.map(([x, y]) => line(goal, foot(goal, x, y), 'gok')).join(''), why: 'A point inside the triangle equidistant from three sides is the intersection of the three angle bisectors.', far: g => `to the three roads are ${sides.map(([x, y]) => km(dist(g, foot(g, x, y)))).join(', ')}` };
    },
    garden: () => {
      const [A, B, C] = threeTowns(false), goal = centroid(A, B, C);
      return { goal, q: 'Place a fountain at the centroid of triangular flower garden ABC.', given: `<path d="M${[A, B, C].map(xy).join('L')}Z" class="gface"/>` + text([A[0], A[1] - 16], 'A', 'v') + text([B[0] - 14, B[1] + 10], 'B', 'v') + text([C[0] + 14, C[1] + 10], 'C', 'v'), show: [[A, B, C], [B, C, A], [C, A, B]].map(([v, x, y]) => line(v, mid(x, y), 'gok gdash') + dot(mid(x, y), 3)).join(''), why: 'The centroid is the intersection of the medians, 2/3 of each median from the vertex.', far: g => `away from the centroid: ${km(dist(g, goal))}` };
    },
    bus: () => retry(() => {
      const A = [rnd(70, 160), rnd(220, 290)], B = [rnd(300, 420), rnd(200, 290)], C = [rnd(140, 340), rnd(50, 100)], m = mid(A, B), d = perp(unit(A, B));
      const goal = foot(C, m, add(m, d));
      if (dist(goal, C) < 70) return null; // đáp án không được nằm sát nhà C
      return { goal, q: 'Place a bus stop equidistant from A and B and as close as possible to house C.', given: house(A, 'A') + house(B, 'B') + house(C, 'C'), show: line(A, B, 'gl gdash') + line(add(m, mul(d, 260)), sub(m, mul(d, 260)), 'gok gdash') + line(C, goal, 'gok') + square(goal, C, m, 10), why: 'The stop is on the perpendicular bisector of AB, at the foot of the perpendicular from C to it.', far: g => `to A and B are ${km(dist(g, A))}, ${km(dist(g, B))}; to C is ${km(dist(g, C))}` };
    })
  };
  Games.add({
    id: 'chon-dat', name: 'Choose the village site', topic: 'Lessons 16 · 32 · 34 · 35', lesson: 'c9-b35',
    desc: 'Plant a flag at the equidistant point, the nearest point or the centroid on the map.',
    how: 'Tap the map to plant a flag (or use arrow keys), adjust if needed, then press “Lock in”. The closer, the higher the score. 8 projects.',
    icon: '<path d="M6 60L154 46" class="groad"/><path d="M22 26V16L30 9L38 16V26ZM122 24V14L130 7L138 14V24Z" class="ghouse"/><path d="M80 53V24L98 31L80 38" class="gred"/><path d="M30 20L80 53L130 18" class="gtick gdash" fill="none"/>',
    start(c) {
      const rounds = shuffle([PLOTS.well, PLOTS.pump, PLOTS.school, PLOTS.lamp, PLOTS.park, PLOTS.garden, PLOTS.bus, () => PLOTS.school(true)]).map(f => f());
      let i = 0, score = 0, pin = null, locked = false;
      c.board.innerHTML = svg(480, 360, 'Map for choosing a location');
      const el = c.board.firstChild; el.tabIndex = 0; el.classList.add('g-map');
      const hud = () => c.hud({ 'Project': `${i + 1}/${rounds.length}`, 'Score': num(score) });
      const flag = p => `<path d="M${p[0]} ${p[1]}v-26l17 7-17 7" class="gred"/>` + dot(p, 4, 'gdot');
      const draw = () => {
        const r = rounds[i];
        el.innerHTML = (locked ? r.show : '') + r.given + (pin ? flag(pin) : '') + (locked ? dot(r.goal, 9, 'ggoal') + dot(r.goal, 3, 'gdot') : '');
      };
      const place = p => {
        if (locked) return;
        pin = [Math.max(4, Math.min(476, p[0])), Math.max(4, Math.min(356, p[1]))]; draw();
        c.acts(['Lock in', submit, true]);
      };
      const submit = () => {
        if (locked || !pin) return; locked = true;
        const r = rounds[i], off = dist(pin, r.goal), pts = 12.5 * Math.max(0, Math.min(1, (56 - off) / 46));
        score += pts; hud(); draw();
        c.say(`${off <= 10 ? 'Exactly right!' : off <= 30 ? 'Fairly close.' : 'Still far.'} ${r.why} Your flag: ${r.far(pin)}. You get ${num(pts)} points.`, off <= 30 ? 'good' : 'bad');
        c.acts([i < rounds.length - 1 ? 'Next project' : 'See results', () => { i++; if (i < rounds.length) next(); else c.end(score, 'Equidistant from two points: perpendicular bisector. From two sides: angle bisector. Nearest to a line: perpendicular.'); }, true]);
      };
      const next = () => { pin = null; locked = false; hud(); c.task(rounds[i].q); c.say(''); c.acts(); draw(); };
      el.onclick = e => place(pointer(el, e));
      el.onkeydown = e => {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (d) { e.preventDefault(); place(add(pin || [240, 180], mul(d, e.shiftKey ? 16 : 4))); }
        else if (e.key === 'Enter') submit();
      };
      next();
    }
  });

  /* ================= 7. Lật thẻ ================= */
  const TRI = 'A 70,12 n; B 15,100 sw; C 145,100 se; s A B C A';
  const PAIRS = [
    ['Median', { fig: `${TRI}; M 80,100 s; s A M; t B M 1; t M C 1` }, 'AM joins vertex A to the midpoint of BC.'],
    ['Altitude', { fig: `${TRI}; H 70,100 s; s A H; r A H C` }, 'AH passes through A and is perpendicular to BC.'],
    ['Angle bisector', { fig: `${TRI}; D 76.5,100 s; s A D; a B A D; a D A C` }, 'AD splits angle A into two equal angles.'],
    ['Perpendicular bisector', { fig: `${TRI}; M 80,100 sw; _t 80,8; _b 80,118; s _t _b; r C M _t; t B M 1; t M C 1` }, 'Perpendicular to BC at its midpoint.'],
    ['Centroid', { fig: `${TRI}; M 80,100 s; N 107.5,56 ne; Q 42.5,56 nw; s A M; s B N; s C Q; G 76.7,70.7 ne; p G` }, 'Intersection of the three medians.'],
    ['Orthocentre', { fig: `${TRI}; D 70,100 s; E 90.3,35.8 ne; F 51.5,41.6 nw; s A D; s B E; s C F; r A D C; r B E C; r C F A; H 70,53.1 sw; p H` }, 'Intersection of the three altitudes.'],
    ['Isosceles triangle', { fig: 'A 80,12 n; B 30,100 sw; C 130,100 se; s A B C A; t A B 1; t A C 1' }, 'Has two equal sides.'],
    ['Equilateral triangle', { fig: 'A 80,13 n; B 30,100 sw; C 130,100 se; s A B C A; t A B 1; t B C 1; t C A 1' }, 'Three equal sides, each angle 60°.'],
    ['Alternate interior angles', { fig: '_a 10,35; _b 150,35; _c 10,90; _d 150,90; _e 45,120; _f 115,5; s _a _b; s _c _d; s _e _f; A 96.7,35; B 63.3,90; a _a A B; a _d B A' }, 'Between the two lines, on opposite sides of the transversal.'],
    ['Corresponding angles', { fig: '_a 10,35; _b 150,35; _c 10,90; _d 150,90; _e 45,120; _f 115,5; s _a _b; s _c _d; s _e _f; A 96.7,35; B 63.3,90; a _b A _f; a _d B A' }, 'In the same position at the two intersections.'],
    ['Vertical angles', { fig: '_a 20,20; _b 140,100; _c 20,100; _d 140,20; O 80,60 s; s _a _b; s _c _d; a _a O _c; a _b O _d' }, 'Each side of one is the opposite ray of a side of the other.'],
    ['Bisector', { fig: 'O 20,100 sw; x 150,100 e; y 110,15 ne; z 145,50 e; s O x; s O y; s O z; a x O z; a z O y' }, 'Splits an angle into two equal adjacent angles.'],
    ['BC is the longest side', { say: 'ΔABC has ^A = 80°, ^B = 40°' }, 'The side opposite the largest angle is the longest.'],
    ['^C < ^B', { say: 'ΔABC has AB < AC' }, 'The angle opposite the shorter side is smaller.'],
    ['MA = MB', { say: 'M is on the perpendicular bisector of AB' }, 'Perpendicular bisector property.'],
    ['I is equidistant from Ox and Oy', { say: 'I is on the bisector of ^xOy' }, 'Angle bisector property.'],
    ['AG = 2/3 AM', { say: 'G is the centroid, AM a median' }, 'Property of the three medians.'],
    ['AH < AB', { say: 'AH ⊥ d, B on d and B ≠ H' }, 'The perpendicular is shorter than an oblique segment.'],
    ['OA = OB = OC', { say: 'O is where the perpendicular bisectors of ΔABC meet' }, 'O is equidistant from the three vertices.'],
    ['^B = ^C', { say: 'ΔABC is isosceles at A' }, 'The base angles are equal.']
  ];
  Games.add({
    id: 'lat-the', name: 'Memory cards', topic: 'Lessons 31 – 35 and review', lesson: 'c9-b34',
    desc: 'Match figures with names and givens with conclusions.',
    how: 'Flip two cards per turn to find matching pairs: a figure with its name, or a given with its conclusion. Points start to drop after 4 misses.',
    icon: '<rect x="22" y="8" width="34" height="54" rx="6" class="gbox-hi"/><rect x="63" y="8" width="34" height="54" rx="6" class="gbox"/><rect x="104" y="8" width="34" height="54" rx="6" class="gbox-hi"/><text x="39" y="35">?</text><path d="M80 18L68 50H92Z" class="gl" fill="none"/><text x="121" y="35">?</text>',
    start(c) {
      const chosen = shuffle([...shuffle(PAIRS.filter(p => p[1].fig)).slice(0, 4), ...shuffle(PAIRS.filter(p => p[1].say)).slice(0, 2)]);
      const cards = shuffle(chosen.flatMap(([name, other, why], k) => [{ k, why, html: `<span>${rich(name)}</span>` }, { k, why, html: other.fig ? figure(other.fig) : `<span>${rich(other.say)}</span>` }]));
      let up = [], found = 0, turns = 0, wrong = 0;
      const score = () => Math.max(30, 100 - 6 * Math.max(0, wrong - 4));
      const hud = () => c.hud({ 'Pair': `${found}/${chosen.length}`, 'Turns': turns });
      c.task('Find 6 matching pairs.'); hud();
      c.board.innerHTML = '<div class="g-memory"></div>';
      c.board.firstChild.replaceChildren(...cards.map((card, j) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'g-card'; b.setAttribute('aria-label', `Card ${j + 1}, face down`);
        b.innerHTML = `<span class="g-back" aria-hidden="true">${j + 1}</span><span class="g-face">${card.html}</span>`;
        b.onclick = () => {
          if (up.length === 2 || b.classList.contains('up')) return;
          b.classList.add('up'); b.removeAttribute('aria-label'); up.push({ b, card, j });
          if (up.length < 2) return;
          turns++;
          if (up[0].card.k === up[1].card.k) {
            found++; up.forEach(x => x.b.classList.add('ok')); up = []; c.say(`Match! ${card.why}`, 'good'); hud();
            if (found === chosen.length) c.after(1400, () => c.end(score(), `You finished in ${turns} turns.`));
          } else {
            wrong++; c.say('No match. Remember where these two are.', 'bad'); hud();
            c.after(1500, () => { up.forEach(x => { x.b.classList.remove('up'); x.b.setAttribute('aria-label', `Card ${x.j + 1}, face down`); }); up = []; });
          }
        };
        return b;
      }));
    }
  });

  /* ================= 8. Ghép que ================= */
  const fits = (a, b, d) => a + b > d && a + d > b && b + d > a;
  /* Số tam giác rời nhau nhiều nhất ghép được từ bộ que. */
  const most = (s, memo = new Map()) => {
    const key = s.join();
    if (memo.has(key)) return memo.get(key);
    let top = 0;
    if (s.length >= 3) {
      const [first, ...rest] = s; top = most(rest, memo);
      for (let i = 0; i < rest.length; i++) for (let j = i + 1; j < rest.length; j++) if (fits(first, rest[i], rest[j])) top = Math.max(top, 1 + most(rest.filter((_, k) => k !== i && k !== j), memo));
    }
    memo.set(key, top); return top;
  };
  const sample = s => { for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) for (let k = j + 1; k < s.length; k++) if (fits(s[i], s[j], s[k])) return [s[i], s[j], s[k]]; return null; };
  const sketch = (a, b, d) => { // a ≤ b ≤ d, cạnh dài nhất làm đáy
    const s = 320 / d, P = [80, 170], Q = [80 + d * s, 170];
    let h = line(P, Q, 'gstick') + text([mid(P, Q)[0], 188], `${d} cm`);
    if (a + b > d) {
      const x = (a * a - b * b + d * d) / (2 * d), y = Math.sqrt(Math.max(0, a * a - x * x)), k = Math.min(1, 140 / (y * s || 1)), s2 = s * k;
      const p = [240 - d * s2 / 2, 170], q = [240 + d * s2 / 2, 170], top = [p[0] + x * s2, 170 - y * s2];
      return `<path d="M${[p, q, top].map(xy).join('L')}Z" class="gface"/>` + line(p, q, 'gstick') + line(p, top, 'gstick') + line(q, top, 'gstick') + text([240, 188], `${d} cm`) + text(add(mid(p, top), [-24, -6]), `${a} cm`) + text(add(mid(q, top), [24, -6]), `${b} cm`);
    }
    const e = polar(P, a * s, 24), f = polar(Q, b * s, 156);
    h += line(P, e, 'gstick bad') + line(Q, f, 'gstick bad') + text(add(mid(P, e), [-6, -16]), `${a} cm`) + text(add(mid(Q, f), [6, -16]), `${b} cm`);
    return h;
  };
  Games.add({
    id: 'ghep-que', name: 'Stick builder', topic: 'Lesson 33', lesson: 'c9-b33',
    desc: 'Pick 3 sticks that make a triangle, as many triangles as possible.',
    how: 'Pick 3 sticks and press “Build”. Each stick is used once. A failed build costs 5 points. 3 tables of 9 sticks.',
    icon: '<path d="M18 60H92" class="gstick"/><path d="M18 60L48 10" class="gstick"/><path d="M48 10L92 60" class="gstick"/><path d="M108 60H152M108 60L124 42M152 60L138 44" class="gstick bad"/>',
    start(c) {
      const deal = () => { for (;;) { const s = Array.from({ length: 9 }, () => rnd(2, 12)).sort((x, y) => x - y); const m = most(s); if (m >= 2 && !fits(s[0], s[1], s[8])) return { s, m }; } };
      const tables = [deal(), deal(), deal()], total = tables.reduce((n, t) => n + t.m, 0);
      let i = 0, made = 0, wrong = 0, sticks, chosen;
      const score = () => 100 * made / total - 5 * wrong;
      const hud = () => c.hud({ 'Table': `${i + 1}/3`, 'Triangles': made, 'Score': Math.max(0, Math.round(score())) });
      const next = () => {
        sticks = tables[i].s.map(v => ({ v, used: false })); chosen = []; let built = 0;
        c.task(`Table ${i + 1}: what is the largest number of triangles you can build?`); c.say(''); hud();
        c.board.innerHTML = `<div class="g-sticks"></div>${svg(480, 200, 'Built triangles')}`;
        const rack = c.board.firstChild, view = c.board.lastChild;
        view.innerHTML = text([240, 100], 'Pick 3 sticks above');
        const paint = () => {
          rack.replaceChildren(...sticks.map((s, j) => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'g-stick'; b.disabled = s.used; b.setAttribute('aria-pressed', chosen.includes(j));
            b.innerHTML = `<i style="width:${s.v / 12 * 100}%"></i><b>${s.v} cm</b>`;
            b.onclick = () => { const k = chosen.indexOf(j); if (k >= 0) chosen.splice(k, 1); else if (chosen.length < 3) chosen.push(j); paint(); };
            return b;
          }));
          c.acts(['Build', join, true], [i < 2 ? 'Done with this table' : 'Finish', leave]);
        };
        const join = () => {
          if (chosen.length !== 3) return c.say('You need to pick exactly 3 sticks.', 'bad');
          const [a, b, d] = chosen.map(j => sticks[j].v).sort((x, y) => x - y);
          view.innerHTML = sketch(a, b, d);
          if (fits(a, b, d)) { chosen.forEach(j => sticks[j].used = true); made++; built++; c.say(`Built: ${a} + ${b} = ${a + b} > ${d}.`, 'good'); }
          else { wrong++; c.say(`Cannot build: ${a} + ${b} = ${a + b} ${a + b === d ? '=' : '<'} ${d}. The two shorter sides must add to more than the third.`, 'bad'); }
          chosen = []; hud(); paint();
        };
        const leave = () => {
          const rest = sample(sticks.filter(s => !s.used).map(s => s.v));
          const note = built === tables[i].m ? `Great: this table allows at most ${built} triangles.` : `This table allows at most ${tables[i].m} triangles; you built ${built}.${rest ? ` You could still build, for example ${rest.join(', ')} cm.` : ' Try another way of splitting the sticks.'}`;
          if (i === 2) return c.end(score(), note);
          i++; next(); c.say(note, built === tables[i - 1].m ? 'good' : 'bad');
        };
        paint();
      };
      next();
    }
  });
}
