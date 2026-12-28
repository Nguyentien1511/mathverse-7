/* Tệp sinh tự động bởi i18n/build.mjs từ js/sims.js – đừng sửa trực tiếp. */
/* 13 mô hình. Mỗi mô hình: params (điều khiển), draw(D, s) vẽ và trả về {rows, note}, quiz[] sinh bài tập. */
const n1 = (x, d = 2) => String(+(+x).toFixed(d));
const cm = x => n1(x) + ' cm', cm2 = x => n1(x) + ' cm²', cm3 = x => n1(x) + ' cm³', dg = x => Math.round(x) + '°';
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[ri(0, a.length - 1)];
const P = (k, label, min, max, v, step = 1, unit = 'cm', more = {}) => ({ k, label, min, max, v, step, unit, ...more });
const PC = (k, label, v = 0, more = {}) => P(k, label, 0, 100, v, 1, '%', more);
const SEL = (k, label, opts, v, more = {}) => ({ k, label, opts, v, ...more });
const CHK = (k, label, v, more = {}) => ({ k, label, check: true, v, ...more });
const X = () => V(1, 0, 0), Y = () => V(0, 1, 0), N = () => V(0, 0, -1); // N: chiều "lên" của tờ giấy
const mcq = (q, opts, sol, hint, set) => { const a = opts[0], o = [...opts].sort(() => Math.random() - 0.5); return { q, opts: o, ans: o.indexOf(a), sol, hint, set }; };

