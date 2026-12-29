/* Tệp sinh tự động bởi i18n/build.mjs từ js/sims4.js – đừng sửa trực tiếp. */
/* Mô phỏng riêng cho từng bài chương VII (Đa thức một biến) và chương VIII (Xác suất). */
/** Đa thức hệ số viết từ bậc cao nhất, dạng LaTeX. */
const daThuc = c => {
  let out = '';
  c.forEach((v, i) => {
    const d = c.length - 1 - i; if (!v) return;
    const m = Math.abs(v), bien = d === 0 ? '' : d === 1 ? 'x' : `x^{${d}}`;
    out += (out ? (v < 0 ? ' - ' : ' + ') : v < 0 ? '-' : '') + (m === 1 && d ? '' : so(m)) + bien;
  });
  return out || '0';
};

{
  const G7 = 'Algebraic expressions and polynomials in one variable', G8 = 'Events and probability', ngang = { cam: [0, 0], flat: 'front' };
  const f = x => String(+(+x).toFixed(3));
  const CHIA = { a: [[1, 5, 6], [1, 2]], b: [[1, 0, 0, -8], [1, -2]], c: [[5, -3, -1, 7], [1, 0, 1]], d: [[2, -3, -3, 6, -2], [1, 0, -2]], e: [[3, 0, 0, -6, -5], [1, 3, -1]] };
  const BC = {
    gt1: ['The total is greater than 1', (i, j) => i + j > 1], b1: ['The total is 1', (i, j) => i + j === 1], b7: ['The total is 7', (i, j) => i + j === 7],
    h6: ['Both dice show 6', (i, j) => i === 6 && j === 6], h: ['The difference is 6', (i, j) => Math.abs(i - j) === 6], chan: ['The total is even', (i, j) => (i + j) % 2 === 0] };
  SIMS.push(
  /* ================= Bài 24 ================= */
  {
    id: 'bieu-thuc', group: G7, name: 'Expressions and their values', ...ngang, play: 'x',
    lead: 'One expression describes a whole family of figures; substitute numbers for the variable to get a particular value.',
    keo: 'Drag the corner of the rectangle to change x, or run the simulation to let x increase.',
    params: [SEL('bt', 'Quantity', { cv: 'Perimeter of a rectangle', dt: 'Area of the rectangle', duong: 'Distance travelled' }, 'cv'), P('x', 'Variable x', 0.5, 6, 2, 0.5, ''), P('y', 'Variable y (hours walking)', 0, 3, 1, 0.5, '', { if: s => s.bt === 'duong' })],
    draw(D, s, set) {
      const g = Bang(D), { x, y, bt } = s;
      if (bt === 'duong') {
        const L = 40 * x + 5 * y, k = 17 / 255, x0 = -8.5, xe = x0 + 40 * x * k;
        g.rect(x0, -0.3, 40 * x * k, 0.6, 'red', 0.9); if (y) g.rect(xe, -0.3, 5 * y * k, 0.6, 'yellow', 0.95);
        g.line(x0, -0.9, x0, 0.9, 'ink'); g.line(xe, -0.7, xe, 0.7, 'ink'); g.line(xe + 5 * y * k, -0.9, xe + 5 * y * k, 0.9, 'ink');
        g.text((x0 + xe) / 2, 1.1, `car: 40 · ${f(x)} = ${f(40 * x)} km`); if (y) g.text(xe + 5 * y * k / 2, -1.4, `walking: 5 · ${f(y)} = ${f(5 * y)} km`);
        g.text(0, 3.2, `$40x + 5y = 40 \\cdot ${so(x)} + 5 \\cdot ${so(y)} = ${so(L)}$`);
        g.grow(-9.5, -3, 9.5, 4.2);
        D.grab(g.at(xe, 0, 0.05), null, () => ({ move: gg => { const q = gg.wall(0); if (q) set({ x: within((q.x - x0) / k / 40, 0.5, 6, 0.5) }); } }));
        return { rows: [['Expression', '$40x + 5y$'], ['Variables', 'x (hours by car), y (hours on foot)'], ['Value', `${f(L)} km`, 'red']], note: 'Each pair of values of x and y gives one value of the expression.' };
      }
      const u = 1.1, w = x + 3, ox = -8.5, oy = -4, V1 = bt === 'cv' ? 4 * x + 6 : x * (x + 3);
      g.rect(ox, oy, w * u, x * u, bt === 'dt' ? 'teal' : 'paper', bt === 'dt' ? 0.55 : 0.8);
      if (bt === 'cv') [[0, 0, w, 0], [w, 0, w, x], [w, x, 0, x], [0, x, 0, 0]].forEach(([a, b, c, d]) => g.line(ox + a * u, oy + b * u, ox + c * u, oy + d * u, 'red', 0.11));
      for (let i = 1; i < w; i++) g.thin(ox + i * u, oy, ox + i * u, oy + x * u);
      for (let j = 1; j < x; j++) g.thin(ox, oy + j * u, ox + w * u, oy + j * u);
      g.text(ox + w * u / 2, oy - 0.7, `x + 3 = ${f(w)}`); g.text(ox - 1.1, oy + x * u / 2, `x = ${f(x)}`);
      const bieu = bt === 'cv' ? '2(x + x + 3) = 4x + 6' : 'x(x + 3)', thay = bt === 'cv' ? `4 \\cdot ${so(x)} + 6` : `${so(x)} \\cdot (${so(x)} + 3)`;
      g.text(1.5, 4, `$${bieu}$`); g.text(1.5, 2.6, `$${thay} = ${so(V1)}$`);
      g.grow(-10.4, -5.4, 9, 5);
      D.handle(g.at(ox + w * u, oy + x * u, 0.05), 'wall', (X1, Y1) => set({ x: within((Y1 - oy) / u, 0.5, 6, 0.5) }));
      return { rows: [['Expression', `$${bieu}$`], ['Thay x = ' + f(x), `$${thay}$`], ['Value', bt === 'cv' ? `${f(V1)} (units of length)` : `${f(V1)} (units of area)`, bt === 'cv' ? 'red' : 'teal']], note: 'x is a variable: it takes many values, each giving a different rectangle.' };
    },
    steps: ['Write the expression before looking, then check with x = 2 and x = 5.', 'Increase x by 1: how much does the perimeter grow? And the area?', 'Switch to distance: how many variables does the expression have?'],
    ask: ['How does a numerical expression differ from an algebraic expression?', 'Write the expression for the cost of x notebooks and y pens'],
    quiz: [
      () => { const x = ri(1, 6); return { q: `Evaluate $4x + 6$ at $x = ${x}$.`, ans: 4 * x + 6, unit: '', hint: 'Substitute x and calculate.', sol: `$4 \\cdot ${x} + 6 = ${4 * x + 6}$.`, set: { bt: 'cv', x } }; },
      () => { const x = ri(1, 6); return { q: `Evaluate $x(x + 3)$ at $x = ${x}$.`, ans: x * (x + 3), unit: '', hint: 'Work inside the brackets first.', sol: `$${x} \\cdot ${x + 3} = ${x * (x + 3)}$.`, set: { bt: 'dt', x } }; }]
  },
  /* ================= Bài 25 ================= */
  {
    id: 'da-thuc', group: G7, name: 'Values and zeros of a polynomial', ...ngang, play: 'x',
    lead: 'Let x move and the value P(x) changes; where P(x) = 0 is a zero.',
    keo: 'Drag the red point left and right to change x; change the three coefficients of the polynomial.',
    params: [P('a', 'Coefficient of x²', -2, 2, 1, 0.5, ''), P('b', 'Coefficient of x', -5, 5, -1, 0.5, ''), P('c', 'Constant term', -6, 6, -2, 0.5, ''), P('x', 'Value of x', -4, 4, 1, 0.1, '')],
    draw(D, s, set) {
      const g = Bang(D), { a, b, c, x } = s, Pv = t => +(a * t * t + b * t + c).toFixed(4), X1 = t => t * 2.2, Y1 = v => Math.max(-14, Math.min(14, v)) * 0.42;
      g.arrow(-9.6, 0, 10, 0, 'ink'); g.arrow(0, -6.2, 0, 6.6, 'ink'); g.text(10.6, 0, 'x'); g.text(0.9, 6.6, 'P(x)');
      for (let i = -4; i <= 4; i++) if (i) { g.line(X1(i), -0.15, X1(i), 0.15, 'ink'); g.text(X1(i), -0.65, String(i).replace('-', '−')); }
      for (let v = -12; v <= 12; v += 4) if (v) { g.thin(-9, Y1(v), 9, Y1(v)); g.text(-9.9, Y1(v), String(v).replace('-', '−')); }
      for (let i = -40; i < 40; i++) { const p = i / 10, q = (i + 1) / 10, u = Pv(p), v = Pv(q); if (Math.abs(u) <= 14 && Math.abs(v) <= 14) g.line(X1(p), Y1(u), X1(q), Y1(v), 'teal', 0.07); }
      const delta = b * b - 4 * a * c;
      const nghiem = a ? (delta < -1e-9 ? [] : delta < 1e-9 ? [-b / 2 / a] : [(-b - Math.sqrt(delta)) / 2 / a, (-b + Math.sqrt(delta)) / 2 / a].sort((p, q) => p - q)) : b ? [-c / b] : [];
      nghiem.filter(r => Math.abs(r) <= 4).forEach(r => g.dot(X1(r), 0, 'yellow', 0.25));
      const v = Pv(x); g.dash(X1(x), 0, X1(x), Y1(v), 'red'); g.dot(X1(x), Y1(v), 'red', 0.24);
      g.text(X1(x), Y1(v) + (v >= 0 ? 0.8 : -0.8), `$P(${so(x)}) = ${so(v, 2)}$`);
      g.grow(-10.8, -7, 11, 7.2);
      D.handle(g.at(X1(x), Y1(v), 0.05), 'wall', X2 => set({ x: within(X2 / 2.2, -4, 4, 0.1) }));
      const bac = a ? 2 : b ? 1 : 0, bt = daThuc([a, b, c]);
      return { rows: [['Polynomial', `$P(x) = ${bt}$`], ['Degree; leading coefficient', a || b || c ? `degree ${bac}; ${f(a || b || c)}` : 'The zero polynomial has no degree'], ['Constant term', f(c)], ['Value at x', `$P(${so(x)}) = ${so(v, 2)}$`, 'red'],
          ['Zeros', !a && !b ? (c ? 'There is no zero.' : 'Every number is a zero.') : nghiem.length ? nghiem.map(r => (Math.abs(r * 100 - Math.round(r * 100)) < 1e-6 ? '' : '≈ ') + f(+r.toFixed(2))).join(' ; ') : 'There is no zero.', 'yellow']],
        note: Math.abs(v) < 1e-9 ? `P(${f(x)}) = 0, so x = ${f(x)} is a zero.` : 'Yellow dots on the horizontal axis mark the zeros. The curve only helps follow the values; drawing it is not required in grade 7.' };
    },
    steps: ['Take x = −1; 0; 1; 2, make a table of values of $x^2 - x - 2$ and find the zeros.', 'Change the constant term: how do the zeros change?', 'Find coefficients for which the polynomial has no zero.'],
    ask: ['What is a zero of a polynomial?', 'How many zeros can a polynomial of degree 2 have at most?'],
    quiz: [
      () => { const x = ri(-3, 3); return { q: `Let $P(x) = x^2 - x - 2$. Calculate $P(${x})$.`, ans: x * x - x - 2, unit: '', hint: 'Put negative numbers in brackets when substituting.', sol: `$P(${x}) = ${x * x - x - 2}$.`, set: { a: 1, b: -1, c: -2, x } }; },
      () => { const r = ri(-4, 4), k = pick([2, 3, 5]); return { q: `Find the zero of the polynomial $${daThuc([k, -k * r])}$.`, ans: r, unit: '', hint: 'Set the polynomial equal to 0, then move terms.', sol: `The zero is x = ${r}.` }; }]
  },
  /* ================= Bài 26 ================= */
  {
    id: 'gach-dai-so', group: G7, name: 'Adding and subtracting polynomials with algebra tiles', ...ngang, play: 'gop',
    lead: 'Each tile is a monomial; two tiles of the same kind with opposite signs cancel.',
    keo: 'Change the coefficients of P and Q, choose add or subtract, then combine the tiles.',
    params: [SEL('pt', 'Operation', { cong: 'P + Q', tru: 'P − Q' }, 'cong'), P('a', 'P: coefficient of x²', -3, 3, 2, 1, ''), P('b', 'P: coefficient of x', -4, 4, -3, 1, ''), P('c', 'P: constant term', -4, 4, 2, 1, ''),
      P('d', 'Q: coefficient of x²', -3, 3, -1, 1, ''), P('e', 'Q: coefficient of x', -4, 4, 1, 1, ''), P('h', 'Q: constant term', -4, 4, -3, 1, ''), PC('gop', 'Combine tiles', 0)],
    draw(D, s) {
      const g = Bang(D), t = s.gop / 100, k = s.pt === 'tru' ? -1 : 1, Ps = [s.a, s.b, s.c], Qs = [s.d, s.e, s.h].map(v => v * k), R = Ps.map((v, i) => v + Qs[i]);
      const doc = innerWidth < 640, loai = [{ x0: doc ? -5.4 : -11.4, cy: doc ? 4.6 : 0, w: 1.6, h: 1.6, buoc: 1.8, ten: 'x²' }, { x0: doc ? -3 : 0.2, cy: doc ? -0.2 : 0, w: 0.55, h: 1.6, buoc: 0.75, ten: 'x' }, { x0: doc ? -3 : 6.8, cy: doc ? -4.6 : 0, w: 0.55, h: 0.55, buoc: 0.75, ten: '' }], cao = doc ? 0.42 : 1;
      const tile = (L, slot, dy, am) => { const x = L.x0 + slot * L.buoc, y = L.cy + dy * cao; g.rect(x, y - L.h / 2, L.w, L.h, am ? 'red' : 'teal', 0.85); if (L.ten) g.text(x + L.w / 2, y, L.ten, ''); };
      loai.forEach((L, i) => {
        const p = Ps[i], q = Qs[i], np = Math.abs(p), nq = Math.abs(q), trai = p * q < 0;
        if (t >= 1) { for (let j = 0; j < Math.abs(R[i]); j++) tile(L, j, 0, R[i] < 0); return; }
        for (let j = 0; j < np; j++) tile(L, j, 2.3 - 2.3 * t, p < 0);
        for (let j = 0; j < nq; j++) tile(L, j + (trai ? 0 : np * t), -2.3 + 2.3 * t - (trai ? 0.25 * t : 0), q < 0);
      });
      g.text(0, doc ? 7.8 : 4.6, `$P = ${daThuc(Ps)}$`);
      g.text(0, doc ? -7.2 : -4.4, `$${s.pt === 'tru' ? '-Q' : 'Q'} = ${daThuc(Qs)}$`);
      if (t >= 1) g.text(0, doc ? 6.5 : 2.6, `$P ${s.pt === 'tru' ? '-' : '+'} Q = ${daThuc(R)}$`);
      if (doc) g.grow(-6, -8, 6, 8.4); else g.grow(-11.8, -5.2, 11.8, 5.4);
      return { rows: [['P', `$${daThuc(Ps)}$`], ['Q', `$${daThuc([s.d, s.e, s.h])}$`], [s.pt === 'tru' ? 'P − Q' : 'P + Q', t >= 1 ? `$${daThuc(R)}$` : 'Combine the tiles to see.', 'teal']],
        note: s.pt === 'tru' ? 'Subtracting Q is adding −Q: every tile of Q changes colour.' : 'Blue tiles carry a plus sign, red tiles a minus sign. A blue and a red of the same kind remove each other.' };
    },
    steps: ['Predict the result for each kind of tile before combining.', 'Switch to P − Q and explain why Q\'s tiles change colour.', 'Find Q such that P + Q = 0.'],
    ask: ['How to set out the column subtraction of two polynomials', 'What are two opposite polynomials?'],
    quiz: [
      () => { const a = ri(-4, 4), b = ri(-4, 4); return { q: `In the sum $(${daThuc([a, 1])}) + (${daThuc([b, 2])})$, what is the coefficient of x?`, ans: a + b, unit: '', hint: 'Add the coefficients of the two first-degree terms.', sol: `${a} + (${b}) = ${a + b}.`, set: { pt: 'cong', a: 0, b: a, c: 1, d: 0, e: b, h: 2 } }; },
      () => mcq('The result of $(x^2 + 1) - (x^2 - x)$ is:', ['$x + 1$', '$2x^2 - x + 1$', '$1 - x$', '$x^2 + x + 1$'], 'Removing brackets after a minus sign changes the sign of every term.', '−(x² − x) = −x² + x.', { pt: 'tru', a: 1, b: 0, c: 1, d: 1, e: -1, h: 0 })]
  },
  /* ================= Bài 27 ================= */
  {
    id: 'nhan-da-thuc', group: G7, name: 'Multiplying polynomials with areas', ...ngang, play: 'tach',
    lead: 'The product (ax + b)(cx + d) is the area of a rectangle split into four pieces.',
    keo: 'Change the coefficients; run the simulation to separate the four area pieces.',
    params: [P('a', 'Coefficient a', 1, 3, 1, 1, ''), P('b', 'Number b', 0, 5, 2, 1, ''), P('c', 'Coefficient c', 1, 3, 1, 1, ''), P('d', 'Number d', 0, 5, 3, 1, ''), P('x', 'Length x (for drawing)', 1.5, 4, 2.5, 0.5, ''), PC('tach', 'Separate the pieces', 0)],
    draw(D, s) {
      const g = Bang(D), { a, b, c, d, x } = s, W = a * x + b, H = c * x + d, u = Math.min(14 / W, 8 / H), gap = s.tach / 100 * 1.4, ox = -W * u / 2 - gap / 2, oy = -H * u / 2 - gap / 2;
      const phan = (x0, y0, w, h, mau, ten) => { if (!w || !h) return; g.rect(x0, y0, w, h, mau, 0.75); g.text(x0 + w / 2, y0 + h / 2, `$${ten}$`); };
      phan(ox, oy + d * u + gap, a * x * u, c * x * u, 'teal', daThuc([a * c, 0, 0])); phan(ox, oy, a * x * u, d * u, 'yellow', daThuc([a * d, 0]));
      phan(ox + a * x * u + gap, oy + d * u + gap, b * u, c * x * u, 'red', daThuc([b * c, 0])); phan(ox + a * x * u + gap, oy, b * u, d * u, 'paper', `${b * d}`);
      g.text(ox + a * x * u / 2, oy + H * u + gap + 0.6, `$${daThuc([a, 0])}$`); if (b) g.text(ox + a * x * u + gap + b * u / 2, oy + H * u + gap + 0.6, `${b}`);
      g.text(ox - 0.9, oy + d * u + gap + c * x * u / 2, `$${daThuc([c, 0])}$`); if (d) g.text(ox - 0.9, oy + d * u / 2, `${d}`);
      const R = [a * c, a * d + b * c, b * d];
      g.text(0, -6, `$(${daThuc([a, b])})(${daThuc([c, d])}) = ${daThuc(R)}$`);
      g.grow(-9.4, -6.8, 9.4, 6);
      return { rows: [['The four products', `$${daThuc([a * c, 0, 0])}$ ; $${daThuc([a * d, 0])}$ ; $${daThuc([b * c, 0])}$ ; ${b * d}`], ['Combine first-degree terms', `$${daThuc([a * d, 0])} + ${daThuc([b * c, 0])} = ${daThuc([a * d + b * c, 0])}$`], ['Product', `$${daThuc(R)}$`, 'teal']], note: 'Multiply each term of one polynomial by each term of the other, matching the four pieces.' };
    },
    steps: ['Set a = c = 1, b = 2, d = 3 and predict the four areas.', 'Let b = d and observe: which squares appear?', 'Replace x by a number and compare the large area with the sum of the four pieces.'],
    ask: ['The rule for multiplying two polynomials', 'Expand (x + 1)² with a drawing'],
    quiz: [
      () => { const b = ri(1, 5), d = ri(1, 5); return { q: `In the product $(x + ${b})(x + ${d})$, what is the coefficient of x?`, ans: b + d, unit: '', hint: 'Two pieces contain x to the first power.', sol: `$x^2 + ${b + d}x + ${b * d}$.`, set: { a: 1, b, c: 1, d, tach: 100 } }; },
      () => mcq('The product $2x(x + 3)$ equals:', ['$2x^2 + 6x$', '$2x^2 + 3$', '$2x + 6$', '$8x^2$'], 'Multiply 2x by each term.', 'Distribute over both terms.', { a: 2, b: 0, c: 1, d: 3 })]
  },
  /* ================= Bài 28 ================= */
  {
    id: 'chia-da-thuc', group: G7, name: 'Long division of polynomials', ...ngang, play: 'buoc',
    lead: 'Divide the leading terms, multiply back, subtract, and repeat until the degree of the remainder is less than that of the divisor.',
    keo: 'Choose a division and run it step by step.',
    params: [SEL('vd', 'Division', { a: '(x² + 5x + 6) : (x + 2)', b: '(x³ − 8) : (x − 2)', c: '(5x³ − 3x² − x + 7) : (x² + 1)', d: '(2x⁴ − 3x³ − 3x² + 6x − 2) : (x² − 2)', e: '(3x⁴ − 6x − 5) : (x² + 3x − 1)' }, 'c'), PC('buoc', 'Divide step by step', 0)],
    draw(D, s) {
      const g = Bang(D), [A, B] = CHIA[s.vd], dA = A.length - 1, dB = B.length - 1, R = [...A], steps = [];
      for (let i = 0; i <= dA - dB; i++) {
        const q = R[i] / B[0]; if (!q) continue;
        const tru = A.map(() => 0); B.forEach((v, j) => { tru[i + j] = q * v; R[i + j] -= q * v; });
        steps.push({ q, bac: dA - dB - i, tru, du: [...R], tu: i });
      }
      const N = steps.length * 2, k = Math.floor(s.buoc / 100 * N + 1e-6), w = 2.9, x0 = -10, cot = i => x0 + i * w, hang = j => 4.2 - j * 1.45;
      const don = (v, d, dau) => (dau ? (v < 0 ? '-' : '+') : v < 0 ? '-' : '') + daThuc([Math.abs(v), ...Array(d).fill(0)]);
      const viet = (arr, y) => { let first = true; arr.forEach((v, i) => { if (v) { g.text(cot(i), y, `$${don(v, dA - i, !first)}$`); first = false; } }); if (first) g.text(cot(dA), y, '0'); };
      viet(A, hang(0));
      const xc = cot(dA) + w * 0.62;
      g.line(xc, hang(0) + 0.7, xc, hang(2) + 0.2, 'ink'); g.line(xc, hang(0) - 0.72, xc + 6.4, hang(0) - 0.72, 'ink');
      g.text(xc + 3.2, hang(0), `$${daThuc(B)}$`);
      const Q = Array(dA - dB + 1).fill(0); steps.slice(0, Math.ceil(k / 2)).forEach(st => Q[dA - dB - st.bac] = st.q);
      if (k) g.text(xc + 3.2, hang(1), `$${daThuc(Q)}$`);
      let row = 1;
      steps.forEach((st, n) => {
        if (k >= 2 * n + 1) { const y = hang(row++); viet(st.tru, y); g.text(cot(st.tu) - 1.6, y, '−', ''); g.line(cot(st.tu) - 1.2, y - 0.72, cot(dA) + 1.2, y - 0.72, 'ink', 0.03); }
        if (k >= 2 * n + 2) viet(st.du, hang(row++));
      });
      g.grow(-12, hang(2 * steps.length) - 0.8, xc + 7, 5.2);
      const thuong = Array(dA - dB + 1).fill(0); steps.forEach(st => thuong[dA - dB - st.bac] = st.q);
      const du = R, het = k >= N, dang = k ? steps[Math.ceil(k / 2) - 1] : null;
      return { rows: [['Working on', !k ? 'Not started.' : k % 2 ? `Find the term $${don(dang.q, dang.bac)}$ of the quotient, then multiply by the divisor.` : 'Subtract to get the new remainder.'], ['Quotient Q', het ? `$${daThuc(thuong)}$` : '…', 'teal'], ['Remainder R', het ? `$${daThuc(du)}$` : '…', 'red']],
        note: het ? `$A = B \\cdot (${daThuc(thuong)})${du.some(v => v) ? ` + (${daThuc(du)})` : ''}$. ${du.some(v => v) ? 'The remainder has lower degree than the divisor, so we stop.' : 'The remainder is 0: the division is exact.'}` : 'Run the simulation or drag the “Divide step by step” slider.' };
    },
    steps: ['Before each step, find the next term of the quotient yourself.', 'Explain why you must leave a gap for a missing degree.', 'Check again with the equality A = B · Q + R.'],
    ask: ['When does polynomial division stop?', 'How to divide a polynomial by a monomial'],
    quiz: [
      () => mcq('When dividing by $x^2 + 1$, the remainder can be:', ['$-6x + 10$', '$x^2$', '$2x^3$', '$x^2 - 1$'], 'The degree of the remainder must be less than 2.', 'Compare the degree of the remainder with that of the divisor.', { vd: 'c', buoc: 100 }),
      () => { const a = ri(2, 9), b = ri(2, 5); return { q: `Calculate $${a * b}x^5 : ${b}x^2$. What is the coefficient of the quotient?`, ans: a, unit: '', hint: 'Divide the coefficients and subtract the exponents.', sol: `The quotient is $${a}x^3$.` }; }]
  },
  /* ================= Bài 29 ================= */
  {
    id: 'xuc-xac', group: G8, name: 'Rolling two dice: kinds of events', cam: [-0.3, 0.8], play: null,
    lead: 'The 36-cell table lists every outcome; yellow cells are outcomes that make the event happen.',
    keo: 'Press “Roll” on the right to roll two dice.',
    params: [SEL('bc', 'Event', Object.fromEntries(Object.entries(BC).map(([k, v]) => [k, v[0]])), 'b7', { apply: s => { s.cnt = 0; s.hit = 0; } }), AN('u', 3, 1, 6), AN('v', 4, 1, 6), AN('lan', 100, 0, 100), AN('cnt', 0, 0, 1e6), AN('hit', 0, 0, 1e6)],
    draw(D, s, set) {
      const [ten, ok] = BC[s.bc], t = s.lan / 100, h = 1.15;
      const PIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
      const die = (cx, val, spin, mau) => {
        const q = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0.6).normalize(), (1 - t) * spin), c = V(cx, h + 0.02 + Math.sin(Math.PI * t) * 2.2, 0.6);
        const con = [1, 2, 3, 4, 5, 6].filter(x => x !== val && x !== 7 - val), fr = con[0], rg = con.find(x => x !== fr && x !== 7 - fr);
        const at = (n, a, b, i, j, lift) => V(...n).multiplyScalar(h + lift).addScaledVector(V(...a), i).addScaledVector(V(...b), j).applyQuaternion(q).add(c);
        [[[0, 1, 0], [1, 0, 0], [0, 0, -1], val], [[0, -1, 0], [1, 0, 0], [0, 0, 1], 7 - val], [[0, 0, 1], [1, 0, 0], [0, 1, 0], fr], [[0, 0, -1], [-1, 0, 0], [0, 1, 0], 7 - fr], [[1, 0, 0], [0, 0, -1], [0, 1, 0], rg], [[-1, 0, 0], [0, 0, 1], [0, 1, 0], 7 - rg]].forEach(([n, a, b, num]) => {
          const face = [at(n, a, b, -h, -h, 0), at(n, a, b, h, -h, 0), at(n, a, b, h, h, 0), at(n, a, b, -h, h, 0)];
          D.face(face, mau, false); face.forEach((p, i) => D.line(p, face[(i + 1) % 4], 'ink', 0.04));
          /* Chấm là hình tròn phẳng dán trên mặt, không lòi ra ngoài cạnh xúc xắc. */
          PIP[num].forEach(([i, j]) => D.paper([...Array(12)].map((_, k) => at(n, a, b, i * h * 0.55 + 0.17 * Math.cos(k * Math.PI / 6), j * h * 0.55 + 0.17 * Math.sin(k * Math.PI / 6), 0.015)), 'ink'));
        });
      };
      die(-6.4, Math.round(s.u), Math.PI * 4, 'paper'); die(-3, Math.round(s.v), -Math.PI * 5, 'yellow');
      const o = 0.2, c = 1.05;
      let thuan = 0;
      for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) {
        const x = o + (j - 1) * c, y = 3 - (i - 1) * c, cell = [fl(x, y, 0.03), fl(x + c * 0.92, y, 0.03), fl(x + c * 0.92, y - c * 0.92, 0.03), fl(x, y - c * 0.92, 0.03)], good = ok(i, j), now = t >= 1 && i === Math.round(s.u) && j === Math.round(s.v);
        if (good) thuan++;
        D.paper(cell, now ? 'red' : good ? 'yellow' : 'paper'); cell.forEach((p, k) => D.stroke(p, cell[(k + 1) % 4], 'ink', 0.018));
      }
      for (let i = 1; i <= 6; i++) { D.label(fl(o + (i - 0.55) * c, 3.6, 0.1), `${i}`, 'dim'); D.label(fl(o - 0.55, 3 - (i - 0.55) * c, 0.1), `${i}`, 'dim'); }
      D.label(fl(o + 3 * c, 4.6, 0.1), 'yellow die', 'dim'); D.label(fl(o - 1.2, 0, 0.1), 'white', 'dim');
      D.grow(V(-8.2, 0, -5), V(7, 4, 4.4));
      D.label(V(-4.7, 4.6, 0.6), t >= 1 ? `${s.u} + ${s.v} = ${s.u + s.v}` : '…', 'dim');
      const gieo = () => {
        if (s.lan < 100) return;
        set({ u: ri(1, 6), v: ri(1, 6), lan: 0 });
        glide(s, set, 'lan', 100, 1, 1100, () => set({ cnt: s.cnt + 1, hit: s.hit + (BC[s.bc][1](s.u, s.v) ? 1 : 0) }));
      };
      D.dock('right', { items: [{ icon: 'turn', label: 'Gieo', tap: gieo }] });
      const loai = thuan === 36 ? 'Certain event' : thuan === 0 ? 'Impossible event' : 'Random event';
      return { rows: [['Event', ten], ['Kind', loai, 'teal'], ['Outcomes that make the event happen', `${thuan} / 36 cells`, 'yellow'], ['Rolled', `${s.cnt} times, the event happened ${s.hit} times`, 'red']], note: thuan === 36 ? 'Every cell is yellow: however you roll, the event happens.' : thuan === 0 ? 'No yellow cell: the event never happens.' : 'There are yellow and white cells: we cannot know in advance whether this roll makes it happen.' };
    },
    steps: ['Guess the kind of each event before looking at the table.', 'Roll 10 times for “The total is 7” and record how often it happens.', 'Think of another certain event and another impossible event.'],
    ask: ['Tell the three kinds of events apart', 'Give an example of a random event in daily life'],
    quiz: [
      () => mcq('What kind of event is “the total on two dice is greater than 1”?', ['Certain', 'Impossible', 'Random', 'Not an event'], 'The smallest total is 2.', 'What is the smallest possible total?', { bc: 'gt1' }),
      () => mcq('What kind of event is “the difference on two dice equals 6”?', ['Impossible', 'Certain', 'Random', 'Equally likely'], 'The largest difference is 6 − 1 = 5.', 'What is the largest possible difference?', { bc: 'h' })]
  },
  /* ================= Bài 30 ================= */
  {
    id: 'vong-quay', group: G8, name: 'The wheel and probability', ...ngang, play: null,
    lead: 'Equal parts are equally likely; the more you spin, the closer the winning rate gets to the probability.',
    keo: 'Press “Spin” (once) or “×100” (a hundred times) on the right; change the number of parts and red parts.',
    params: [P('n', 'Number of equal parts', 2, 12, 8, 1, '', { apply: s => { s.k = Math.min(s.k, s.n); s.lan = 0; s.trung = 0; } }), P('k', 'Number of red parts', 0, 12, 3, 1, '', { apply: s => { s.k = Math.min(s.k, s.n); s.lan = 0; s.trung = 0; } }), AN('goc', 0, -1e9, 1e9), AN('lan', 0, 0, 1e7), AN('trung', 0, 0, 1e7)],
    draw(D, s, set) {
      const g = Bang(D), n = Math.round(s.n), k = Math.min(n, Math.round(s.k)), step = 360 / n, C = [-4.6, -0.2], R = 4.4;
      const at = (deg, r) => [C[0] + r * Math.sin(deg * RAD), C[1] + r * Math.cos(deg * RAD)];
      for (let i = 0; i < n; i++) {
        const a = s.goc + i * step, m = Math.max(2, Math.ceil(step / 8)), pts = [C];
        for (let j = 0; j <= m; j++) pts.push(at(a + step * j / m, R));
        D.paper(pts.map(p => g.at(p[0], p[1], -0.05)), i < k ? 'red' : 'teal', 0.9);
        g.line(...C, ...at(a, R), 'ink', 0.05);
        for (let j = 1; j <= m; j++) g.line(...pts[j], ...pts[j + 1], 'ink', 0.05);
        g.text(...at(a + step / 2, R * 0.68), `${i + 1}`);
      }
      g.dot(...C, 'ink', 0.3);
      g.poly([[C[0] - 0.45, C[1] + R + 0.85], [C[0] + 0.45, C[1] + R + 0.85], [C[0], C[1] + R - 0.25]], 'yellow', 1);
      const H = 7, y0 = -4.2, p = k / n, q = s.lan ? s.trung / s.lan : 0;
      [[3, p, 'red', 'Probability', `${ps(k, n)}`], [6.6, q, 'yellow', 'Spins', s.lan ? f(+q.toFixed(3)) : '—']].forEach(([x, v, c, ten, val]) => {
        if (v) g.rect(x - 0.8, y0, 1.6, v * H, c, 0.9); g.rect(x - 0.8, y0, 1.6, H, 'paper', 0.08);
        g.text(x, y0 - 0.7, ten); g.text(x, y0 + Math.max(v * H, 0) + 0.7, val.includes('frac') ? `$${val}$` : val);
      });
      g.line(1.9, y0 + p * H, 7.7, y0 + p * H, 'red', 0.04);
      g.grow(-10, -5.6, 8.6, 5.6);
      const trongKim = goc => Math.floor((((-goc) % 360) + 360) % 360 / step);
      const quay = () => { if (s.dang) return; s.dang = true; glide(s, set, 'goc', s.goc + 720 + Math.random() * 360, 0.1, 1500, () => { s.dang = false; set({ lan: s.lan + 1, trung: s.trung + (trongKim(s.goc) < k ? 1 : 0) }); }); };
      const nhieu = () => { if (s.dang) return; let hit = 0; for (let i = 0; i < 100; i++) if (ri(0, n - 1) < k) hit++; set({ lan: s.lan + 100, trung: s.trung + hit }); };
      D.dock('right', { items: [{ icon: 'turn', label: 'Quay', tap: quay }, { icon: 'turn', label: '×100', tap: nhieu }, { icon: 'flip', label: 'Clear', tap: () => set({ lan: 0, trung: 0 }) }] });
      return { rows: [['Probability that the pointer lands on red', `$\\frac{${k}}{${n}}$${k && k < n && UCLN(k, n) > 1 ? ` = $${ps(k, n)}$` : ''}`, 'red'], ['Number of spins', `${s.lan}`], ['Times landing on red', `${s.trung}`], ['Winning rate', s.lan ? f(+q.toFixed(3)) : 'Not spun yet', 'yellow']],
        note: k === 0 ? 'No red part: an impossible event, probability 0.' : k === n ? 'The whole wheel is red: a certain event, probability 1.' : 'Each part is an equally likely outcome. A few spins may differ a lot; hundreds of spins come closer.' };
    },
    steps: ['Predict the probability, spin 10 times and compare.', 'Press “×100” a few times: how does the winning rate change?', 'Make a wheel with a certain event and a wheel with an impossible event.'],
    ask: ['What is the probability of an event?', 'If 10 spins do not win, is the next one bound to win?'],
    quiz: [
      () => { const n = pick([4, 5, 8, 10]), k = ri(1, n - 1); return { q: `A wheel divided into ${n} equal parts, ${k} of them red. What is the probability that the pointer lands on red? (as a decimal)`, ans: k / n, unit: '', hint: 'Number of red parts divided by the total number of parts.', sol: `${k} : ${n} = ${so(k / n)}.`, set: { n, k } }; },
      () => mcq('Roll a fair die; the probability of a 6 is:', ['$\\frac{1}{6}$', '$\\frac{1}{2}$', '$\\frac{5}{6}$', '1'], 'The six faces are equally likely.', 'How many equally likely outcomes are there?', { n: 6, k: 1 })]
  });
}
