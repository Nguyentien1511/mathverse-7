/* Tệp sinh tự động bởi i18n/build.mjs từ js/sims2.js – đừng sửa trực tiếp. */
/* Mô phỏng riêng cho từng bài chương I (Số hữu tỉ) và chương II (Số thực).
   Bảng vẽ là mặt phẳng đứng: x sang phải, y lên trên. */
const Bang = D => {
  const at = (x, y, z = 0) => V(x, y, z);
  const b = {
    at,
    line: (x1, y1, x2, y2, c = 'ink', w = 0.045) => D.line(at(x1, y1), at(x2, y2), c, w),
    thin: (x1, y1, x2, y2, c = 'teal') => D.stroke(at(x1, y1, -0.01), at(x2, y2, -0.01), c, 0.018),
    dash: (x1, y1, x2, y2, c = 'ink') => D.dash(at(x1, y1), at(x2, y2), c),
    dot: (x, y, c = 'ink', r = 0.15) => D.dot(at(x, y, 0.02), c, r),
    text: (x, y, s, cls = 'dim') => D.label(at(x, y), s, cls),
    grow: (x1, y1, x2, y2) => D.grow(at(x1, y1), at(x2, y2)),
    poly: (pts, c = 'paper', op = 1, edge = 'ink', w = 0.035) => {
      D.paper(pts.map(p => at(p[0], p[1], -0.05)), c, op);
      if (edge) pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; D.line(at(p[0], p[1]), at(q[0], q[1]), edge, w); });
    },
    rect: (x, y, w, h, c, op, edge) => b.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, op, edge),
    arrow: (x1, y1, x2, y2, c = 'red', w = 0.07) => {
      const len = Math.hypot(x2 - x1, y2 - y1); if (len < 0.05) return;
      const a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(0.38, len * 0.6);
      D.line(at(x1, y1), at(x2, y2), c, w);
      for (const k of [-1, 1]) D.line(at(x2, y2), at(x2 - h * Math.cos(a + k * 0.45), y2 - h * Math.sin(a + k * 0.45)), c, w);
    },
    /* Vùng nắm: chạm để làm một việc, không kéo. */
    tapArea: (pts, tap) => D.grab(null, pts.map(p => at(...p)), () => ({ move() {}, tap }))
  };
  return b;
};
/** Trục số từ lo đến hi, mỗi đơn vị dài u và chia parts phần. */
const trucSo = (b, y, lo, hi, u, parts = 1, x0 = 0, cach = 1) => {
  b.arrow(x0 + lo * u - 0.5, y, x0 + hi * u + 0.8, y, 'ink', 0.05);
  for (let i = lo * parts; i <= hi * parts; i++) {
    const x = x0 + i / parts * u, big = i % parts === 0;
    b.line(x, y - (big ? 0.24 : 0.12), x, y + (big ? 0.24 : 0.12), 'ink', big ? 0.05 : 0.028);
    if (big && (i / parts) % cach === 0) b.text(x, y - 0.75, String(i / parts).replace('-', '−'));
  }
};
const UCLN = (a, b) => b ? UCLN(b, a % b) : Math.abs(a);
/** Số trong công thức: dấu phẩy thập phân. */
const so = (x, d = 4) => String(+(+x).toFixed(d)).replace('.', '.');
const ngoac = x => x < 0 ? `(${so(x)})` : so(x);
/** Phân số tối giản dạng LaTeX. */
const ps = (n, d) => { const g = UCLN(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? `${n}` : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; };

{
  const G1 = 'Rational numbers', G2 = 'Real numbers', ngang = { cam: [0, 0], flat: 'front' };
  SIMS.push(
  /* ================= Bài 1 ================= */
  {
    id: 'truc-huu-ti', group: G1, name: 'Rational numbers on the number line', ...ngang, play: null,
    lead: 'Divide the unit segment into equal parts to place the point of a rational number.',
    keo: 'Drag the red point A along the number line; change the number of parts in each unit.',
    params: [P('n', 'Parts in each unit (denominator)', 1, 8, 3, 1, 'parts'), P('k', 'Number of parts from O (numerator)', -24, 24, 4, 1, ''), CHK('dem', 'Count the parts', true), CHK('doi', 'Show the opposite number', true)],
    draw(D, s, set) {
      const b = Bang(D), u = 2.6, n = s.n, k = Math.max(-3 * n, Math.min(3 * n, s.k)), v = k / n;
      trucSo(b, 0, -3, 3, u, n); b.text(0, -1.45, 'O', 'pt');
      if (s.dem) for (let i = 0; i < Math.abs(k); i++) {
        const p = Math.sign(k) * i / n * u, q = Math.sign(k) * (i + 1) / n * u, h = Math.min(0.7, Math.abs(q - p) * 0.6);
        b.line(p, 0.22, (p + q) / 2, 0.22 + h, 'red', 0.03); b.line((p + q) / 2, 0.22 + h, q, 0.22, 'red', 0.03);
      }
      b.dot(v * u, 0, 'red', 0.2); b.text(v * u, 1.75, `$A = ${ps(k, n)}$`);
      if (s.doi && k) { b.dot(-v * u, 0, 'teal', 0.2); b.dash(-v * u, 0, -v * u, 2.4, 'teal'); b.text(-v * u, 2.8, `$B = ${ps(-k, n)}$`); }
      b.grow(-3 * u - 1, -1.8, 3 * u + 1, 3.3);
      D.handle(b.at(v * u, 0, 0.05), 'wall', x => set({ k: Math.max(-3 * s.n, Math.min(3 * s.n, Math.round(x / u * s.n))) }));
      return { rows: [['Point A represents', `$${ps(k, n)}$`, 'red'], ['Decimal form', `$${k % n && [3, 6, 7].includes(n / UCLN(k, n)) ? '\\approx ' : ''}${so(v)}$`], ['Its opposite', `$${ps(-k, n)}$`, 'teal'], ['Position', k > 0 ? 'To the right of O: a positive rational number.' : k < 0 ? 'To the left of O: a negative rational number.' : 'At O: the number 0.']],
        note: k ? `From O go ${Math.abs(k)} parts to the ${k > 0 ? 'right' : 'left'}, each part being $\\frac{1}{${n}}$ of a unit. The two opposite points A, B are equally far from O.` : 'The number 0 is neither positive nor negative.' };
    },
    steps: ['Divide each unit into 3 parts, put A at $\\frac{4}{3}$ and read the opposite number.', 'Find three different fractions for the same point (change the number of parts).', 'Drag A left and right and work out how to compare two rational numbers on the number line.'],
    ask: ['What is a rational number? Is an integer a rational number?', 'How to compare two negative rational numbers'],
    quiz: [
      () => { const n = pick([2, 4, 5]), k = ri(1, 2 * n); return { q: `The unit segment is divided into ${n} equal parts. Point M is to the left of O, ${k} parts from O. Which number does M represent? (write a decimal)`, ans: -k / n, unit: '', hint: 'To the left of O are the negative numbers.', sol: `M represents $-\\frac{${k}}{${n}} = ${so(-k / n)}$.`, set: { n, k: -k } }; },
      () => mcq('What is the opposite of $-\\frac{3}{4}$?', ['$\\frac{3}{4}$', '$-\\frac{4}{3}$', '$\\frac{4}{3}$', '$-\\frac{3}{4}$'], 'Two opposite numbers are equally far from O, on either side.', 'Change the sign of the given number.', { n: 4, k: -3, doi: true }),
      () => mcq('On the number line, which number lies to the left of the other: $-2.5$ or $-2.125$?', ['$-2.5$', '$-2.125$', 'The two numbers coincide', 'They cannot be compared'], 'Since $2.5 > 2.125$, we get $-2.5 < -2.125$.', 'The smaller number lies to the left.', { n: 8, k: -20 })]
  },
  /* ================= Bài 2 ================= */
  {
    id: 'phep-tinh-huu-ti', group: G1, name: 'Adding, subtracting, multiplying and dividing rational numbers', ...ngang, play: 'chay',
    lead: 'Add and subtract with arrows on the number line; multiply with areas; divide by counting how many times it fits.',
    keo: 'Choose an operation, change the two numbers and run the simulation.',
    params: [SEL('pt', 'Operation', { cong: 'Add', tru: 'Subtract', nhan: 'Multiply', chia: 'Divide' }, 'cong'), P('a', 'Number a', -6, 6, 2.5, 0.5, ''), P('b', 'Number b', -6, 6, -4, 0.5, ''), PC('chay', 'Animate the operation', 100)],
    draw(D, s, set) {
      const g = Bang(D), t = s.chay / 100, { a, b } = s, pt = s.pt;
      const dau = v => v > 0 ? 'positive' : v < 0 ? 'negative' : 'equals 0';
      if (pt === 'cong' || pt === 'tru') {
        const d = pt === 'tru' ? -b : b, r = a + d, R = Math.max(4, Math.ceil(Math.max(Math.abs(a), Math.abs(r), Math.abs(d)))), u = 9 / R, t1 = Math.min(1, t * 2), t2 = Math.max(0, t * 2 - 1);
        trucSo(g, 0, -R, R, u, 1, 0, R > 7 ? 2 : 1);
        g.arrow(0, 1.1, a * u * t1, 1.1, 'teal', 0.09); g.text(a * u / 2, 1.75, `$a = ${so(a)}$`);
        if (t1 === 1) { g.arrow(a * u, 2.7, (a + d * t2) * u, 2.7, 'red', 0.09); g.text((a + d / 2) * u, 3.4, pt === 'tru' ? `$-b = ${so(d)}$` : `$b = ${so(b)}$`); g.dash(a * u, 1.1, a * u, 2.7, 'teal'); }
        if (t >= 1) { g.dot(r * u, 0, 'red', 0.22); g.dash(r * u, 0, r * u, 2.7, 'red'); g.text(r * u, -1.75, `Result: $${so(r)}$`); }
        g.grow(-10, -2.2, 10, 4);
        return { rows: [['Operation', pt === 'tru' ? `$${so(a)} - ${ngoac(b)} = ${so(a)} + ${ngoac(-b)} = ${so(r)}$` : `$${so(a)} + ${ngoac(b)} = ${so(r)}$`, 'red'], ['Sign of the result', `Result ${dau(r)}.`]],
          note: pt === 'tru' ? 'Subtracting a number is adding its opposite: the red arrow points opposite to b.' : 'Positive numbers go right, negative numbers go left. The tip of the second arrow shows the result.' };
      }
      if (pt === 'nhan') {
        const r = a * b, u = 1.25, w = Math.abs(a) * u, h = Math.abs(b) * u, x = -w / 2, y = -h / 2;
        if (w && h) {
          g.rect(x, y, w * t, h, r < 0 ? 'red' : 'teal', 0.45, null);
          g.rect(x, y, w, h, 'paper', 0.12);
          for (let i = 1; i < Math.abs(a); i++) g.thin(x + i * u, y, x + i * u, y + h);
          for (let i = 1; i < Math.abs(b); i++) g.thin(x, y + i * u, x + w, y + i * u);
        }
        g.text(0, y - 0.7, `$|a| = ${so(Math.abs(a))}$`); g.text(x - 1.4, 0, `$|b| = ${so(Math.abs(b))}$`);
        g.text(0, h / 2 + 0.8, t >= 1 ? `$${so(a)} \\cdot ${ngoac(b)} = ${so(r)}$` : `$${so(a)} \\cdot ${ngoac(b)} = ?$`);
        g.grow(-6, -5, 6, 5);
        return { rows: [['Area of the rectangle', `$${so(Math.abs(a))} \\cdot ${so(Math.abs(b))} = ${so(Math.abs(r))}$`], ['Sign', a * b < 0 ? 'The signs differ: the product is negative (shaded red).' : a * b > 0 ? 'The signs are the same: the product is positive (shaded blue).' : 'A factor is 0: the product is 0.'], ['Product', `$${so(r)}$`, r < 0 ? 'red' : 'teal']], note: 'The absolute value of the product is the area; the sign of the product follows the signs of the two factors.' };
      }
      if (!b) { g.text(0, 0, 'Cannot divide by 0'); g.grow(-6, -4, 6, 4); return { rows: [['Operation', 'Undefined because the divisor is 0.']], note: 'Change the divisor b to a non-zero number.' }; }
      const q = a / b, u = 1.6, L = Math.abs(a) * u, m = Math.abs(b) * u, x = -L / 2, count = Math.abs(a / b), shown = count * t;
      if (L) g.rect(x, 0.8, L, 0.9, 'paper');
      g.text(0, 2.4, `$|a| = ${so(Math.abs(a))}$`);
      for (let i = 0; i < Math.ceil(shown - 1e-9); i++) {
        const part = Math.min(1, shown - i);
        g.rect(x + i * m, -0.6, m * part, 0.9, i % 2 ? 'yellow' : 'teal', 0.75);
        if (part === 1 && i < 12) g.text(x + (i + 0.5) * m, -1.3, `${i + 1}`);
      }
      g.text(0, -2.4, `Each segment has length $|b| = ${so(Math.abs(b))}$`);
      if (t >= 1) g.text(0, 3.5, `$${so(a)} : ${ngoac(b)} = ${Number.isInteger(q * 2) ? so(q) : ps(a * 2, b * 2)}$`);
      g.grow(-7, -3, 7, 4.2);
      return { rows: [['Number of segments that fit', `$${so(Math.abs(a))} : ${so(Math.abs(b))} ${count % 1 ? '\\approx ' : '= '}${so(count, 2)}$`], ['Sign', q < 0 ? 'The signs differ: the quotient is negative.' : q > 0 ? 'The signs are the same: the quotient is positive.' : 'The dividend is 0: the quotient is 0.'], ['Quotient', `$${ps(a * 2, b * 2)}$`, q < 0 ? 'red' : 'teal']], note: 'To divide a by b, find how many segments of length |b| fit into |a|, then attach the sign.' };
    },
    steps: ['Predict the result of $2.5 + (-4)$, then run the simulation to check.', 'Compare $a - b$ with $a + (-b)$ by switching between “Add” and “Subtract”.', 'Change the signs of the two numbers in multiplication and division and work out the sign rule.'],
    ask: ['Why is negative times negative positive?', 'How to add two rational numbers with different denominators'],
    quiz: [
      () => { const a = ri(-9, 9) / 2, b = ri(-9, 9) / 2; return { q: `Calculate $${so(a)} + ${ngoac(b)}$.`, ans: a + b, unit: '', hint: 'A negative number goes to the left.', sol: `The result is $${so(a + b)}$.`, set: { pt: 'cong', a, b } }; },
      () => { const a = ri(-9, 9) / 2, b = pick([-3, -2, -1.5, 1.5, 2, 3]); return { q: `Calculate $${so(a)} \\cdot ${ngoac(b)}$.`, ans: a * b, unit: '', hint: 'Decide the sign first, then multiply the absolute values.', sol: `The result is $${so(a * b)}$.`, set: { pt: 'nhan', a, b } }; },
      () => { const b = pick([-2, -1.5, 1.5, 2]), q = pick([-4, -3, -2, 2, 3, 4]), a = b * q; return { q: `Calculate $${so(a)} : ${ngoac(b)}$.`, ans: q, unit: '', hint: 'Count how many times |b| fits into |a|, then attach the sign.', sol: `The result is $${so(q)}$.`, set: Math.abs(a) <= 6 ? { pt: 'chia', a, b } : {} }; }]
  },
  /* ================= Bài 3 ================= */
  {
    id: 'luy-thua', group: G1, name: 'Powers as cubes of blocks', cam: [-0.55, 0.55], play: 'xep',
    lead: 'Each time the exponent goes up by 1, the number of blocks is multiplied by a.',
    keo: 'Change the base and the exponent; run the simulation to stack the blocks one by one.',
    params: [P('a', 'Base a', 2, 5, 3, 1, ''), P('n', 'Exponent n', 0, 4, 3, 1, ''), PC('xep', 'Stack blocks', 100)],
    draw(D, s) {
      const a = Math.round(s.a), n = Math.round(s.n), total = a ** n, shown = Math.max(1, Math.round(total * s.xep / 100));
      const blocks = n === 4 ? a : 1, wide = n ? a : 1, deep = n >= 2 ? a : 1, tall = n >= 3 ? a : 1, W = blocks * wide + (blocks - 1), x0 = -W / 2 + 0.5, z0 = -deep / 2 + 0.5;
      for (let i = 0; i < shown; i++) {
        const x = i % wide, z = Math.floor(i / wide) % deep, y = Math.floor(i / (wide * deep)) % tall, k = Math.floor(i / (wide * deep * tall));
        D.cube(V(x0 + k * (wide + 1) + x, y + 0.5, z0 + z), (n === 4 ? k : y) % 2 ? 'yellow' : 'teal');
      }
      D.grow(V(-W / 2, 0, -deep / 2), V(W / 2, tall + 1.6, deep / 2));
      D.label(V(0, tall + 1.2, 0), `$${a}^{${n}} = ${total}$`, 'dim');
      if (n) D.label(V(x0 + (wide - 1) / 2, 0.1, deep / 2 + 0.7), `${a} blocks`, 'dim');
      return { rows: [['Powers', n > 1 ? `$${a}^{${n}} = ${Array(n).fill(a).join(' \\cdot ')} = ${total}$` : `$${a}^{${n}} = ${total}$`, 'teal'], ['Blocks stacked', `${shown} / ${total}`], ['Raise the exponent by 1', `$${a}^{${n + 1}} = ${a}^{${n}} \\cdot ${a} = ${total * a}$`], ['Multiply and divide with the same base', `$${a}^{2} \\cdot ${a}^{${n}} = ${a}^{${n + 2}}$`]],
        note: ['By convention $a^0 = 1$: just one unit block.', `$a^1$: a row of ${a} blocks.`, `$a^2$: a square layer of ${a} × ${a} blocks, so it is called “a squared”.`, `$a^3$: ${a} such layers, making a cube: “a cubed”.`, `$a^4$: ${a} cubes with edge ${a}.`][n] };
    },
    steps: ['Predict how many blocks $3^3$ has, then stack them.', 'Keep the base and raise the exponent from 0 to 4: what pattern does the number of blocks follow?', 'Explain $a^m \\cdot a^n = a^{m+n}$ using layers of blocks.'],
    ask: ['Why is every non-zero number to the power 0 equal to 1?', 'Tell $(-2)^4$ and $-2^4$ apart'],
    quiz: [
      () => { const a = ri(2, 5), n = ri(2, 3); return { q: `Calculate $${a}^{${n}}$.`, ans: a ** n, unit: '', hint: `Multiply ${n} factors of ${a} together.`, sol: `$${a}^{${n}} = ${a ** n}$.`, set: { a, n, xep: 100 } }; },
      () => { const a = ri(2, 5), m = ri(2, 5), n = ri(2, 5); return { q: `$${a}^{${m}} \\cdot ${a}^{${n}} = ${a}^{x}$. Find x.`, ans: m + n, unit: '', hint: 'Multiplying powers with the same base: keep the base and add the exponents.', sol: `x = ${m} + ${n} = ${m + n}.` }; },
      () => mcq('The result of $\\left(-\\frac{1}{2}\\right)^3$ is:', ['$-\\frac{1}{8}$', '$\\frac{1}{8}$', '$-\\frac{1}{6}$', '$-\\frac{3}{2}$'], 'An odd exponent gives a negative result; $2^3 = 8$.', 'Multiply three factors of $-\\frac{1}{2}$.')]
  },
  /* ================= Bài 4 ================= */
  {
    id: 'chuyen-ve', group: G1, name: 'Order of operations and moving terms', ...ngang, play: 'chay',
    lead: 'A balance shows that an equality stays true when the same amount is removed from both sides.',
    keo: 'Tap the stack of weights on each pan to take one away.',
    params: [SEL('phan', 'Topic', { can: 'Balance: moving terms', bt: 'Order of operations' }, 'can'),
      P('x', 'Mass of box x', 1, 8, 5, 1, '', { if: s => s.phan === 'can' }), P('a', 'Number of weights a beside the box', 1, 6, 3, 1, '', { if: s => s.phan === 'can' }),
      P('lt', 'Removed from the left pan', 0, 6, 0, 1, '', { if: s => s.phan === 'can' }), P('lp', 'Removed from the right pan', 0, 14, 0, 1, '', { if: s => s.phan === 'can' }), CHK('mo', 'Open box x', false, { if: s => s.phan === 'can' }),
      SEL('vd', 'Expression', { e1: 'With powers and brackets', e2: 'Multiply, divide, add', e3: 'Fractions' }, 'e1', { if: s => s.phan === 'bt' }), PC('chay', 'Step by step', 0, { if: s => s.phan === 'bt' })],
    draw(D, s, set) {
      const g = Bang(D);
      if (s.phan === 'bt') {
        const list = {
          e1: [['[5 + 2 \\cdot (9 - 2^3)] : 7', 'Problem'], ['[5 + 2 \\cdot (9 - 8)] : 7', 'Inside round brackets: powers first'], ['[5 + 2 \\cdot 1] : 7', 'Finish the round brackets'], ['7 : 7', 'Square brackets: multiply first, add afterwards'], ['1', 'The final division']],
          e2: [['10 + 36 : 2 \\cdot 3', 'Problem'], ['10 + 18 \\cdot 3', 'Multiply and divide from left to right'], ['10 + 54', 'Continue multiplying'], ['64', 'Add last']],
          e3: [['\\left(\\frac{2}{3} + \\frac{1}{6}\\right) : \\frac{5}{4}', 'Problem'], ['\\frac{5}{6} : \\frac{5}{4}', 'Brackets first'], ['\\frac{5}{6} \\cdot \\frac{4}{5}', 'Dividing is multiplying by the reciprocal'], ['\\frac{2}{3}', 'Multiply, then simplify']] }[s.vd];
        const k = Math.floor(s.chay / 100 * (list.length - 1) + 1e-6);
        list.slice(0, k + 1).forEach(([e, why], i) => {
          const y = 4 - i * 1.9;
          g.rect(-8.2, y - 0.75, 8, 1.5, i === k ? 'yellow' : 'paper', i === k ? 0.55 : 0.6);
          g.text(-4.2, y, `$${i ? '= ' : ''}${e}$`); g.text(4.6, y, why);
        });
        g.grow(-9, -5, 9, 5);
        return { rows: [['Current step', `${k + 1} / ${list.length}`], ['Just done', list[k][1]]], note: 'Order: brackets first; powers; multiplication and division; addition and subtraction.' };
      }
      const { x, a } = s, lt = Math.min(a, s.lt), lp = Math.min(x + a, s.lp), L = x + a - lt, R = x + a - lp, th = Math.max(-0.3, Math.min(0.3, (R - L) * 0.07));
      const P0 = [0, 3.4], end = k => [k * 5.6 * Math.cos(th), P0[1] - k * 5.6 * Math.sin(th)];
      g.poly([[-1.6, -2.6], [1.6, -2.6], [0, P0[1]]], 'teal', 0.5);
      g.line(...end(-1), ...end(1), 'ink', 0.13); g.dot(...P0, 'red', 0.25);
      const pan = k => {
        const [ex, ey] = end(k), y = ey - 3.9;
        g.line(ex, ey, ex - 2.4, y, 'ink', 0.03); g.line(ex, ey, ex + 2.4, y, 'ink', 0.03); g.line(ex - 2.6, y, ex + 2.6, y, 'ink', 0.12);
        return [ex, y];
      };
      const weights = (x0, y0, n, per) => { for (let i = 0; i < n; i++) { const cx = x0 + (i % per) * 0.66, cy = y0 + Math.floor(i / per) * 0.66; g.rect(cx, cy, 0.6, 0.6, 'yellow', 1); } };
      const [lx, ly] = pan(-1), [rx, ry] = pan(1);
      g.rect(lx - 2.3, ly + 0.08, 1.7, 1.7, 'red', 0.75); g.text(lx - 1.45, ly + 0.93, s.mo ? `$x = ${x}$` : '$x$');
      weights(lx - 0.3, ly + 0.08, a - lt, 3); weights(rx - 1.65, ry + 0.08, x + a - lp, 5);
      if (a - lt) g.tapArea([[lx - 0.4, ly], [lx + 1.8, ly], [lx + 1.8, ly + 1.5], [lx - 0.4, ly + 1.5]], () => set({ lt: Math.min(s.a, s.lt + 1) }));
      if (x + a - lp) g.tapArea([[rx - 1.8, ry], [rx + 1.8, ry], [rx + 1.8, ry + 2.2], [rx - 1.8, ry + 2.2]], () => set({ lp: Math.min(s.x + s.a, s.lp + 1) }));
      g.grow(-8.8, -3.2, 8.8, 5.4);
      const sign = L === R ? '=' : L < R ? '<' : '>', trai = `x${a - lt ? ' + ' + (a - lt) : ''}`;
      return { rows: [['On the balance', `$${trai} ${sign} ${R}$`, L === R ? 'teal' : 'red'], ['Moving the term', lt === a && lp === a ? `$x + ${a} = ${x + a} \\Rightarrow x = ${x + a} - ${a} = ${x}$` : 'Remove all a weights from both pans so that box x is left alone.']],
        note: L !== R ? 'The balance tilts: removing from one side only makes the equality false.' : lt === a && lp === a ? 'Box x stands alone: the term +a moves to the other side as −a.' : 'The balance is level: the two sides are equal.' };
    },
    steps: ['Take one weight from the left pan only: what happens? How can the balance be levelled again?', 'Remove evenly from both pans until box x is alone, then write this as the rule for moving terms.', 'Choose “Order of operations” and guess the next step before running it.'],
    ask: ['State the rule for moving terms with an example', 'The order of operations with several kinds of brackets'],
    quiz: [
      () => { const a = ri(2, 6), x = ri(1, 8); return { q: `Find x given $x + ${a} = ${x + a}$.`, ans: x, unit: '', hint: `Moving +${a} to the right side turns it into −${a}.`, sol: `$x = ${x + a} - ${a} = ${x}$.`, set: { phan: 'can', x, a, lt: 0, lp: 0 } }; },
      () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 5); return { q: `Calculate $${a} + ${b} \\cdot ${c}^2$.`, ans: a + b * c * c, unit: '', hint: 'Powers first, then multiplication, then addition.', sol: `$${a} + ${b} \\cdot ${c * c} = ${a + b * c * c}$.` }; },
      () => mcq('The correct way to move the term from $x - 7 = 2$ is:', ['$x = 2 + 7$', '$x = 2 - 7$', '$x = 7 - 2$', '$x = -2 - 7$'], 'The term −7 changes sign to +7.', 'When moving a term you must change its sign.')]
  },
  /* ================= Bài 5 ================= */
  {
    id: 'so-thap-phan', group: G2, name: 'The cycle in long division', ...ngang, play: 'chay',
    lead: 'Divide numerator by denominator: there are only finitely many remainders, so the division either stops or repeats.',
    keo: 'Change the numerator and denominator, divide step by step and follow the remainders.',
    params: [P('a', 'Numerator a', 1, 40, 1, 1, ''), P('b', 'Denominator b', 2, 13, 7, 1, ''), PC('chay', 'Divide step by step', 100)],
    draw(D, s) {
      const g = Bang(D), a = Math.round(s.a), b = Math.round(s.b), q0 = Math.floor(a / b), du = [a % b], cs = [];
      let r = a % b;
      while (r) { cs.push(Math.floor(10 * r / b)); r = 10 * r % b; if (du.includes(r)) break; du.push(r); }
      const lap = r ? du.indexOf(r) : -1, N = cs.length, k = Math.floor(s.chay / 100 * N + 1e-6);
      const C = [-5.2, 0], R = 3.5, node = i => { const t = Math.PI / 2 - i / b * 2 * Math.PI; return [C[0] + R * Math.cos(t), C[1] + R * Math.sin(t)]; };
      for (let i = 0; i < b; i++) { const p = node(i), seen = du.slice(0, k + 1).includes(i) || (k === N && lap < 0 && i === 0); g.dot(...p, seen ? 'red' : 'ink', seen ? 0.22 : 0.12); g.text(C[0] + (p[0] - C[0]) * 1.2, C[1] + (p[1] - C[1]) * 1.2, `${i}`); }
      for (let i = 0; i < k; i++) {
        const p = node(du[i]), q = node(i + 1 < du.length ? du[i + 1] : r), col = lap >= 0 && i >= lap ? 'red' : 'teal', dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy);
        if (L < 0.1) D.curve(g.at(p[0], p[1] - 0.45), 0.45, X(), Y(), col, 0.035);
        else g.arrow(p[0] + dx / L * 0.25, p[1] + dy / L * 0.25, q[0] - dx / L * 0.25, q[1] - dy / L * 0.25, col, 0.04);
      }
      g.text(C[0], C[1] - R - 1.35, 'Circle of remainders when dividing by ' + b);
      const full = k === N, dec = cs.slice(0, k).map((d, i) => (full && i === lap ? '(' : '') + d).join('') + (full && lap >= 0 ? ')' : full ? '' : '…');
      const kq = N ? `${q0}.${dec.replace('…', '\\ldots')}` : `${q0}`;
      g.text(3.8, 4.4, `$\\frac{${a}}{${b}} = ${kq}$`);
      for (let i = 0; i < k; i++) g.text(3.8, 3.3 - i * 0.66, `${10 * du[i]} : ${b} = ${cs[i]} (remainder ${i + 1 < du.length ? du[i + 1] : r})`);
      g.grow(-10, -5.2, 8, 4.8);
      return { rows: [['Integer part', `${a} : ${b} = ${q0} (remainder ${a % b})`], ['Result', `$${kq}$`, 'red'], ['Type of number', !full ? 'Run to the end to conclude.' : lap < 0 ? 'A terminating decimal.' : `A recurring decimal, with period ${cs.slice(lap).join('')}.`], ['Number of digits in the period', !full || lap < 0 ? '—' : `${N - lap}`]],
        note: !full ? 'Each time a remainder repeats, the digits repeat too.' : lap < 0 ? 'The remainder is 0, so the division stops.' : `Remainder ${r} has appeared before, so from here everything repeats.` };
    },
    steps: ['Predict how many digits the period of $\\frac{1}{7}$ has, then run to check.', 'Try denominators 2, 4, 5, 8, 10: the division always stops. Why?', 'Explain why the period when dividing by b cannot be longer than b − 1 digits.'],
    ask: ['Which fractions can be written as terminating decimals?', 'What does rounding with accuracy 0.005 mean?'],
    quiz: [
      () => { const [b, ky] = pick([[3, 1], [9, 1], [11, 2], [7, 6], [13, 6]]); return { q: `Write $\\frac{1}{${b}}$ as a decimal. How many digits are in the period?`, ans: ky, unit: 'digits', hint: 'Run the division and count until the remainder repeats.', sol: `The period has ${ky} digits.`, set: { a: 1, b, chay: 100 } }; },
      () => mcq('Which fractions can be written as terminating decimals?', ['$\\frac{3}{8}$', '$\\frac{1}{3}$', '$\\frac{2}{7}$', '$\\frac{5}{11}$'], '$\\frac{3}{8} = 0.375$; the denominator 8 has only the prime factor 2.', 'Look at the prime factors of the denominator.', { a: 3, b: 8, chay: 100 }),
      () => mcq('Rounding $3.14159$ with accuracy $0.005$ gives:', ['$3.14$', '$3.141$', '$3.1$', '$3.15$'], 'Accuracy 0.005 means rounding to hundredths.', 'Choose the rounding place first.')]
  },
  /* ================= Bài 6 ================= */
  {
    id: 'can-bac-hai', group: G2, name: 'Side of a square and square roots', ...ngang, play: 'ghep',
    lead: 'The arithmetic square root of S is the side length of a square with area S.',
    keo: 'Drag the corner of the square to search for the side; or join two triangle pieces into a new square.',
    params: [SEL('cach', 'Way of exploring', { do: 'Search for the side length', cat: 'Cut and join squares' }, 'do'), P('S', 'Required area S', 1, 25, 2, 1, 'squares', { if: s => s.cach === 'do' }),
      P('x', 'Try side x', 0.5, 5.5, 1.2, 0.01, '', { if: s => s.cach === 'do' }), PC('ghep', 'Join the two pieces', 0, { if: s => s.cach === 'cat' })],
    draw(D, s, set) {
      const g = Bang(D);
      if (s.cach === 'cat') {
        const t = s.ghep / 100, O = [-4, 0], tri = (pts, dx, dy, c) => g.poly(pts.map(([x, y]) => [x + dx, y + dy]), c, 0.8);
        const TL = [-6, 2], TR = [-2, 2], BL = [-6, -2], BR = [-2, -2];
        tri([TL, TR, O], 9 * t, -2 * t, 'teal'); tri([BL, BR, O], 9 * t, 2 * t, 'yellow'); tri([TL, BL, O], 0, 0, 'paper'); tri([TR, BR, O], 0, 0, 'paper');
        g.text(-4, 2.75, '2 dm'); g.text(-6.9, 0, '2 dm');
        if (t >= 1) { g.text(5, 0, 'S = 2 dm²'); g.text(7.3, 1.6, '$\\sqrt{2}$ dm'); }
        g.grow(-8, -3.4, 8.6, 3.6);
        return { rows: [['Large square', '4 dm²'], ['Each triangle', '4 : 4 = 1 dm²'], ['Two triangles together', '2 dm²', 'teal'], ['Side of the new square', '$\\sqrt{2} \\approx 1.414$ dm', 'red']], note: t >= 1 ? 'The new square has area 2 dm², so its side is $\\sqrt{2}$ dm.' : 'Drag “Join the two pieces” or run the simulation.' };
      }
      const u = 1.35, ox = -7.5, oy = -4, x = s.x, S = s.S, q = x * x, du = q - S;
      g.rect(ox, oy, x * u, x * u, 'teal', 0.5);
      for (let i = 0; i <= 6; i++) { g.thin(ox + i * u, oy, ox + i * u, oy + 6 * u); g.thin(ox, oy + i * u, ox + 6 * u, oy + i * u); }
      g.text(ox + x * u / 2, oy - 0.65, `$x = ${so(x, 2)}$`); g.text(ox + x * u / 2, oy + x * u / 2, `$x^2 = ${so(q, 2)}$`);
      const H = 8, y0 = -4, h = v => y0 + Math.min(v, 30) / 30 * H;
      g.rect(5, y0, 1.6, h(q) - y0, Math.abs(du) < 0.03 ? 'yellow' : 'teal', 0.85); g.line(4.3, h(S), 7.3, h(S), 'red', 0.08);
      g.text(8.4, h(S), `$S = ${S}$`); g.text(5.8, y0 - 0.65, 'Compare areas');
      g.grow(ox - 0.5, -5.2, 9.5, 4.6);
      D.handle(g.at(ox + x * u, oy + x * u, 0.05), 'wall', (X1, Y1) => set({ x: within((X1 - ox + Y1 - oy) / 2 / u, 0.5, 5.5, 0.01) }));
      const gan = Math.abs(du) < 0.03, dung = Number.isInteger(Math.sqrt(S));
      return { rows: [['Side being tried', `$x = ${so(x, 2)}$`], ['Area', `$x^2 = ${so(q, 4)}$`, 'teal'], ['Compared with S', gan ? 'Very close to S.' : du < 0 ? 'Still less than S: increase x.' : 'Greater than S: decrease x.', 'red'], ['$\\sqrt{S}$', gan ? `$\\sqrt{${S}} ${dung ? `= ${Math.sqrt(S)}` : `\\approx ${so(Math.sqrt(S), 3)}`}$` : 'Search more closely to read it.']],
        note: gan ? (dung ? `${S} is a square number: its arithmetic square root is a natural number.` : `$\\sqrt{${S}}$ is irrational: its decimal part goes on forever without repeating.`) : 'Drag the top right corner of the square until the area is exactly S.' };
    },
    steps: ['Search for the side of a square with area 9 squares, then 2. In which case do you find a “nice” number?', 'With S = 2, try $x = 1.4$; $1.41$; $1.414$ and compare $x^2$.', 'Cut and join to see that a segment of length $\\sqrt{2}$ really exists in the figure.'],
    ask: ['Why is $\\sqrt{2}$ irrational?', 'Tell apart the arithmetic square root of 9 and the numbers whose square is 9'],
    quiz: [
      () => { const a = ri(2, 12); return { q: `Calculate $\\sqrt{${a * a}}$.`, ans: a, unit: '', hint: 'Which non-negative number squared gives that number?', sol: `$\\sqrt{${a * a}} = ${a}$ because $${a}^2 = ${a * a}$.` }; },
      () => { const a = ri(3, 15); return { q: `A square yard has area ${a * a} m². Find its perimeter (m).`, ans: 4 * a, unit: 'm', hint: 'Find the side first.', sol: `Side ${a} m, perimeter ${4 * a} m.` }; },
      () => mcq('Which of the following is irrational?', ['$\\sqrt{2}$', '$\\sqrt{16}$', '$0.(3)$', '$\\frac{22}{7}$'], '$\\sqrt{2}$ written as a decimal is infinite and non-recurring.', 'An irrational number cannot be written as a fraction.', { cach: 'do', S: 2 })]
  },
  /* ================= Bài 7 ================= */
  {
    id: 'so-thuc', group: G2, name: 'Points representing real numbers', ...ngang, play: 'quay',
    lead: 'Every real number corresponds to a point on the number line, irrational numbers included.',
    keo: 'Choose a number and construct its point; with “Free drag”, drag the red point to see the absolute value.',
    params: [SEL('chon', 'Number to represent', { can2: '√2', am: '−√2', can5: '√5', pi: 'π', tp: '1,(3)', tuy: 'Free drag' }, 'can2'), P('x', 'Number x', -4, 4, -2.5, 0.1, '', { if: s => s.chon === 'tuy' }), PC('quay', 'Construct the point', 100), CHK('gttd', 'Show the absolute value', true)],
    draw(D, s, set) {
      const g = Bang(D), u = 2.5, t = s.quay / 100, c = s.chon;
      const val = { can2: Math.SQRT2, am: -Math.SQRT2, can5: Math.sqrt(5), pi: Math.PI, tp: 4 / 3, tuy: s.x }[c];
      const ten = { can2: '\\sqrt{2}', am: '-\\sqrt{2}', can5: '\\sqrt{5}', pi: '\\pi', tp: '1.(3)', tuy: so(s.x, 1) }[c];
      trucSo(g, 0, -4, 4, u, c === 'tp' ? 3 : 1);
      if (c === 'can2' || c === 'am' || c === 'can5') {
        const w = c === 'can5' ? 2 : 1, side = c === 'am' ? -1 : 1, r = Math.hypot(w, 1) * u, a0 = side > 0 ? Math.atan2(1, w) : Math.PI - Math.atan2(1, w), a1 = side > 0 ? 0 : Math.PI, a = a0 + (a1 - a0) * t;
        g.rect(Math.min(0, side * w * u), 0, w * u, u, 'paper', 0.6);
        g.line(0, 0, r * Math.cos(a), r * Math.sin(a), 'red', 0.09);
        for (let i = 0; i < 20 * t; i++) { const p = a0 + (a - a0) * i / Math.ceil(20 * t), q = a0 + (a - a0) * (i + 0.6) / Math.ceil(20 * t); g.line(r * Math.cos(p), r * Math.sin(p), r * Math.cos(q), r * Math.sin(q), 'teal', 0.035); }
        g.text(side * w * u / 2, u + 0.55, `${w}`); g.text(side * (w * u + 0.45), u / 2, '1');
        if (t < 1) g.dot(r * Math.cos(a), r * Math.sin(a), 'red');
      }
      if (c === 'pi') {
        const r = u / 2, cx = Math.PI * u * t, th = -Math.PI / 2 - 2 * Math.PI * t;
        D.curve(g.at(cx, r), r, X(), Y(), 'teal', 0.05); g.dot(cx + r * Math.cos(th), r + r * Math.sin(th), 'red', 0.2); g.line(cx, r, cx + r * Math.cos(th), r + r * Math.sin(th), 'red', 0.035);
        g.line(0, 0, cx, 0, 'red', 0.11); g.text(0, u + 0.6, 'Diameter 1');
      }
      if (c === 'tp') { g.dot(u + u / 3 * t, 0, 'red', 0.2); g.text(1.5 * u, 1.1, 'Divide the segment from 1 to 2 into 3 parts'); }
      if (t >= 1 || c === 'tuy') { g.dot(val * u, 0, 'red', 0.22); g.text(val * u, c === 'pi' || c === 'tp' ? -1.6 : -1.6, `$${ten}$`); }
      if (s.gttd && (t >= 1 || c === 'tuy')) { g.line(0, -2.4, val * u, -2.4, 'red', 0.08); g.line(0, -2.6, 0, -2.2, 'red'); g.line(val * u, -2.6, val * u, -2.2, 'red'); g.text(val * u / 2, -3.1, `$|x| ${c === 'tuy' || c === 'tp' ? '=' : '\\approx'} ${so(Math.abs(val), 3)}$`); }
      g.grow(-4 * u - 1, -3.6, 4 * u + 1.2, 4);
      if (c === 'tuy') D.handle(g.at(val * u, 0, 0.05), 'wall', x => set({ x: within(x / u, -4, 4, 0.1) }));
      const huuti = c === 'tp' || c === 'tuy';
      return { rows: [['Real numbers', `$${ten}$`, 'red'], ['Decimal form', { can2: '1,41421356…', am: '−1,41421356…', can5: '2,23606797…', pi: '3,14159265…', tp: '1,3333…', tuy: so(val, 1).replace('.', ',') }[c]], ['Kind', huuti ? 'A rational number.' : 'An irrational number.'], ['Absolute value', `$|${ten}| = ${val < 0 ? ten.replace('-', '') : ten}$`]],
        note: c === 'pi' ? 'A circle of diameter 1 rolling exactly one turn travels a distance of π.' : c === 'tp' ? '1,(3) is rational: it equals 4/3.' : c === 'tuy' ? 'The absolute value is the distance from the point to O, so it is never negative.' : 'The diagonal of the rectangle is swung down to the number line with a compass.' };
    },
    steps: ['Construct $\\sqrt{2}$ and $-\\sqrt{2}$: where are the two points relative to O?', 'Roll the circle to find the point representing π and compare π with 3.14.', 'Choose “Free drag” and find all numbers with $|x| = 2.5$.'],
    ask: ['What kinds of numbers make up the real numbers?', 'Why is the number line called the real number line?'],
    quiz: [
      () => { const a = ri(1, 39) / 10; return { q: `Calculate $|-${so(a)}|$.`, ans: a, unit: '', hint: 'The distance to O.', sol: `$|-${so(a)}| = ${so(a)}$.`, set: { chon: 'tuy', x: -a } }; },
      () => mcq('How many real numbers x satisfy $|x| = 2.5$?', ['Two numbers: 2.5 and −2.5', 'One number: 2.5', 'One number: −2.5', 'There is no such number'], 'The two points 2.5 units from O lie on opposite sides.', 'Think about both sides of O.', { chon: 'tuy', x: 2.5 }),
      () => mcq('Which statement is correct?', ['$\\sqrt{2} \\in \\mathbb{R}$', '$\\sqrt{2} \\in \\mathbb{Q}$', '$\\pi \\in \\mathbb{Z}$', '$-3 \\notin \\mathbb{R}$'], '$\\sqrt{2}$ is irrational, so it is a real number.', 'The real numbers consist of rational and irrational numbers.', { chon: 'can2' })]
  });
}