/** Hình lăng trụ đứng với đáy là đa giác lồi pts (ngược chiều kim đồng hồ), có khai triển và đổ nước. */
function prism(D, s, pts, names, dims) {
  const h = s.h, t = s.mo / 100, see = s.xuyen && (t < 0.02 && (s.nuoc > 0 || s.dac) ? 0.14 : 0.5), n = pts.length;
  const P2 = pts.map(p => new THREE.Vector2(...p)), d0 = P2[1].clone().sub(P2[0]).normalize(), in0 = new THREE.Vector2(-d0.y, d0.x);
  const loc = P2.map(p => { const q = p.clone().sub(P2[0]); return [q.dot(d0), q.dot(in0)]; });
  const us = loc.map(p => p[0]), depth = Math.max(...loc.map(p => p[1])), ox = -(Math.min(...us) + Math.max(...us)) / 2 * (1 - t) - loc[1][0] / 2 * t, oz = -depth / 2 * (1 - t);
  const y0 = t * (depth + 0.15) + 0.01, L = i => { const a = loc[i], b = loc[(i + 1) % n]; return Math.hypot(b[0] - a[0], b[1] - a[1]); };
  const head = i => { const a = loc[i], b = loc[(i + 1) % n]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  const turn = i => { let e = head(i) - head((i + n - 1) % n); while (e < 0) e += 2 * Math.PI; return e; };
  const W = (u, v, y) => fl(u + ox, v + oz, y), walls = [[[0, 0], loc[1]]];
  let q = loc[1], a = 0; const R = Math.ceil((n - 1) / 2);
  for (let i = 1; i <= R; i++) { a += turn(i) * (1 - t); const e = [q[0] + L(i) * Math.cos(a), q[1] + L(i) * Math.sin(a)]; walls[i] = [q, e]; q = e; }
  q = [0, 0]; a = 0;
  for (let i = n - 1; i > R; i--) { a -= turn((i + 1) % n) * (1 - t); const b = [q[0] - L(i) * Math.cos(a), q[1] - L(i) * Math.sin(a)]; walls[i] = [b, q]; q = b; }
  walls.forEach(([p, r]) => {
    const f = [W(...p, y0), W(...r, y0), W(...r, y0 + h), W(...p, y0 + h)]; D.face(f, 'red', see);
    f.forEach((v, i) => D.edge(v, f[(i + 1) % 4], see));
  });
  const th = t * Math.PI / 2, lid = up => loc.map(([u, v]) => W(u, v * Math.cos(th), (up ? y0 + h : y0) + (up ? 1 : -1) * v * Math.sin(th)));
  const bot = lid(false), top = lid(true);
  [bot, top].forEach(b => { D.face(b, 'yellow', see); b.forEach((v, i) => D.edge(v, b[(i + 1) % n], see)); });
  const c = bot.reduce((m, p) => m.add(p), V(0, 0, 0)).divideScalar(n);
  if (t < 0.02) names.forEach((nm, i) => { const o = toward(bot[i], c, -0.45); D.label(o, nm, 'pt'); D.label(o.clone().setY(y0 + h + 0.35), nm + '′', 'pt'); });
  dims.forEach(([i, text]) => {
    const [p, r] = walls[i], A = W(...p, y0), B = W(...r, y0), o = mid(A, B);
    if (t < 0.02) { const k = o.clone().sub(c).setY(0).normalize().multiplyScalar(0.75); D.label(o.add(k), text, 'dim'); } else D.label(o.setY(y0 + h * 0.18), text, 'dim');
  });
  { const [p, r] = walls[0], o = W(...r, y0 + h / 2); if (t < 0.02) o.x += 0.35; D.label(o, 'h = ' + cm(h), 'dim'); }
  if (t < 0.02 && s.nuoc > 0) D.solid(loc.map(([u, v]) => { const m = W(u, v, y0 + 0.02); return m.lerp(c.clone().setY(m.y), 0.02); }), (h - 0.05) * s.nuoc / 100, 'teal');
  return { t, W, y0 };
}
const solidParams = more => [P('h', 'Height h', 2, 9, 5), ...more, PC('mo', 'Unfold the solid'), PC('nuoc', 'Pour water in', 0, { if: s => s.mo < 2 }), CHK('xuyen', 'See-through', true)];
const solidRows = (C, S, h, s) => [
  ['Base perimeter', `C = ${cm(C)}`], ['Base area', `S = ${cm2(S)}`],
  ['Lateral surface area', `C · h = ${n1(C)} · ${n1(h)} = ${cm2(C * h)}`, 'red'],
  ['Total surface area', `${n1(C * h)} + 2 · ${n1(S)} = ${cm2(C * h + 2 * S)}`],
  ['Volume', `S · h = ${n1(S)} · ${n1(h)} = ${cm3(S * h)}`, 'yellow'],
  ...(s.nuoc > 0 && s.mo < 2 ? [['Water poured', cm3(S * h * s.nuoc / 100), 'teal']] : [])];
const solidNote = (s, C) => s.mo > 98 ? `The lateral faces make one rectangle: one side is the base perimeter (${cm(C)}), the other is the height (${cm(s.h)}).`
  : s.nuoc > 0 && s.mo < 2 ? `Water level ${cm(s.h * s.nuoc / 100)}. Water volume equals base area times water level.` : 'Drag “Unfold the solid” to lay the faces flat.';

/* Tam giác kéo được trên giấy ô li */
const TRI = { ax: -1, ay: 3.5, bx: -5, by: -2.5, cx: 4.5, cy: -2.5 };
const triShapes = { nhon: TRI, vuong: { ax: -4, ay: 3.5, bx: -4, by: -2.5, cx: 4, cy: -2.5 }, tu: { ax: -4.5, ay: 2.5, bx: -2, by: -2, cx: 6, cy: -2 }, can: { ax: 0, ay: 3.5, bx: -4, by: -2.5, cx: 4, cy: -2.5 }, deu: { ax: 0, ay: 4.2, bx: -4, by: -2.73, cx: 4, cy: -2.73 } };
/** Toạ độ tam giác có góc A, B cho trước (độ), vừa trang giấy. */
const triBy = (A, B) => { const C = 180 - A - B, sn = x => Math.sin(x * RAD), h1 = sn(B) * sn(C) / sn(A), k = Math.min(9, 6.5 / h1), h = k * h1, x = k * sn(C) / sn(A) * Math.cos(B * RAD); return { dang: 'tuy', ax: x - k / 2, ay: h / 2, bx: -k / 2, by: -h / 2, cx: k / 2, cy: -h / 2 }; };
const triParams = [SEL('dang', 'Triangle type', { nhon: 'Acute', vuong: 'Right', tu: 'Obtuse', can: 'Isosceles', deu: 'Equilateral', tuy: 'Free drag' }, 'nhon', { apply: s => triShapes[s.dang] && Object.assign(s, triShapes[s.dang]) }),
  ...Object.entries(TRI).map(([k, v]) => ({ k, v, hidden: true, min: -9, max: 9, label: `Coordinate ${k[1] === 'x' ? 'ngang' : 'vertical'} of vertex ${k[0].toUpperCase()}` }))];
const triPts = (s, h = 0) => ['a', 'b', 'c'].map(k => fl(s[k + 'x'], s[k + 'y'], h));
const triHandles = (D, s, set) => ['a', 'b', 'c'].forEach(k => D.handle(fl(s[k + 'x'], s[k + 'y'], 0.05), 'floor', (x, y) => {
  const n = { ...s, [k + 'x']: Math.max(-9, Math.min(9, Math.round(x * 4) / 4)), [k + 'y']: Math.max(-7, Math.min(7, Math.round(y * 4) / 4)) };
  const area = Math.abs((n.bx - n.ax) * (n.cy - n.ay) - (n.cx - n.ax) * (n.by - n.ay)); if (area > 8) set({ ...n, dang: 'tuy' });
}));
const angAt = (o, a, b) => a.clone().sub(o).angleTo(b.clone().sub(o)) / RAD;
const outward = (p, c, d = 0.55) => toward(p, c, -d);

const SIMS = [
  /* ================= HÌNH KHỐI ================= */
  {
    id: 'hinh-hop', group: 'Real-world solids', name: 'Cuboid and cube', cam: [-0.55, 0.42], play: 'mo',
    lead: 'Stack unit cubes to understand the volume formula; unfold to understand area.',
    params: [P('a', 'Length a', 1, 8, 5), P('b', 'Width b', 1, 8, 3), P('h', 'Height h', 1, 8, 4), PC('mo', 'Unfold the solid'),
      PC('khoi', 'Stack 1 cm³ cubes', 35, { if: s => s.mo < 2 }), PC('nuoc', 'Pour water in', 0, { if: s => s.mo < 2 && !s.khoi }), CHK('xuyen', 'See-through', true)],
    draw(D, s) {
      const { a, b, h } = s, show = s.khoi > 0 && s.mo < 2, V0 = a * b * h, k = show ? Math.max(1, Math.round(V0 * s.khoi / 100)) : 0;
      prism(D, { ...s, dac: show, nuoc: show ? 0 : s.nuoc }, [[0, 0], [a, 0], [a, b], [0, b]], ['A', 'B', 'C', 'D'], [[0, 'a = ' + cm(a)], [1, 'b = ' + cm(b)]]);
      for (let i = 0; i < k; i++) { const l = Math.floor(i / (a * b)), r = i % (a * b); D.cube(fl(r % a - a / 2 + 0.5, Math.floor(r / a) - b / 2 + 0.5, l + 0.51), l % 2 ? 'yellow' : 'teal'); }
      const cube = a === b && b === h;
      return { rows: solidRows(2 * (a + b), a * b, h, { ...s, nuoc: show ? 0 : s.nuoc }), note: show ? `Stacked ${k} / ${V0} cubes. Each layer has ${a} · ${b} = ${a * b} cubes; you need ${h} layers.` : cube ? `All three dimensions are equal: this is a cube of edge ${cm(a)}.` : solidNote(s, 2 * (a + b)) };
    },
    steps: ['Predict: how many 1 cm³ cubes fit in a 5 × 3 × 4 cm box?', 'Drag “Stack 1 cm³ cubes”, count the cubes in one layer, then the number of layers.', 'Unfold the box, find the rectangle made by the four lateral faces and explain why Sxq = 2(a + b)·h.'],
    ask: ['Why is the volume the product of the three dimensions?', 'If every dimension doubles, how many times bigger is the volume?'],
    quiz: [
      () => { const a = ri(3, 8), b = ri(2, 6), h = ri(2, 7); return { q: `A cuboid fish tank is ${a} dm long and ${b} dm, cao ${h} dm wide. What is its volume in dm³?`, ans: a * b * h, unit: 'dm³', hint: 'V = length · width · height.', sol: `V = ${a} · ${b} · ${h} = ${a * b * h} dm³.`, set: { a, b, h, mo: 0, khoi: 100 } }; },
      () => { const a = ri(3, 8), b = ri(2, 6), h = ri(2, 7); return { q: `A gift box is ${a} cm long and ${b} cm, cao ${h} cm wide. Find its lateral surface area (cm²).`, ans: 2 * (a + b) * h, unit: 'cm²', hint: 'The four lateral faces unfold into a rectangle with one side equal to the base perimeter.', sol: `Sxq = 2 · (${a} + ${b}) · ${h} = ${2 * (a + b) * h} cm².`, set: { a, b, h, mo: 100, khoi: 0 } }; },
      () => { const a = ri(2, 8); return { q: `A cube has one face of area ${a * a} cm². What is its volume in cm³?`, ans: a ** 3, unit: 'cm³', hint: 'Find the edge first: which number times itself gives the face area?', sol: `The edge is ${a} cm, so V = ${a}³ = ${a ** 3} cm³.`, set: { a, b: a, h: a, mo: 0, khoi: 100 } }; }]
  },
  {
    id: 'lang-tru-tam-giac', group: 'Real-world solids', name: 'Right triangular prism', cam: [-0.5, 0.45], play: 'mo',
    lead: 'Tents, cake boxes, cheese wedges: two congruent triangular bases and rectangular lateral faces.',
    params: [SEL('day', 'Base shape', { vuong: 'Right triangle', can: 'Isosceles triangle', deu: 'Equilateral triangle' }, 'vuong'),
      P('a', 'Base edge AB', 2, 8, 4, 0.5), P('b', 'Height of the base to AB', 2, 8, 3, 0.5, 'cm', { if: s => s.day !== 'deu' }), ...solidParams([])].map(p => p.k === 'mo' ? { ...p, v: 35 } : p),
    draw(D, s) {
      const { a, h } = s, b = s.day === 'deu' ? a * Math.sqrt(3) / 2 : s.b, x = s.day === 'vuong' ? 0 : a / 2, AC = Math.hypot(x, b), BC = Math.hypot(a - x, b), C = a + AC + BC, S = a * b / 2;
      prism(D, s, [[0, 0], [a, 0], [x, b]], ['A', 'B', 'C'], [[0, cm(a)], [1, cm(BC)], [2, cm(AC)]]);
      return { rows: solidRows(C, S, h, s), note: solidNote(s, C) };
    },
    steps: ['How many faces, edges and vertices does the solid have? Rotate it to count.', 'Unfold completely; identify the two bases (yellow) and three lateral faces (red).', 'Change the base shape but keep the height: which quantities change, which formula still holds?'],
    ask: ['How is the height of the prism different from the height of the base?', 'Make the model a tent of height 2 units and help me find its volume'],
    quiz: [
      () => { const [a, b, c] = pick([[3, 4, 5], [6, 8, 10]].map(x => x)), h = ri(3, 9); return { q: `A right prism has a right-triangle base with sides ${a} cm, ${b} cm, ${c} cm; height ${h} cm wide. Find its lateral surface area (cm²).`, ans: (a + b + c) * h, unit: 'cm²', hint: 'Sxq = base perimeter · height.', sol: `Sxq = (${a} + ${b} + ${c}) · ${h} = ${(a + b + c) * h} cm².`, set: { day: 'vuong', a, b, h, mo: 100 } }; },
      () => { const a = ri(2, 4) * 2, b = ri(3, 7), h = ri(3, 9); return { q: `A right prism has a right-triangle base with legs ${a} cm and ${b} cm, and height ${h} cm. Find its volume (cm³).`, ans: a * b / 2 * h, unit: 'cm³', hint: 'The area of a right triangle is half the product of its legs.', sol: `S = ${a} · ${b} : 2 = ${a * b / 2} cm²; V = ${a * b / 2} · ${h} = ${a * b / 2 * h} cm³.`, set: { day: 'vuong', a, b, h, mo: 0, nuoc: 100 } }; },
      () => mcq('How many edges does a right triangular prism have?', ['9 edges', '6 edges', '12 edges', '5 edges'], '3 edges on each base and 3 lateral edges: 3 + 3 + 3 = 9.', 'Count the edges of each base, then the lateral edges.', { mo: 0, nuoc: 0 })]
  },
  {
    id: 'lang-tru-tu-giac', group: 'Real-world solids', name: 'Right quadrilateral prism', cam: [-0.5, 0.45], play: 'mo',
    lead: 'Change the base to a trapezium, parallelogram or rhombus to see that the formula stays the same.',
    params: [SEL('day', 'Base shape', { thang: 'Isosceles trapezium', binhhanh: 'Parallelogram', thoi: 'Rhombus' }, 'thang'),
      P('a', 'Longer base / base edge / diagonal 1', 4, 9, 7, 0.5), P('b', 'Shorter base / diagonal 2', 2, 7, 4, 0.5, 'cm', { if: s => s.day !== 'binhhanh' }),
      P('hd', 'Height of the base', 2, 6, 3, 0.5, 'cm', { if: s => s.day !== 'thoi' }), ...solidParams([])],
    draw(D, s) {
      const { a, h } = s, b = s.b, d = s.hd; let pts, S;
      if (s.day === 'thang') { pts = [[0, 0], [a, 0], [(a + b) / 2, d], [(a - b) / 2, d]]; if (b > a) pts = [[0, 0], [a, 0], [a + (b - a) / 2, d], [-(b - a) / 2, d]]; S = (a + b) * d / 2; }
      else if (s.day === 'binhhanh') { pts = [[0, 0], [a, 0], [a + 1.5, d], [1.5, d]]; S = a * d; } else { pts = [[0, -b / 2], [a / 2, 0], [0, b / 2], [-a / 2, 0]]; S = a * b / 2; }
      const L = pts.map((p, i) => Math.hypot(p[0] - pts[(i + 1) % 4][0], p[1] - pts[(i + 1) % 4][1])), C = L.reduce((x, y) => x + y);
      prism(D, s, pts, ['A', 'B', 'C', 'D'], L.map((l, i) => [i, cm(l)]).filter(([i]) => s.mo > 2 || i < 2 || s.day === 'thang'));
      return { rows: solidRows(C, S, h, s), note: solidNote(s, C) };
    },
    steps: ['Observe: is a cuboid a right quadrilateral prism?', 'Change the base shape and record perimeter, base area and volume in a table.', 'State the general formulas for every right prism.'],
    ask: ['Find the soil needed for a stretch of dyke with a trapezium cross-section', 'Do two prisms with the same volume have the same lateral area?'],
    quiz: [
      () => { const b = ri(2, 5), a = b + 2 * ri(1, 2), d = pick([2, 4, 6]), h = ri(3, 9); return { q: `A log is a right prism whose base is a trapezium with bases ${a} dm, ${b} dm, trapezium height ${d} dm. The log is ${h} dm long. Find its volume (dm³).`, ans: (a + b) * d / 2 * h, unit: 'dm³', hint: 'Trapezium area = (longer base + shorter base) · height : 2.', sol: `S = (${a} + ${b}) · ${d} : 2 = ${(a + b) * d / 2}; V = ${(a + b) * d / 2} · ${h} = ${(a + b) * d / 2 * h} dm³.`, set: { day: 'thang', a, b, hd: d, h, mo: 0, nuoc: 100 } }; },
      () => { const c = ri(3, 8), h = ri(3, 9); return { q: `A right prism has a rhombus base of side ${c} cm, and height ${h} cm wide. Find its lateral surface area (cm²).`, ans: 4 * c * h, unit: 'cm²', hint: 'A rhombus has four equal sides.', sol: `Sxq = 4 · ${c} · ${h} = ${4 * c * h} cm².`, set: {} }; },
      () => mcq('What shape are the lateral faces of a right quadrilateral prism?', ['Rectangles', 'Trapeziums', 'Rhombus', 'Triangles'], 'Lateral edges are perpendicular to the base, so each lateral face is a rectangle.', 'Unfold the model and look at the red faces.', { mo: 100 })]
  },

  /* ================= GÓC, SONG SONG ================= */
  {
    id: 'goc-doi-dinh', group: 'Angles and parallel lines', name: 'Adjacent supplementary and vertical angles', cam: [0, 1.569], flat: 'top', play: 'xoay',
    lead: 'Turn an angle half a turn about O and see whether it matches the vertical angle.',
    params: [P('g', 'Angle xOy', 15, 165, 55, 1, '°'), P('xoay', 'Turn angle xOy about O', 0, 180, 0, 1, '°')],
    draw(D, s, set) {
      const O = fl(0, 0, 0.05), d = a => fl(Math.cos(a * RAD), Math.sin(a * RAD)), at = (a, r) => O.clone().addScaledVector(d(a), r), g = s.g;
      D.line(at(180, 5), at(0, 5)); D.line(at(g + 180, 4.5), at(g, 4.5)); D.dot(O);
      [[0, g, 'red', 0.6], [g, 180, 'yellow', 0.8], [180, 180 + g, 'red', 0.6], [180 + g, 360, 'yellow', 0.8]].forEach(([a, b, c, r]) => { D.wedge(O, d(a), d(b), r, c, 0.3); D.deg(O, d(a), d(b), r, `${b - a}°`); });
      if (s.xoay > 0) { const lift = V(0, Math.sin(s.xoay * RAD) * 1.6 + 0.04, 0); D.wedge(O.clone().add(lift), d(s.xoay), d(s.xoay + g), 1.2, 'teal', 0.5); }
      [['x', 0, 5], ['x′', 180, 5], ['y′', g + 180, 4.5]].forEach(([l, a, r]) => D.label(at(a, r + 0.5), l, 'pt')); D.label(at(g, 5.3), 'y', 'pt'); D.label(at(g > 90 ? 215 : g / 2 - 90, g > 90 ? 0.75 : 0.6), 'O', 'pt');
      D.handle(at(g, 4.5), 'floor', (x, y) => { const a = Math.round(Math.atan2(y, x) / RAD); if (a > 14 && a < 166) set({ g: a }); });
      return { rows: [['Two vertical angles', `^xOy = ^x′Oy′ = ${g}°`, 'red'], ['Two vertical angles', `^yOx′ = ^y′Ox = ${180 - g}°`, 'yellow'], ['Two adjacent supplementary angles', `^xOy + ^yOx′ = ${g}° + ${180 - g}° = 180°`]], note: s.xoay > 178 ? 'They match! Vertical angles are equal.' : g === 90 ? 'If one angle is right, all four are right: the two lines are perpendicular.' : 'Drag the red point to change the angle, then drag “Turn angle xOy” to 180° to place ^xOy on ^x′Oy′.' };
    },
    steps: ['Drag the red point and watch all four angles change together.', 'Turn the blue piece 180° to check by superposition.', 'Reasoning: ^xOy and ^x′Oy′ are both supplementary to ^yOx′, so they are equal.'],
    ask: ['Are two equal angles with a common vertex always vertical angles?', 'How do you prove that vertical angles are equal?'],
    quiz: [
      () => { const g = ri(20, 160); return { q: `Lines xx′ and yy′ meet at O, ^xOy = ${g}°. Find ^yOx′ (degrees).`, ans: 180 - g, unit: '°', hint: 'Adjacent supplementary angles add up to 180°.', sol: `^yOx′ = 180° − ${g}° = ${180 - g}°.`, set: { g } }; },
      () => { const g = ri(20, 80); return { q: `Lines xx′ and yy′ meet at O. Given ^xOy + ^x′Oy′ = ${2 * g}°. Find ^xOy (degrees).`, ans: g, unit: '°', hint: 'What is special about ^xOy and ^x′Oy′?', sol: `They are vertical angles, so they are equal: ^xOy = ${2 * g}° : 2 = ${g}°.`, set: { g, xoay: 180 } }; }]
  },
  {
    id: 'tia-phan-giac', group: 'Angles and parallel lines', name: 'Angle bisector', cam: [0, 1.569], flat: s => s.gap > 0 && s.gap < 100 ? null : 'top', tilt: [-0.45, 0.75], play: 'gap',
    lead: 'Fold the paper along ray Oz. The two sides of the angle coincide when Oz is the bisector.',
    params: [P('g', 'Angle xOy', 30, 150, 80, 2, '°'), P('lech', 'Shift ray Oz', -12, 12, 0, 1, '°'), PC('gap', 'Fold along ray Oz', 0)],
    draw(D, s) {
      const O = fl(-3, 0, 0.03), up = s.g / 2 + s.lech, dn = s.g / 2 - s.lech, d = a => fl(Math.cos(a * RAD), Math.sin(a * RAD));
      const F = p => rot(p, O, X(), s.gap / 100 * Math.PI * 0.995), at = (a, r) => O.clone().addScaledVector(d(a), r), R = 7;
      const sec = (a, f) => { const p = [f(O)]; for (let i = 0; i <= 14; i++) p.push(f(at(a * i / 14, R))); return p; };
      const id = p => p.clone(); D.paper(sec(-dn, id)); D.paper(sec(up, F));
      D.line(O, at(-dn, R + 0.6), 'red', 0.06); D.line(F(O), F(at(up, R + 0.6)), 'teal', 0.06); D.dash(O, at(0, R + 1), 'ink', 0.05);
      const v = (f, a) => f(at(a, 1)).sub(f(O)); D.wedge(O, v(id, 0), v(id, -dn), 0.9, 'red', 0.3); D.wedge(F(O), v(F, 0), v(F, up), 0.9, 'teal', 0.3);
      D.deg(O, v(id, 0), v(id, -dn), 0.9, dg(dn)); D.deg(F(O), v(F, 0), v(F, up), 0.9, dg(up)); D.label(at(180, 0.5), 'O', 'pt'); D.label(at(0, R + 1.5), 'z', 'pt'); D.label(at(-dn, R + 1.1), 'y', 'pt'); D.label(F(at(up, R + 1.1)), 'x', 'pt');
      return { rows: [['Angle xOz', dg(up), 'teal'], ['Angle zOy', dg(dn), 'red'], ['Angle xOy', dg(s.g)], ['Half of angle xOy', dg(s.g / 2)]], note: s.lech ? 'The two angles differ, so when folded Ox and Oy do not coincide: Oz is not yet the bisector.' : '^xOz = ^zOy = ½ ^xOy: Oz is the bisector of ^xOy.' };
    },
    steps: ['First try with real paper: draw an angle and fold so that the two sides coincide.', 'On the model, drag “Fold” to 100%.', 'Shift Oz by a few degrees and fold again. Which condition breaks?'],
    ask: ['Is a ray between the two sides always a bisector?', 'How do you draw an angle bisector with a protractor?'],
    quiz: [
      () => { const g = ri(20, 75) * 2; return { q: `Oz is the bisector of angle xOy = ${g}°. Find angle xOz (degrees).`, ans: g / 2, unit: '°', hint: 'A bisector splits the angle into two equal angles.', sol: `^xOz = ${g}° : 2 = ${g / 2}°.`, set: { g, lech: 0 } }; },
      () => { const g = ri(20, 70); return { q: `Angles xOy and yOz are adjacent supplementary, ^xOy = ${2 * g}°. Ot is the bisector of angle yOz. Find angle tOy (degrees).`, ans: 90 - g, unit: '°', hint: 'Find ^yOz first, then halve it.', sol: `^yOz = 180° − ${2 * g}° = ${180 - 2 * g}°, so ^tOy = ${90 - g}°.`, set: { g: 180 - 2 * g, lech: 0 } }; }]
  },
  {
    id: 'song-song', group: 'Angles and parallel lines', name: 'Two parallel lines', cam: [0, 1.569], flat: 'top', play: 'dich',
    lead: 'Move the angle at A to B to compare alternate interior, corresponding and co-interior angles.',
    params: [SEL('cap', 'Angle pair', { slt: 'Alternate interior', dv: 'Corresponding', tcp: 'Co-interior' }, 'slt'), P('g', 'Angle between c and a', 40, 140, 62, 1, '°'), P('lech', 'Rotate line b', -14, 14, 0, 1, '°'), PC('dich', 'Move the angle at A to B', 0)],
    draw(D, s) {
      const d = a => fl(Math.cos(a * RAD), Math.sin(a * RAD)), y = 0.05, g = s.g, k = 2.2 / Math.tan(g * RAD), A = fl(k, 2.2, y), B = fl(-k, -2.2, y), e = s.lech;
      const go = (o, a, r) => o.clone().addScaledVector(d(a), r); D.line(fl(-8, 2.2, y), fl(8, 2.2, y)); D.line(go(B, e + 180, 8 - k), go(B, e, 8 + k)); D.line(go(A, g, 3), go(B, g + 180, 3), 'ink');
      const [u, w] = { slt: [180, 180 + g], dv: [0, g], tcp: [g - 180, 0] }[s.cap], t = s.dich / 100, vA = w - u, vB = g - e;
      D.wedge(A, d(u), d(w), 0.65, 'red', 0.35); D.wedge(B, d(e), d(g), 0.65, 'yellow', 0.45);
      const lift = Math.sin(t * Math.PI) * 1.8 + 0.05, c = s.cap === 'slt' ? rot(A, V(0, y, 0), Y(), t * Math.PI) : A.clone().lerp(B, t), r = s.cap === 'slt' ? 180 * t : 0; c.y += lift;
      if (t > 0) D.wedge(c, d(u + r), d(w + r), 0.8, 'teal', 0.55);
      const [la, oa] = s.cap === 'tcp' ? [w, u] : [u, w]; // nhãn lệch về phía đường thẳng a, b để hai nhãn không đè nhau
      D.deg(A, d(u), d(w), 0.65, dg(vA)); D.deg(B, d(e), d(g), 0.65, dg(vB));
      D.label(fl(8.5, 2.2), 'a', 'pt'); D.label(go(B, e, 8.5 + k), 'b', 'pt'); D.label(go(A, g, 3.5), 'c', 'pt'); D.dot(A); D.dot(B); D.label(go(A, g / 2 + 90, 0.7), 'A', 'pt'); D.label(go(B, g / 2 + 270, 0.7), 'B', 'pt');
      const nm = { slt: 'alternate interior', dv: 'corresponding', tcp: 'co-interior' }[s.cap], ok = !e;
      return { rows: [['Angle at A', dg(vA), 'red'], ['Angle at B', dg(vB), 'yellow'], s.cap === 'tcp' ? ['Sum of the two angles', `${dg(vA)} + ${dg(vB)} = ${dg(vA + vB)}`] : ['Difference of the two angles', dg(Math.abs(vA - vB))], ['Relation between a and b', ok ? 'a ∥ b' : 'a meets b (when extended)']],
        note: s.cap === 'tcp' ? (ok ? 'a ∥ b, so co-interior angles are supplementary (sum 180°).' : 'The sum is not 180°, so a is not parallel to b.') : ok ? `a ∥ b, so the two ${nm} angles are equal.` : `The two ${nm} angles differ, so a is not parallel to b.` };
    },
    steps: ['Keep b parallel to a and change the angle of the transversal c. Which angle pairs are always equal?', 'Move the angle at A to B to check by superposition.', 'Rotate b by a few degrees. State a test for parallel lines.'],
    ask: ['Distinguish the test for parallel lines from the property of parallel lines', 'What does Euclid\'s postulate say? Give an example on the model'],
    quiz: [
      () => { const g = ri(45, 135); return { q: `Given a ∥ b, line c meets a at A and b at B. One angle at A is ${g}°. How many degrees is its alternate interior angle at B?`, ans: g, unit: '°', hint: 'If a ∥ b, how are alternate interior angles related?', sol: `Alternate interior angles are equal: ${g}°.`, set: { cap: 'slt', g, lech: 0, dich: 100 } }; },
      () => { const g = ri(45, 135); return { q: `Given a ∥ b. Of two co-interior angles, one is ${g}°. Find the other (degrees).`, ans: 180 - g, unit: '°', hint: 'Co-interior angles are supplementary.', sol: `180° − ${g}° = ${180 - g}°.`, set: { cap: 'tcp', g: 180 - g, lech: 0, dich: 100 } }; },
      () => { const g = ri(50, 120), e = ri(3, 10); return mcq(`Line c meets a and b making corresponding angles of ${g}° and ${g - e}°. Which conclusion is correct?`, ['a is not parallel to b', 'a is parallel to b', 'a is perpendicular to b'], 'The corresponding angles are not equal, so a is not parallel to b.', 'Recall the test for parallel lines.', { cap: 'dv', g, lech: e, dich: 100 }); }]
  },

  /* ================= TAM GIÁC ================= */
  {
    id: 'tong-ba-goc', group: 'Triangles', name: 'Angle sum of a triangle', cam: [0, 1.569], flat: 'top', play: 'xe',
    lead: 'Cut off angles B and C and place them at vertex A. The three angles always make a straight angle.',
    params: [...triParams, PC('xe', 'Cut and join the angles', 0)],
    draw(D, s, set) {
      const [A, B, C] = triPts(s, 0.04), t = s.xe / 100, b = Math.round(angAt(B, A, C)), c = Math.round(angAt(C, A, B)), a = 180 - b - c;
      D.paper([A, B, C], 'paper'); D.line(A, B); D.line(B, C); D.line(C, A);
      const G = A.clone().add(B).add(C).divideScalar(3), dir = C.clone().sub(B).normalize(), top = 0.03;
      D.dash(A.clone().addScaledVector(dir, -5), A.clone().addScaledVector(dir, 5), 'teal'); D.label(A.clone().addScaledVector(dir, -5.5), 'x', 'pt'); D.label(A.clone().addScaledVector(dir, 5.5), 'y', 'pt');
      const sg = Math.sign((C.x - B.x) * (A.z - B.z) - (C.z - B.z) * (A.x - B.x)) || 1;
      const fly = (o, p, q, col, w, lbl) => { const m = mid(o, A), k = w * sg * Math.PI * t, R = v => rot(v, m, Y(), k), O = R(o); O.y += Math.sin(t * Math.PI) * 1.8 + top; D.wedge(O, R(p).sub(R(o)), R(q).sub(R(o)), 0.8, col, k ? 0.7 : 0.35); if (k) D.wedge(o, p.clone().sub(o), q.clone().sub(o), 0.8, col, 0.2); D.deg(O, R(p).sub(R(o)), R(q).sub(R(o)), 0.8, lbl); };
      fly(B, A, C, 'red', 1, `${b}°`); fly(C, A, B, 'yellow', -1, `${c}°`); D.wedge(A, B.clone().sub(A), C.clone().sub(A), 0.8, 'teal', 0.35); D.deg(A, B.clone().sub(A), C.clone().sub(A), 0.8, `${a}°`);
      [[A, 'A'], [B, 'B'], [C, 'C']].forEach(([p, n]) => D.label(outward(p, G, 0.65), n, 'pt')); triHandles(D, s, set);
      const m = Math.max(a, b, c);
      return { rows: [['Angle A', a + '°', 'teal'], ['Angle B', b + '°', 'red'], ['Angle C', c + '°', 'yellow'], ['Sum', `${a}° + ${b}° + ${c}° = 180°`], ['Sides opposite A, B, C', [B.distanceTo(C), C.distanceTo(A), A.distanceTo(B)].map(n1).join(' · ')], ['Triangle type', m > 90 ? 'Obtuse triangle' : m === 90 ? 'Right triangle' : 'Acute triangle']], note: t > 0.98 ? 'The three angles make a straight angle xAy, and xy ∥ BC. The angle sum is 180°.' : 'Drag the red vertices to change the triangle, then join the angles again.' };
    },
    steps: ['Each group drags a different triangle and records the angle sum.', 'Place ^B and ^C at vertex A. Why do the outer sides lie on a line parallel to BC?', 'Write a proof using two pairs of alternate interior angles.'],
    ask: ['Prove step by step that the angle sum is 180°', 'How is an exterior angle of a triangle related to the two interior angles?'],
    quiz: [
      () => { const a = ri(35, 80), b = ri(30, 70); return { q: `Triangle ABC has ^A = ${a}°, ^B = ${b}°. Find ^C (degrees).`, ans: 180 - a - b, unit: '°', hint: 'The angles of a triangle add up to 180°.', sol: `^C = 180° − ${a}° − ${b}° = ${180 - a - b}°.`, set: { ...triBy(a, b), xe: 100 } }; },
      () => { const b = ri(20, 70); return { q: `Triangle ABC is right-angled at A, ^B = ${b}°. Find ^C (degrees).`, ans: 90 - b, unit: '°', hint: 'The two acute angles of a right triangle are complementary.', sol: `^C = 90° − ${b}° = ${90 - b}°.`, set: { ...triBy(90, b), xe: 100 } }; },
      () => { const a = ri(35, 80), b = ri(30, 70); return { q: `Triangle ABC has ^A = ${a}°, ^B = ${b}°. Find the exterior angle at C (degrees).`, ans: a + b, unit: '°', hint: 'The exterior angle is supplementary to angle C.', sol: `The exterior angle at C equals ^A + ^B = ${a}° + ${b}° = ${a + b}°.`, set: { ...triBy(a, b), xe: 0 } }; }]
  },
  {
    id: 'tam-giac-bang-nhau', group: 'Triangles', name: 'Three congruence cases', cam: [0, 1.569], flat: s => s.chong > 0 && s.chong < 100 ? null : 'top', tilt: [-0.3, 0.8], play: 'chong',
    lead: 'Flip triangle A′B′C′ in space to lay it on triangle ABC.',
    params: [SEL('th', 'Case', { ccc: 'Side – side – side', cgc: 'Side – angle – side', gcg: 'Angle – side – angle', ccg: 'Side – side – angle (counter-example)' }, 'cgc'),
      P('AB', 'AB = A′B′', 3, 8, 6, 0.5), P('AC', 'AC = A′C′', 3, 8, 4.5, 0.5, 'cm', { if: s => s.th !== 'gcg' }), P('BC', 'BC = B′C′', 3, 9, 5, 0.5, 'cm', { if: s => s.th === 'ccc' }),
      P('gA', 'Angle A = angle A′', 25, 100, 60, 1, '°', { if: s => s.th === 'cgc' || s.th === 'gcg' }), P('gB', 'Angle B = angle B′', 25, 70, 40, 1, '°', { if: s => s.th === 'gcg' || s.th === 'ccg' }), PC('chong', 'Flip and superpose', 0)],
    draw(D, s) {
      const c = s.AB; let C1, C2, same = true; const at = x => [x, 0];
      if (s.th === 'ccc') { const x = (c * c + s.AC ** 2 - s.BC ** 2) / 2 / c, y2 = s.AC ** 2 - x * x; if (y2 > 0.02) C1 = [x, Math.sqrt(y2)]; }
      if (s.th === 'cgc') C1 = [s.AC * Math.cos(s.gA * RAD), s.AC * Math.sin(s.gA * RAD)];
      if (s.th === 'gcg') { const r = c * Math.sin(s.gB * RAD) / Math.sin((s.gA + s.gB) * RAD); C1 = [r * Math.cos(s.gA * RAD), r * Math.sin(s.gA * RAD)]; }
      if (s.th === 'ccg') { const k = c * Math.cos(s.gB * RAD), q = s.AC ** 2 - (c * Math.sin(s.gB * RAD)) ** 2, f = r => [c - r * Math.cos(s.gB * RAD), r * Math.sin(s.gB * RAD)]; if (q > 0) { const r = Math.sqrt(q); C1 = f(k + r); if (k - r > 0.3 && r > 0.1) { C2 = f(k - r); same = false; } } }
      if (!C1) { D.line(fl(-c / 2, 0, 0.05), fl(c / 2, 0, 0.05), 'red', 0.08); D.label(fl(-c / 2, 0.6), 'A', 'pt'); D.label(fl(c / 2, 0.6), 'B', 'pt'); return { rows: [['Result', 'No triangle can be built']], note: 'With these measures the other two sides do not meet. Change the lengths.' }; }
      C2 = C2 || C1; const sh = -Math.max(c, C1[0], C2[0]) - 1.25, y0 = -Math.max(C1[1], C2[1]) / 2, k = s.chong / 100, w = p => fl(p[0] + sh, p[1] + y0, 0.03), F = p => { const q = rot(w(p), V(0, 0.03, 0), N(), (1 - k) * Math.PI); q.y = Math.max(q.y, 0.03) + 0.035; return q; };
      const T = (f, C, fill, op, m) => {
        const [A, B, Q] = [at(0), at(c), C].map(f), G = A.clone().add(B).add(Q).divideScalar(3); D.paper([A, B, Q], fill, op);
        const e = (p, q, on, col) => D.line(p, q, on ? col : 'ink', on ? 0.085 : 0.045), t = s.th; e(A, B, true, 'red'); e(A, Q, t !== 'gcg', 'teal'); e(B, Q, t === 'ccc', 'yellow'); D.tick(A, B, 1, Q); if (t !== 'gcg') D.tick(A, Q, 2, B); if (t === 'ccc') D.tick(B, Q, 3, A);
        if (t === 'cgc' || t === 'gcg') { D.wedge(A, B.clone().sub(A), Q.clone().sub(A), 0.55, 'yellow', 0.5); if (k < 0.9 || !m) D.deg(A, B.clone().sub(A), Q.clone().sub(A), 0.55, `${s.gA}°`); } if (t === 'gcg' || t === 'ccg') { D.wedge(B, A.clone().sub(B), Q.clone().sub(B), 0.55, 'yellow', 0.5); if (k < 0.9 || !m) D.deg(B, A.clone().sub(B), Q.clone().sub(B), 0.55, `${s.gB}°`); }
        [[A, 'A'], [B, 'B'], [Q, 'C']].forEach(([p, n]) => D.label(outward(p, G, m && k > 0.8 ? 1.25 : 0.55), n + m, 'pt')); return Q.distanceTo(B);
      };
      const b1 = T(w, C1, 'paper', 1, ''), b2 = T(F, C2, same ? 'teal' : 'red', 0.45, '′'), S = (x, C) => Math.abs(c * C[1]) / 2;
      const nm = { ccc: 'c.c.c', cgc: 'c.g.c', gcg: 'g.c.g' }[s.th], AC1 = Math.hypot(...C1);
      return { rows: [['AB and A′B′', cm(c), 'red'], ['AC and A′C′', cm(AC1), 'teal'], ['BC and B′C′', same ? cm(b1) : `${cm(b1)} ≠ ${cm(b2)}`, 'yellow'], ['Area', same ? cm2(S(c, C1)) : `${cm2(S(c, C1))} ≠ ${cm2(S(c, C2))}`]],
        note: s.th !== 'ccg' ? `△ABC = △A′B′C′ (${nm}). ${k > 0.98 ? 'The two figures coincide.' : 'Drag the flip slider to check.'}` : same ? 'These measures give only one triangle. Reduce AC to see the counter-example.' : 'Two sides and a non-included angle are equal, yet the triangles differ. The angle must be included between the two sides.' };
    },
    steps: ['Each group takes three measures, draws the triangle on paper and compares.', 'Choose each case, then flip and superpose to check.', 'Choose “Side – side – angle”: why must the angle be between the two sides?'],
    ask: ['Why is angle – angle – angle not a congruence case?', 'Give me a proof exercise that uses the SAS case'],
    quiz: [
      () => mcq('△ABC and △MNP have AB = MN, AC = MP, ^A = ^M. By which case are they congruent?', ['Side – angle – side', 'Side – side – side', 'Angle – side – angle', 'Not enough conditions'], 'Angle A is between sides AB and AC, so it is SAS.', 'Where is angle A relative to the two sides?', { th: 'cgc', chong: 100 }),
      () => mcq('△ABC and △MNP have AB = MN, AC = MP, ^B = ^N. What can you conclude?', ['Not enough information to conclude', 'Congruent by SAS', 'Congruent by ASA', 'Congruent by SSS'], 'Angle B is not between AB and AC, so nothing can be concluded yet.', 'Is angle B between AB and AC?', { th: 'ccg', AB: 6, AC: 4.5, gB: 40, chong: 100 }),
      () => { const a = ri(4, 9), b = ri(4, 9), c = ri(4, 7); return { q: `△ABC = △DEF, with AB = ${a} cm, BC = ${b} cm, DF = ${c} cm. Find the perimeter of △ABC (cm).`, ans: a + b + c, unit: 'cm', hint: 'Which side of △ABC does DF correspond to?', sol: `AC = DF = ${c} cm, perimeter = ${a} + ${b} + ${c} = ${a + b + c} cm.`, set: { th: 'ccc', chong: 0 } }; }]
  },
  {
    id: 'tam-giac-can', group: 'Triangles', name: 'Isosceles triangle', cam: [0, 1.569], flat: s => s.gap > 0 && s.gap < 100 ? null : 'top', tilt: [-0.45, 0.7], play: 'gap',
    lead: 'Fold the triangle along altitude AH to see that the base angles are equal.',
    params: [P('bc', 'Base BC', 4, 10, 7, 0.5), P('h', 'Altitude AH', 3, 8, 5, 0.5), P('lech', 'Shift vertex A', -1.5, 1.5, 0, 0.25), PC('gap', 'Fold along AH', 0)],
    draw(D, s) {
      const m = s.bc / 2, x = s.lech, h0 = -s.h / 2, y = 0.03, A = fl(x, h0 + s.h, y), H = fl(x, h0, y), B = fl(-m, h0, y), C0 = fl(m, h0, y), C = rot(C0, H, N(), -s.gap / 100 * Math.PI * 0.99);
      D.paper([A, B, H]); D.paper([A, H, C]); const c2 = x ? 'teal' : 'red'; D.line(A, B, 'red', 0.07); D.line(A, C, c2, 0.07); D.line(B, H); D.line(H, C); if (!x) { D.tick(A, B, 1, H); D.tick(A, C, 1, H); } D.dash(A, H); D.right(H, B.clone().sub(H), A.clone().sub(H));
      const AB = A.distanceTo(B), AC = A.distanceTo(C0), b = angAt(B, A, H), c = angAt(C0, A, H);
      D.wedge(B, A.clone().sub(B), H.clone().sub(B), 0.65, 'red', 0.35); D.wedge(C, A.clone().sub(C), H.clone().sub(C), 0.65, c2, 0.35); D.deg(B, A.clone().sub(B), H.clone().sub(B), 0.65, `${n1(b, 1)}°`); D.deg(C, A.clone().sub(C), H.clone().sub(C), 0.65, `${n1(c, 1)}°`);
      D.label(outward(A, H), 'A', 'pt'); D.label(outward(B, H), 'B', 'pt'); D.label(outward(C, H), 'C', 'pt'); D.label(outward(H, A), 'H', 'pt');
      return { rows: [['AB', cm(AB), 'red'], ['AC', cm(AC), c2], ['Angle B', n1(b, 1) + '°', 'red'], ['Angle C', n1(c, 1) + '°', c2], ['HB and HC', `${cm(m + x)} and ${cm(m - x)}`]], note: x ? 'AB ≠ AC, so the halves do not coincide: the triangle is not isosceles.' : Math.abs(AB - s.bc) < 0.06 ? 'AB = AC ≈ BC: the triangle is almost equilateral, each angle about 60°.' : 'If AB = AC then angle B = angle C. The halves coincide when folded along AH.' };
    },
    steps: ['Fold along AH: which point does B land on?', 'Shift vertex A, fold again and compare the base angles.', 'Explain with △AHB = △AHC, then state both directions of the property.'],
    ask: ['Prove that the base angles of an isosceles triangle are equal', 'When does an isosceles triangle become equilateral?'],
    quiz: [
      () => { const b = ri(25, 75); return { q: `Triangle ABC is isosceles at A, ^B = ${b}°. Find ^A (degrees).`, ans: 180 - 2 * b, unit: '°', hint: 'Angle C equals angle B.', sol: `^A = 180° − 2 · ${b}° = ${180 - 2 * b}°.`, set: {} }; },
      () => { const a = ri(10, 65) * 2; return { q: `Triangle ABC is isosceles at A, ^A = ${a}°. Find ^B (degrees).`, ans: 90 - a / 2, unit: '°', hint: 'The two base angles share the rest of 180° equally.', sol: `^B = (180° − ${a}°) : 2 = ${90 - a / 2}°.`, set: {} }; },
      () => mcq('What is an isosceles triangle with a 60° angle?', ['Equilateral triangle', 'Isosceles right triangle', 'Obtuse triangle', 'Cannot be determined'], 'Whether the 60° angle is at the apex or the base, all three angles are 60°.', 'Try in turn: 60° at the apex, then at the base.', { bc: 7, h: 6, lech: 0 })]
  },
  {
    id: 'duong-xien', group: 'Triangles', name: 'Perpendicular and oblique segments', cam: [0, 0], flat: 'front', play: null,
    lead: 'From the top A of a pole, stretch a rope to the ground: which rope is shortest?',
    params: [P('h', 'Distance AH', 2, 8, 5, 0.5), P('hb', 'Projection HB', 0.5, 7, 3, 0.5), P('hc', 'Projection HC', 0.5, 7, 5.5, 0.5), CHK('compa', 'Draw the circle with centre A, radius AH', false)],
    draw(D, s, set) {
      const y = 0.03, A = V(0, s.h, 0), H = V(0, y, 0), B = V(-s.hb, y, 0), C = V(s.hc, y, 0), AB = Math.hypot(s.h, s.hb), AC = Math.hypot(s.h, s.hc);
      D.line(V(-8, y, 0), V(8, y, 0)); D.line(A, H, 'teal', 0.1); D.line(A, B, 'red', 0.07); D.line(A, C, 'yellow', 0.07); D.right(H, X(), Y()); D.dot(A); D.dot(H); if (s.compa) D.curve(A, s.h - y, X(), Y(), 'teal', 0.03);
      D.label(V(0, s.h + 0.5, 0), 'A', 'pt'); D.label(V(0, -0.5, 0.3), 'H', 'pt'); D.label(V(-s.hb, -0.5, 0.3), 'B', 'pt'); D.label(V(s.hc, -0.5, 0.3), 'C', 'pt'); D.label(V(8.4, 0, 0), 'd', 'pt');
      D.label(V(0, s.h * 0.45, 0), cm(s.h), 'dim'); D.label(mid(A, B).add(V(-0.8, 0.2, 0)), cm(AB), 'dim'); D.label(mid(A, C).add(V(0.8, 0.2, 0)), cm(AC), 'dim');
      const q = x => Math.max(0.5, Math.min(7, Math.round(x * 2) / 2)); D.handle(B, 'floor', x => set({ hb: q(-x) })); D.handle(C, 'floor', x => set({ hc: q(x) }));
      return { rows: [['Perpendicular AH', cm(s.h), 'teal'], ['Oblique AB', cm(AB), 'red'], ['Oblique AC', cm(AC), 'yellow'], ['Projections HB, HC', `${cm(s.hb)}, ${cm(s.hc)}`]], note: s.hb === s.hc ? 'HB = HC, so AB = AC. The perpendicular AH is still the shortest.' : `AH < ${s.hb < s.hc ? 'AB < AC' : 'AC < AB'}. The perpendicular is the shortest of all segments from A to d.` };
    },
    steps: ['Drag B and C along the ground to find where the rope is shortest.', 'Turn on the circle with centre A: why are B and C always outside it?', 'Conclude: the perpendicular is shorter than every oblique segment.'],
    ask: ['What is the distance from a point to a line?', 'A real-life example of the shortest perpendicular'],
    quiz: [
      () => { const h = ri(3, 8), k = ri(1, 4); return mcq(`From A draw AH perpendicular to d (H on d), AH = ${h} cm. M is on d, M ≠ H. Which length can AM not take?`, [`${h} cm`, `${h + k} cm`, `${h + k + 2} cm`, `${n1(h + 0.5)} cm`], `AM is oblique, so AM > AH = ${h} cm.`, 'Compare the oblique segment with the perpendicular.', { h }); },
      () => mcq('Triangle MNP is right-angled at M. Which side is longest?', ['NP', 'MN', 'MP', 'Cannot be determined'], 'NP is the hypotenuse, opposite the right angle (the largest angle).', 'The side opposite the largest angle is the longest side.', {})]
  },
  {
    id: 'trung-truc', group: 'Triangles', name: 'Perpendicular bisector of a segment', cam: [0, 1.569], flat: s => s.gap > 0 && s.gap < 100 ? null : 'top', tilt: [-0.45, 0.7], play: 'gap',
    lead: 'A point M on the perpendicular bisector is always equidistant from the endpoints.',
    params: [P('ab', 'Segment AB', 4, 12, 8, 0.5), P('y', 'Position of M along d', -4, 5, 3.5, 0.5), P('x', 'Offset of M from d', -3, 3, 0, 0.5), PC('gap', 'Fold the paper along d', 0)],
    draw(D, s, set) {
      const m = s.ab / 2, y = 0.03, O = fl(0, 0, y), F = p => rot(p, O, N(), -s.gap / 100 * Math.PI * 0.99), A = fl(-m, 0, y), B = F(fl(m, 0, y)), M = fl(s.x, s.y, y), w = Math.max(m, Math.abs(s.x)) + 0.9, y0 = Math.min(0, s.y) - 1.4, y1 = Math.max(0, s.y) + 1.1, on = !s.x;
      D.paper([[-w, y0], [0, y0], [0, y1], [-w, y1]].map(p => fl(...p, 0.01))); D.paper([[0, y0], [w, y0], [w, y1], [0, y1]].map(p => F(fl(...p, 0.01))));
      D.line(fl(0, y0 - 0.3, y), fl(0, y1 + 0.3, y), 'teal', 0.06); D.line(A, O); D.line(O, B); D.dot(A); D.dot(B); D.right(O, X().negate(), N()); D.tick(A, O, 1, A.clone().add(N())); D.tick(O, B, 1, F(fl(m, 1, y)));
      const MM = s.x > 0 ? F(M) : M; D.line(MM, A, 'red', 0.065); D.line(MM, B, on ? 'yellow' : 'ink', 0.065);
      if (A.distanceTo(B) < 0.3) D.label(outward(A, O), '$A \\equiv B$', 'pt'); else { D.label(outward(A, O), 'A', 'pt'); D.label(outward(B, O), 'B', 'pt'); } D.label(MM.clone().add(V(0.5, 0.3, -0.3)), 'M', 'pt'); D.label(fl(0, y1 + 0.8), 'd', 'pt'); D.label(fl(-0.5, -0.6), 'I', 'pt');
      if (s.gap < 2) D.handle(M, 'floor', (x, y2) => set({ x: Math.max(-3, Math.min(3, Math.round(x * 2) / 2)), y: Math.max(-4, Math.min(5, Math.round(y2 * 2) / 2)) })); else D.dot(MM, 'red', 0.16);
      const a = Math.hypot(s.x + m, s.y), b = Math.hypot(s.x - m, s.y);
      return { rows: [['MA', cm(a), 'red'], ['MB', cm(b), 'yellow'], ['IA = IB', cm(m)]], note: on ? 'M is on the perpendicular bisector of AB, so MA = MB.' : `MA ≠ MB, so M is not on the perpendicular bisector. M is closer to ${a < b ? 'A' : 'B'}.` };
    },
    steps: ['Set “Fold” to 0, drag M off d and compare MA, MB.', 'Move M back onto d and fold: does MA coincide with MB?', 'State the perpendicular bisector property and its converse.'],
    ask: ['How to construct a perpendicular bisector with ruler and compass', 'Where should a clinic equidistant from two villages be placed?'],
    quiz: [
      () => { const a = ri(4, 15); return { q: `M is on the perpendicular bisector of AB, MA = ${a} cm. Find MB (cm).`, ans: a, unit: 'cm', hint: 'A point on the perpendicular bisector is equidistant from the endpoints.', sol: `MB = MA = ${a} cm.`, set: { x: 0, gap: 100 } }; },
      () => { const a = ri(2, 6); return { q: `The perpendicular bisector of AB meets AB at I, IA = ${a} cm. Find AB (cm).`, ans: 2 * a, unit: 'cm', hint: 'I is the midpoint of AB.', sol: `AB = 2 · IA = ${2 * a} cm.`, set: { x: 0, ab: 2 * a, gap: 0 } }; }]
  },

  /* ================= QUAN HỆ, ĐỒNG QUY ================= */
  {
    id: 'bat-dang-thuc', group: 'Relations in triangles', name: 'Triangle inequality', cam: [0, 0], flat: 'front', play: 'khep',
    lead: 'Can three sticks close into a triangle? Lower the two side sticks to check.',
    params: [P('a', 'Thanh BC', 2, 10, 7), P('b', 'Thanh CA', 1, 10, 5), P('c', 'Thanh AB', 1, 10, 4), PC('khep', 'Close the two sticks', 55)],
    draw(D, s) {
      const { a, b, c } = s, y = 0.12, B = V(-a / 2, y, 0), C = V(a / 2, y, 0), ok = a < b + c && b < a + c && c < a + b, flat = a === b + c || b === a + c || c === a + b, ac = x => Math.acos(Math.max(-1, Math.min(1, x)));
      const be = ac((a * a + c * c - b * b) / 2 / a / c), ga = ac((a * a + b * b - c * c) / 2 / a / b), t = s.khep / 100, st = 1.85, e1 = st + (be - st) * t, e2 = st + (ga - st) * t;
      const A1 = V(B.x + c * Math.cos(e1), y + c * Math.sin(e1), 0), A2 = V(C.x - b * Math.cos(e2), y + b * Math.sin(e2), 0), z = ok ? 0 : 0.12;
      const up = ok ? 0 : 0.26 * t; if (!ok) { A1.z = z; A2.z = -z; A1.y += up; A2.y += up; }
      D.line(B, C, 'ink', 0.11); D.line(V(B.x, y + up, z), A1, 'red', 0.11); D.line(V(C.x, y + up, -z), A2, 'yellow', 0.11); D.dot(B, 'ink', 0.18); D.dot(C, 'ink', 0.18);
      D.label(V(0, -0.35, 0.5), 'BC = ' + cm(a), 'dim'); D.label(mid(B, A1).add(V(-0.7, 0.25, 0)), cm(c), 'dim'); D.label(mid(C, A2).add(V(0.7, 0.25, 0)), cm(b), 'dim'); D.label(B.clone().add(V(-0.5, -0.2, 0.2)), 'B', 'pt'); D.label(C.clone().add(V(0.5, -0.2, 0.2)), 'C', 'pt');
      if (ok && t > 0.98) { D.paper([B, C, A1], 'teal', 0.35); D.label(A1.clone().add(V(0, 0.5, 0)), 'A', 'pt'); }
      const [x, p, q] = [a, b, c].sort((m, n) => n - m), miss = x - p - q;
      return { rows: [['BC + CA > AB', `${a + b} ${a + b > c ? '>' : a + b === c ? '=' : '<'} ${c}  ${a + b > c ? 'true' : 'false'}`], ['AB + BC > CA', `${a + c} ${a + c > b ? '>' : a + c === b ? '=' : '<'} ${b}  ${a + c > b ? 'true' : 'false'}`], ['AB + CA > BC', `${b + c} ${b + c > a ? '>' : b + c === a ? '=' : '<'} ${a}  ${b + c > a ? 'true' : 'false'}`], ['Quick check', `longest side ${x}, other two together ${p + q}`]],
        note: ok ? 'It closes: each side is shorter than the sum of the other two.' : flat ? 'Three collinear points: the two sticks lie flat on the third and make no triangle.' : `It cannot close: ${cm(miss)} short for the two ends to touch.` };
    },
    steps: ['Predict: do 7, 5, 4 make a triangle? What about 9, 4, 3?', 'Close the sticks to check each prediction and record true/false in a table.', 'Find a quick test that needs only one comparison.'],
    ask: ['Given two sides 3 cm and 7 cm, in what range is the third side?', 'Set the model to three lengths that make no triangle and explain'],
    quiz: [
      () => { const a = ri(2, 7), b = ri(2, 7), ok = ri(0, 1), c = ok ? ri(Math.abs(a - b) + 1, Math.min(10, a + b - 1)) : Math.min(10, a + b + ri(0, 2)), real = c < a + b && c > Math.abs(a - b); return mcq(`Are the lengths ${a} cm, ${b} cm, ${c} cm the three sides of a triangle?`, real ? ['Yes', 'No'] : ['No', 'Yes'], `Compare the longest side ${Math.max(a, b, c)} with the sum of the other two ${a + b + c - Math.max(a, b, c)}.`, 'Compare the longest length with the sum of the other two.', { a, b, c, khep: 100 }); },
      () => { const x = ri(1, 3), y = ri(2 * x + 1, 9); return { q: `An isosceles triangle has two sides of length ${x} cm and ${y} cm. Find its perimeter (cm).`, ans: 2 * y + x, unit: 'cm', hint: `Is the third side ${x} or ${y}? Check the triangle inequality.`, sol: `${x} + ${x} < ${y} so the third side must be ${y} cm. Perimeter = ${y} + ${y} + ${x} = ${2 * y + x} cm.`, set: { a: Math.max(2, x), b: y, c: y, khep: 100 } }; }]
  },
  {
    id: 'dong-quy', group: 'Relations in triangles', name: 'Concurrent lines', cam: [0, 1.569], flat: s => s.kim ? null : 'top', tilt: [-0.2, 0.85], play: null,
    lead: 'Centroid, incentre, circumcentre, orthocentre: try balancing the card on a needle.',
    params: [SEL('loai', 'Line type', { tt: 'Three medians', pg: 'Three angle bisectors', tr: 'Three perpendicular bisectors', dc: 'Three altitudes' }, 'tt'), ...triParams, CHK('kim', 'Put the card on the needle', false, { look: [-0.3, 0.32] })],
    draw(D, s, set) {
      const [A, B, C] = triPts(s, 0.03), a = B.distanceTo(C), b = C.distanceTo(A), c = A.distanceTo(B), k = s.loai, G = A.clone().add(B).add(C).divideScalar(3);
      const foot = (p, u, v) => { const d = v.clone().sub(u); return u.clone().addScaledVector(d, p.clone().sub(u).dot(d) / d.lengthSq()); }, w3 = (x, y, z) => A.clone().multiplyScalar(x).addScaledVector(B, y).addScaledVector(C, z).divideScalar(x + y + z);
      const cA = Math.cos(angAt(A, B, C) * RAD), cB = Math.cos(angAt(B, A, C) * RAD), cC = Math.cos(angAt(C, A, B) * RAD);
      const Q = { tt: G, pg: w3(a, b, c), tr: w3(a * cA, b * cB, c * cC) }; Q.dc = A.clone().add(B).add(C).addScaledVector(Q.tr, -2); const I = Q[k], nm = { tt: 'G', pg: 'I', tr: 'O', dc: 'H' }[k];
      const off = G.clone().sub(I), L = off.length(), tilt = s.kim ? Math.min(0.55, L * 0.22) : 0, ax = L > 1e-3 ? V(off.z, 0, -off.x).negate() : X(), up = s.kim ? 3 : 0;
      const T = p => { const q = tilt ? rot(p, I, ax, -tilt) : p.clone(); q.y += up; return q; }; { const g = T(G); if (tilt && g.y > T(I).y) ax.negate(); }
      const tri = [A, B, C], ops = [[B, C], [C, A], [A, B]]; D.paper(tri.map(T)); tri.forEach((p, i) => D.line(T(p), T(tri[(i + 1) % 3]), 'ink', 0.06));
      const cols = ['red', 'yellow', 'teal'], ds = [];
      tri.forEach((p, i) => {
        const [u, v] = ops[i], lu = p.distanceTo(u), lv = p.distanceTo(v), e = k === 'tt' || k === 'tr' ? mid(u, v) : k === 'pg' ? u.clone().lerp(v, lu / (lu + lv)) : foot(p, u, v);
        if (k === 'tt' || k === 'tr') { D.tick(T(u), T(e), i + 1, T(p)); D.tick(T(e), T(v), i + 1, T(p)); }
        if (k === 'pg') for (const q of [u, v]) D.arc(T(p), T(q).sub(T(p)), T(e).sub(T(p)), 0.7 + i * 0.1, cols[i]);
        if (k === 'tr') { D.line(T(e), T(I), cols[i], 0.05); if (e.distanceTo(I) > 0.6) D.right(T(e), T(I).sub(T(e)), T(u).sub(T(e)), 0.35); D.dash(T(p), T(I)); ds.push(p.distanceTo(I)); }
        else { D.line(T(p), T(e), cols[i], 0.05); if (k === 'dc') { D.dash(T(p), T(I), cols[i]); D.dash(T(e), T(I), cols[i]); if (p.distanceTo(e) > 0.5 && e.distanceTo(u) > 0.05) D.right(T(e), T(p).sub(T(e)), T(u).sub(T(e)), 0.35); if (e.distanceTo(u) + e.distanceTo(v) > u.distanceTo(v) + 0.01) D.dash(T(e.distanceTo(u) < e.distanceTo(v) ? u : v), T(e)); } if (k === 'tt') { D.dot(T(e), cols[i], 0.09); D.label(T(outward(e, p, 0.5)), 'MNP'[i], 'pt'); } ds.push(k === 'pg' ? I.distanceTo(foot(I, u, v)) : p.distanceTo(k === 'tt' ? I : e)); }
      });
      const RX = T(I.clone().add(X())).sub(T(I)), RN = T(I.clone().add(N())).sub(T(I)); if (k === 'pg') D.curve(T(I), ds[0], RX, RN, 'red'); if (k === 'tr') D.curve(T(I), ds[0], RX, RN, 'red');
      D.dot(T(I), 'red', 0.17); D.label(T(I).add(V(0.45, 0.35, 0.3)), nm, 'pt'); tri.forEach((p, i) => D.label(T(outward(p, G, 0.65)), 'ABC'[i], 'pt'));
      if (s.kim) { D.line(V(I.x, 0, I.z), V(I.x, 2.95, I.z), 'ink', 0.07); D.dot(V(I.x, 0.05, I.z), 'ink', 0.3); } else triHandles(D, s, set);
      const AM = A.distanceTo(mid(B, C)), mx = Math.max(...[cA, cB, cC].map(x => Math.acos(x) / RAD)), where = mx > 90.4 ? 'lies outside the triangle (obtuse)' : mx > 89.6 ? (k === 'dc' ? 'coincides with the right-angle vertex' : 'is the midpoint of the hypotenuse') : 'lies inside the triangle (acute)';
      const rows = { tt: [['Median AM', cm(AM)], ['AG', cm(ds[0]), 'red'], ['Ratio AG : AM', `${n1(ds[0])} : ${n1(AM)} = 2/3`], ['BG, CG', `${cm(ds[1])}, ${cm(ds[2])}`]], pg: [['Distance from I to BC', cm(ds[0]), 'red'], ['Distance from I to CA', cm(ds[1]), 'yellow'], ['Distance from I to AB', cm(ds[2]), 'teal']], tr: [['OA', cm(ds[0])], ['OB', cm(ds[1])], ['OC', cm(ds[2])], ['Position of O', where]], dc: [['Altitude from A', cm(ds[0]), 'red'], ['Altitude from B', cm(ds[1]), 'yellow'], ['Altitude from C', cm(ds[2]), 'teal'], ['Position of H', where]] }[k];
      const base = { tt: 'The three medians meet at the centroid G, AG = ⅔ AM.', pg: 'I is equidistant from the three sides: the incentre.', tr: 'O is equidistant from the three vertices: the circumcentre.', dc: `The three altitudes meet at the orthocentre H, which ${where}.` }[k];
      return { rows, note: s.kim ? (L < 0.06 ? `The card balances because the needle is exactly at the centroid.` : `The card tilts: ${nm} is away from the centroid by ${cm(L)}. Only the centroid keeps it balanced.`) : base };
    },
    steps: ['Choose each line type and drag the vertices: do the three lines always meet?', 'Balance the card on the needle at each point. Which point holds it level?', 'Try obtuse, right and equilateral triangles and record the four points in a table.'],
    ask: ['When do the four special points coincide?', 'To place a fountain equidistant from three paths, which point do you use?'],
    quiz: [
      () => { const m = ri(2, 8) * 3; return { q: `G is the centroid of triangle ABC, median AM = ${m} cm. Find AG (cm).`, ans: m * 2 / 3, unit: 'cm', hint: 'AG = 2/3 · AM.', sol: `AG = 2/3 · ${m} = ${m * 2 / 3} cm.`, set: { loai: 'tt', kim: false } }; },
      () => { const g = ri(2, 8); return { q: `G is the centroid of triangle ABC, AM is a median, GM = ${g} cm. Find AG (cm).`, ans: 2 * g, unit: 'cm', hint: 'GM is one third of AM.', sol: `AG = 2 · GM = ${2 * g} cm.`, set: { loai: 'tt', kim: false } }; },
      () => mcq('Which point is equidistant from the three sides of a triangle?', ['The intersection of the three angle bisectors', 'The intersection of the three perpendicular bisectors', 'The centroid', 'The orthocentre'], 'The intersection of the three bisectors is the incentre, touching all three sides.', 'Equidistant from the sides is different from equidistant from the vertices.', { loai: 'pg', kim: false }),
      () => mcq('Three houses at the vertices of a triangle want a well equidistant from all three. Where?', ['The intersection of the three perpendicular bisectors', 'The intersection of the three angle bisectors', 'The centroid', 'The orthocentre'], 'The intersection of the perpendicular bisectors is equidistant from the vertices.', 'On which line do the points equidistant from the ends of a segment lie?', { loai: 'tr', kim: false })]
  }
];
