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
const so = (x, d = 4) => String(+(+x).toFixed(d)).replace('.', '{,}');
const ngoac = x => x < 0 ? `(${so(x)})` : so(x);
/** Phân số tối giản dạng LaTeX. */
const ps = (n, d) => { const g = UCLN(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? `${n}` : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; };

{
  const G1 = 'Số hữu tỉ', G2 = 'Số thực', ngang = { cam: [0, 0], flat: 'front' };
  SIMS.push(
  /* ================= Bài 1 ================= */
  {
    id: 'truc-huu-ti', group: G1, name: 'Số hữu tỉ trên trục số', ...ngang, play: null,
    lead: 'Chia đoạn đơn vị thành nhiều phần bằng nhau để đặt điểm biểu diễn số hữu tỉ.',
    keo: 'Kéo điểm đỏ A dọc trục số; đổi số phần chia của mỗi đơn vị.',
    params: [P('n', 'Mỗi đơn vị chia thành (mẫu số)', 1, 8, 3, 1, 'phần'), P('k', 'Số phần tính từ O (tử số)', -24, 24, 4, 1, ''), CHK('dem', 'Đếm từng phần', true), CHK('doi', 'Hiện số đối', true)],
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
      return { rows: [['Điểm A biểu diễn', `$${ps(k, n)}$`, 'red'], ['Dạng thập phân', `$${k % n && [3, 6, 7].includes(n / UCLN(k, n)) ? '\\approx ' : ''}${so(v)}$`], ['Số đối của nó', `$${ps(-k, n)}$`, 'teal'], ['Vị trí', k > 0 ? 'Bên phải O: số hữu tỉ dương.' : k < 0 ? 'Bên trái O: số hữu tỉ âm.' : 'Trùng O: số 0.']],
        note: k ? `Từ O đi ${Math.abs(k)} phần về bên ${k > 0 ? 'phải' : 'trái'}, mỗi phần bằng $\\frac{1}{${n}}$ đơn vị. Hai điểm A, B đối nhau cách đều O.` : 'Số 0 không dương cũng không âm.' };
    },
    steps: ['Chia mỗi đơn vị thành 3 phần, đặt A tại $\\frac{4}{3}$ rồi đọc số đối.', 'Tìm ba phân số khác nhau cùng ứng với một điểm (đổi số phần chia).', 'Kéo A sang trái, phải và rút ra cách so sánh hai số hữu tỉ trên trục số.'],
    ask: ['Số hữu tỉ là gì? Số nguyên có phải số hữu tỉ không?', 'Cách so sánh hai số hữu tỉ âm'],
    quiz: [
      () => { const n = pick([2, 4, 5]), k = ri(1, 2 * n); return { q: `Đoạn đơn vị chia thành ${n} phần bằng nhau. Điểm M ở bên trái O, cách O ${k} phần. M biểu diễn số nào? (viết số thập phân)`, ans: -k / n, unit: '', hint: 'Bên trái O là số âm.', sol: `M biểu diễn $-\\frac{${k}}{${n}} = ${so(-k / n)}$.`, set: { n, k: -k } }; },
      () => mcq('Số đối của $-\\frac{3}{4}$ là số nào?', ['$\\frac{3}{4}$', '$-\\frac{4}{3}$', '$\\frac{4}{3}$', '$-\\frac{3}{4}$'], 'Hai số đối nhau cách đều O về hai phía.', 'Đổi dấu của số đã cho.', { n: 4, k: -3, doi: true }),
      () => mcq('Trên trục số, số nào nằm bên trái số còn lại: $-2{,}5$ hay $-2{,}125$?', ['$-2{,}5$', '$-2{,}125$', 'Hai số trùng nhau', 'Không so sánh được'], 'Vì $2{,}5 > 2{,}125$ nên $-2{,}5 < -2{,}125$.', 'Số nhỏ hơn nằm bên trái.', { n: 8, k: -20 })]
  },
  /* ================= Bài 2 ================= */
  {
    id: 'phep-tinh-huu-ti', group: G1, name: 'Cộng, trừ, nhân, chia số hữu tỉ', ...ngang, play: 'chay',
    lead: 'Cộng, trừ bằng mũi tên trên trục số; nhân bằng diện tích; chia là đếm xem chứa được mấy lần.',
    keo: 'Chọn phép tính, đổi hai số rồi chạy mô phỏng.',
    params: [SEL('pt', 'Phép tính', { cong: 'Cộng', tru: 'Trừ', nhan: 'Nhân', chia: 'Chia' }, 'cong'), P('a', 'Số a', -6, 6, 2.5, 0.5, ''), P('b', 'Số b', -6, 6, -4, 0.5, ''), PC('chay', 'Diễn phép tính', 100)],
    draw(D, s, set) {
      const g = Bang(D), t = s.chay / 100, { a, b } = s, pt = s.pt;
      const dau = v => v > 0 ? 'dương' : v < 0 ? 'âm' : 'bằng 0';
      if (pt === 'cong' || pt === 'tru') {
        const d = pt === 'tru' ? -b : b, r = a + d, R = Math.max(4, Math.ceil(Math.max(Math.abs(a), Math.abs(r), Math.abs(d)))), u = 9 / R, t1 = Math.min(1, t * 2), t2 = Math.max(0, t * 2 - 1);
        trucSo(g, 0, -R, R, u, 1, 0, R > 7 ? 2 : 1);
        g.arrow(0, 1.1, a * u * t1, 1.1, 'teal', 0.09); g.text(a * u / 2, 1.75, `$a = ${so(a)}$`);
        if (t1 === 1) { g.arrow(a * u, 2.7, (a + d * t2) * u, 2.7, 'red', 0.09); g.text((a + d / 2) * u, 3.4, pt === 'tru' ? `$-b = ${so(d)}$` : `$b = ${so(b)}$`); g.dash(a * u, 1.1, a * u, 2.7, 'teal'); }
        if (t >= 1) { g.dot(r * u, 0, 'red', 0.22); g.dash(r * u, 0, r * u, 2.7, 'red'); g.text(r * u, -1.75, `Kết quả: $${so(r)}$`); }
        g.grow(-10, -2.2, 10, 4);
        return { rows: [['Phép tính', pt === 'tru' ? `$${so(a)} - ${ngoac(b)} = ${so(a)} + ${ngoac(-b)} = ${so(r)}$` : `$${so(a)} + ${ngoac(b)} = ${so(r)}$`, 'red'], ['Dấu kết quả', `Kết quả ${dau(r)}.`]],
          note: pt === 'tru' ? 'Trừ một số là cộng với số đối của nó: mũi tên đỏ quay theo hướng ngược lại với b.' : 'Số dương đi sang phải, số âm đi sang trái. Đầu mũi tên thứ hai chỉ kết quả.' };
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
        return { rows: [['Diện tích hình chữ nhật', `$${so(Math.abs(a))} \\cdot ${so(Math.abs(b))} = ${so(Math.abs(r))}$`], ['Dấu', a * b < 0 ? 'Hai số trái dấu: tích âm (tô đỏ).' : a * b > 0 ? 'Hai số cùng dấu: tích dương (tô xanh).' : 'Có thừa số 0: tích bằng 0.'], ['Tích', `$${so(r)}$`, r < 0 ? 'red' : 'teal']], note: 'Giá trị tuyệt đối của tích là diện tích; dấu của tích theo dấu của hai thừa số.' };
      }
      if (!b) { g.text(0, 0, 'Không thể chia cho 0'); g.grow(-6, -4, 6, 4); return { rows: [['Phép tính', 'Không xác định vì số chia bằng 0.']], note: 'Đổi số chia b khác 0.' }; }
      const q = a / b, u = 1.6, L = Math.abs(a) * u, m = Math.abs(b) * u, x = -L / 2, count = Math.abs(a / b), shown = count * t;
      if (L) g.rect(x, 0.8, L, 0.9, 'paper');
      g.text(0, 2.4, `$|a| = ${so(Math.abs(a))}$`);
      for (let i = 0; i < Math.ceil(shown - 1e-9); i++) {
        const part = Math.min(1, shown - i);
        g.rect(x + i * m, -0.6, m * part, 0.9, i % 2 ? 'yellow' : 'teal', 0.75);
        if (part === 1 && i < 12) g.text(x + (i + 0.5) * m, -1.3, `${i + 1}`);
      }
      g.text(0, -2.4, `Mỗi đoạn dài $|b| = ${so(Math.abs(b))}$`);
      if (t >= 1) g.text(0, 3.5, `$${so(a)} : ${ngoac(b)} = ${Number.isInteger(q * 2) ? so(q) : ps(a * 2, b * 2)}$`);
      g.grow(-7, -3, 7, 4.2);
      return { rows: [['Số đoạn chứa được', `$${so(Math.abs(a))} : ${so(Math.abs(b))} ${count % 1 ? '\\approx ' : '= '}${so(count, 2)}$`], ['Dấu', q < 0 ? 'Hai số trái dấu: thương âm.' : q > 0 ? 'Hai số cùng dấu: thương dương.' : 'Số bị chia bằng 0: thương bằng 0.'], ['Thương', `$${ps(a * 2, b * 2)}$`, q < 0 ? 'red' : 'teal']], note: 'Chia a cho b là tìm xem |a| chứa được bao nhiêu đoạn dài |b|, rồi đặt dấu.' };
    },
    steps: ['Dự đoán kết quả $2{,}5 + (-4)$ rồi chạy mô phỏng kiểm tra.', 'So sánh $a - b$ với $a + (-b)$ bằng cách đổi qua lại giữa “Cộng” và “Trừ”.', 'Đổi dấu hai số trong phép nhân, chia và rút ra quy tắc dấu.'],
    ask: ['Vì sao âm nhân âm ra dương?', 'Cách cộng hai số hữu tỉ khác mẫu'],
    quiz: [
      () => { const a = ri(-9, 9) / 2, b = ri(-9, 9) / 2; return { q: `Tính $${so(a)} + ${ngoac(b)}$.`, ans: a + b, unit: '', hint: 'Số âm thì đi sang trái.', sol: `Kết quả là $${so(a + b)}$.`, set: { pt: 'cong', a, b } }; },
      () => { const a = ri(-9, 9) / 2, b = pick([-3, -2, -1.5, 1.5, 2, 3]); return { q: `Tính $${so(a)} \\cdot ${ngoac(b)}$.`, ans: a * b, unit: '', hint: 'Xét dấu trước, rồi nhân giá trị tuyệt đối.', sol: `Kết quả là $${so(a * b)}$.`, set: { pt: 'nhan', a, b } }; },
      () => { const b = pick([-2, -1.5, 1.5, 2]), q = pick([-4, -3, -2, 2, 3, 4]), a = b * q; return { q: `Tính $${so(a)} : ${ngoac(b)}$.`, ans: q, unit: '', hint: 'Đếm xem |a| chứa mấy lần |b|, rồi đặt dấu.', sol: `Kết quả là $${so(q)}$.`, set: Math.abs(a) <= 6 ? { pt: 'chia', a, b } : {} }; }]
  },
  /* ================= Bài 3 ================= */
  {
    id: 'luy-thua', group: G1, name: 'Luỹ thừa bằng khối lập phương', cam: [-0.55, 0.55], play: 'xep',
    lead: 'Mỗi lần tăng số mũ thêm 1, số khối được nhân lên a lần.',
    keo: 'Đổi cơ số, số mũ; chạy mô phỏng để xếp từng khối.',
    params: [P('a', 'Cơ số a', 2, 5, 3, 1, ''), P('n', 'Số mũ n', 0, 4, 3, 1, ''), PC('xep', 'Xếp khối', 100)],
    draw(D, s) {
      const a = Math.round(s.a), n = Math.round(s.n), total = a ** n, shown = Math.max(1, Math.round(total * s.xep / 100));
      const blocks = n === 4 ? a : 1, wide = n ? a : 1, deep = n >= 2 ? a : 1, tall = n >= 3 ? a : 1, W = blocks * wide + (blocks - 1), x0 = -W / 2 + 0.5, z0 = -deep / 2 + 0.5;
      for (let i = 0; i < shown; i++) {
        const x = i % wide, z = Math.floor(i / wide) % deep, y = Math.floor(i / (wide * deep)) % tall, k = Math.floor(i / (wide * deep * tall));
        D.cube(V(x0 + k * (wide + 1) + x, y + 0.5, z0 + z), (n === 4 ? k : y) % 2 ? 'yellow' : 'teal');
      }
      D.grow(V(-W / 2, 0, -deep / 2), V(W / 2, tall + 1.6, deep / 2));
      D.label(V(0, tall + 1.2, 0), `$${a}^{${n}} = ${total}$`, 'dim');
      if (n) D.label(V(x0 + (wide - 1) / 2, 0.1, deep / 2 + 0.7), `${a} khối`, 'dim');
      return { rows: [['Luỹ thừa', n > 1 ? `$${a}^{${n}} = ${Array(n).fill(a).join(' \\cdot ')} = ${total}$` : `$${a}^{${n}} = ${total}$`, 'teal'], ['Số khối đã xếp', `${shown} / ${total}`], ['Tăng số mũ thêm 1', `$${a}^{${n + 1}} = ${a}^{${n}} \\cdot ${a} = ${total * a}$`], ['Nhân, chia cùng cơ số', `$${a}^{2} \\cdot ${a}^{${n}} = ${a}^{${n + 2}}$`]],
        note: ['Quy ước $a^0 = 1$: chỉ có một khối đơn vị.', `$a^1$: một hàng ${a} khối.`, `$a^2$: một lớp vuông ${a} × ${a} khối, nên gọi là “a bình phương”.`, `$a^3$: ${a} lớp như thế, thành khối lập phương: “a lập phương”.`, `$a^4$: ${a} khối lập phương cạnh ${a}.`][n] };
    },
    steps: ['Dự đoán $3^3$ có bao nhiêu khối rồi xếp thử.', 'Giữ cơ số, tăng số mũ từ 0 đến 4: số khối thay đổi theo quy luật nào?', 'Giải thích $a^m \\cdot a^n = a^{m+n}$ bằng các lớp khối.'],
    ask: ['Vì sao mọi số khác 0 mũ 0 bằng 1?', 'Phân biệt $(-2)^4$ và $-2^4$'],
    quiz: [
      () => { const a = ri(2, 5), n = ri(2, 3); return { q: `Tính $${a}^{${n}}$.`, ans: a ** n, unit: '', hint: `Nhân ${n} thừa số ${a} với nhau.`, sol: `$${a}^{${n}} = ${a ** n}$.`, set: { a, n, xep: 100 } }; },
      () => { const a = ri(2, 5), m = ri(2, 5), n = ri(2, 5); return { q: `$${a}^{${m}} \\cdot ${a}^{${n}} = ${a}^{x}$. Tìm x.`, ans: m + n, unit: '', hint: 'Nhân hai luỹ thừa cùng cơ số: giữ cơ số, cộng số mũ.', sol: `x = ${m} + ${n} = ${m + n}.` }; },
      () => mcq('Kết quả của $\\left(-\\frac{1}{2}\\right)^3$ là:', ['$-\\frac{1}{8}$', '$\\frac{1}{8}$', '$-\\frac{1}{6}$', '$-\\frac{3}{2}$'], 'Số mũ lẻ nên kết quả âm; $2^3 = 8$.', 'Nhân ba thừa số $-\\frac{1}{2}$.')]
  },
  /* ================= Bài 4 ================= */
  {
    id: 'chuyen-ve', group: G1, name: 'Thứ tự phép tính, quy tắc chuyển vế', ...ngang, play: 'chay',
    lead: 'Cân đĩa cho thấy đẳng thức vẫn đúng khi bớt cùng một lượng ở hai vế.',
    keo: 'Chạm vào chồng quả cân trên mỗi đĩa để bớt đi một quả.',
    params: [SEL('phan', 'Nội dung', { can: 'Cân đĩa: chuyển vế', bt: 'Thứ tự phép tính' }, 'can'),
      P('x', 'Khối lượng hộp x', 1, 8, 5, 1, '', { if: s => s.phan === 'can' }), P('a', 'Số quả cân a cạnh hộp', 1, 6, 3, 1, '', { if: s => s.phan === 'can' }),
      P('lt', 'Bớt ở đĩa trái', 0, 6, 0, 1, '', { if: s => s.phan === 'can' }), P('lp', 'Bớt ở đĩa phải', 0, 14, 0, 1, '', { if: s => s.phan === 'can' }), CHK('mo', 'Mở hộp x', false, { if: s => s.phan === 'can' }),
      SEL('vd', 'Biểu thức', { e1: 'Có luỹ thừa và ngoặc', e2: 'Nhân, chia, cộng', e3: 'Phân số' }, 'e1', { if: s => s.phan === 'bt' }), PC('chay', 'Tính từng bước', 0, { if: s => s.phan === 'bt' })],
    draw(D, s, set) {
      const g = Bang(D);
      if (s.phan === 'bt') {
        const list = {
          e1: [['[5 + 2 \\cdot (9 - 2^3)] : 7', 'Đề bài'], ['[5 + 2 \\cdot (9 - 8)] : 7', 'Trong ngoặc tròn: luỹ thừa trước'], ['[5 + 2 \\cdot 1] : 7', 'Tính xong ngoặc tròn'], ['7 : 7', 'Ngoặc vuông: nhân trước, cộng sau'], ['1', 'Phép chia cuối cùng']],
          e2: [['10 + 36 : 2 \\cdot 3', 'Đề bài'], ['10 + 18 \\cdot 3', 'Nhân, chia từ trái sang phải'], ['10 + 54', 'Làm tiếp phép nhân'], ['64', 'Cộng sau cùng']],
          e3: [['\\left(\\frac{2}{3} + \\frac{1}{6}\\right) : \\frac{5}{4}', 'Đề bài'], ['\\frac{5}{6} : \\frac{5}{4}', 'Trong ngoặc trước'], ['\\frac{5}{6} \\cdot \\frac{4}{5}', 'Chia là nhân với số nghịch đảo'], ['\\frac{2}{3}', 'Nhân rồi rút gọn']] }[s.vd];
        const k = Math.floor(s.chay / 100 * (list.length - 1) + 1e-6);
        list.slice(0, k + 1).forEach(([e, why], i) => {
          const y = 4 - i * 1.9;
          g.rect(-8.2, y - 0.75, 8, 1.5, i === k ? 'yellow' : 'paper', i === k ? 0.55 : 0.6);
          g.text(-4.2, y, `$${i ? '= ' : ''}${e}$`); g.text(4.6, y, why);
        });
        g.grow(-9, -5, 9, 5);
        return { rows: [['Đang ở bước', `${k + 1} / ${list.length}`], ['Vừa làm', list[k][1]]], note: 'Thứ tự: trong ngoặc trước; luỹ thừa; nhân và chia; cộng và trừ.' };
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
      return { rows: [['Trên cân', `$${trai} ${sign} ${R}$`, L === R ? 'teal' : 'red'], ['Chuyển vế', lt === a && lp === a ? `$x + ${a} = ${x + a} \\Rightarrow x = ${x + a} - ${a} = ${x}$` : 'Bớt đủ a quả ở cả hai đĩa để còn riêng hộp x.']],
        note: L !== R ? 'Cân nghiêng: chỉ bớt ở một vế thì đẳng thức không còn đúng.' : lt === a && lp === a ? 'Hộp x đứng một mình: số hạng +a chuyển sang vế kia thành −a.' : 'Cân thăng bằng: hai vế bằng nhau.' };
    },
    steps: ['Chỉ bớt một quả ở đĩa trái: chuyện gì xảy ra? Làm sao cho cân thăng bằng lại?', 'Bớt đều hai đĩa đến khi hộp x đứng một mình, rồi viết thành quy tắc chuyển vế.', 'Chọn “Thứ tự phép tính”, đoán bước tiếp theo trước khi chạy.'],
    ask: ['Phát biểu quy tắc chuyển vế kèm ví dụ', 'Thứ tự thực hiện phép tính khi có nhiều loại ngoặc'],
    quiz: [
      () => { const a = ri(2, 6), x = ri(1, 8); return { q: `Tìm x biết $x + ${a} = ${x + a}$.`, ans: x, unit: '', hint: `Chuyển +${a} sang vế phải thành −${a}.`, sol: `$x = ${x + a} - ${a} = ${x}$.`, set: { phan: 'can', x, a, lt: 0, lp: 0 } }; },
      () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 5); return { q: `Tính $${a} + ${b} \\cdot ${c}^2$.`, ans: a + b * c * c, unit: '', hint: 'Luỹ thừa trước, rồi nhân, rồi cộng.', sol: `$${a} + ${b} \\cdot ${c * c} = ${a + b * c * c}$.` }; },
      () => mcq('Chuyển vế đúng từ $x - 7 = 2$ là:', ['$x = 2 + 7$', '$x = 2 - 7$', '$x = 7 - 2$', '$x = -2 - 7$'], 'Số hạng −7 đổi dấu thành +7.', 'Khi chuyển vế phải đổi dấu số hạng.')]
  },
  /* ================= Bài 5 ================= */
  {
    id: 'so-thap-phan', group: G2, name: 'Vòng lặp của phép chia', ...ngang, play: 'chay',
    lead: 'Chia tử cho mẫu: số dư chỉ có hữu hạn giá trị nên phép chia hoặc dừng, hoặc quay vòng.',
    keo: 'Đổi tử số, mẫu số rồi chia từng bước và theo dõi đường đi của số dư.',
    params: [P('a', 'Tử số a', 1, 40, 1, 1, ''), P('b', 'Mẫu số b', 2, 13, 7, 1, ''), PC('chay', 'Chia từng bước', 100)],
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
      g.text(C[0], C[1] - R - 1.35, 'Vòng số dư khi chia cho ' + b);
      const full = k === N, dec = cs.slice(0, k).map((d, i) => (full && i === lap ? '(' : '') + d).join('') + (full && lap >= 0 ? ')' : full ? '' : '…');
      const kq = N ? `${q0}{,}${dec.replace('…', '\\ldots')}` : `${q0}`;
      g.text(3.8, 4.4, `$\\frac{${a}}{${b}} = ${kq}$`);
      for (let i = 0; i < k; i++) g.text(3.8, 3.3 - i * 0.66, `${10 * du[i]} : ${b} = ${cs[i]} (dư ${i + 1 < du.length ? du[i + 1] : r})`);
      g.grow(-10, -5.2, 8, 4.8);
      return { rows: [['Phần nguyên', `${a} : ${b} = ${q0} (dư ${a % b})`], ['Kết quả', `$${kq}$`, 'red'], ['Loại số', !full ? 'Chạy hết để kết luận.' : lap < 0 ? 'Số thập phân hữu hạn.' : `Số thập phân vô hạn tuần hoàn, chu kì ${cs.slice(lap).join('')}.`], ['Số chữ số trong chu kì', !full || lap < 0 ? '—' : `${N - lap}`]],
        note: !full ? 'Mỗi lần số dư lặp lại thì các chữ số cũng lặp lại.' : lap < 0 ? 'Số dư bằng 0 nên phép chia dừng.' : `Số dư ${r} đã xuất hiện trước đó nên từ đây mọi thứ lặp lại.` };
    },
    steps: ['Dự đoán $\\frac{1}{7}$ có chu kì bao nhiêu chữ số rồi chạy kiểm tra.', 'Thử mẫu 2, 4, 5, 8, 10: phép chia luôn dừng. Vì sao?', 'Giải thích vì sao chu kì khi chia cho b không thể dài hơn b − 1 chữ số.'],
    ask: ['Phân số nào viết được thành số thập phân hữu hạn?', 'Làm tròn số với độ chính xác 0,005 nghĩa là gì?'],
    quiz: [
      () => { const [b, ky] = pick([[3, 1], [9, 1], [11, 2], [7, 6], [13, 6]]); return { q: `Viết $\\frac{1}{${b}}$ thành số thập phân. Chu kì có mấy chữ số?`, ans: ky, unit: 'chữ số', hint: 'Chạy phép chia và đếm đến khi số dư lặp lại.', sol: `Chu kì có ${ky} chữ số.`, set: { a: 1, b, chay: 100 } }; },
      () => mcq('Phân số nào viết được thành số thập phân hữu hạn?', ['$\\frac{3}{8}$', '$\\frac{1}{3}$', '$\\frac{2}{7}$', '$\\frac{5}{11}$'], '$\\frac{3}{8} = 0{,}375$; mẫu 8 chỉ có ước nguyên tố 2.', 'Xét ước nguyên tố của mẫu.', { a: 3, b: 8, chay: 100 }),
      () => mcq('Làm tròn $3{,}14159$ với độ chính xác $0{,}005$ được:', ['$3{,}14$', '$3{,}141$', '$3{,}1$', '$3{,}15$'], 'Độ chính xác 0,005 ứng với làm tròn đến hàng phần trăm.', 'Chọn hàng làm tròn trước.')]
  },
  /* ================= Bài 6 ================= */
  {
    id: 'can-bac-hai', group: G2, name: 'Cạnh hình vuông và căn bậc hai', ...ngang, play: 'ghep',
    lead: 'Căn bậc hai số học của S là độ dài cạnh hình vuông có diện tích S.',
    keo: 'Kéo góc hình vuông để dò cạnh; hoặc ghép hai mảnh tam giác thành hình vuông mới.',
    params: [SEL('cach', 'Cách khám phá', { do: 'Dò độ dài cạnh', cat: 'Cắt ghép hình vuông' }, 'do'), P('S', 'Diện tích cần có S', 1, 25, 2, 1, 'ô', { if: s => s.cach === 'do' }),
      P('x', 'Thử cạnh x', 0.5, 5.5, 1.2, 0.01, '', { if: s => s.cach === 'do' }), PC('ghep', 'Ghép hai mảnh', 0, { if: s => s.cach === 'cat' })],
    draw(D, s, set) {
      const g = Bang(D);
      if (s.cach === 'cat') {
        const t = s.ghep / 100, O = [-4, 0], tri = (pts, dx, dy, c) => g.poly(pts.map(([x, y]) => [x + dx, y + dy]), c, 0.8);
        const TL = [-6, 2], TR = [-2, 2], BL = [-6, -2], BR = [-2, -2];
        tri([TL, TR, O], 9 * t, -2 * t, 'teal'); tri([BL, BR, O], 9 * t, 2 * t, 'yellow'); tri([TL, BL, O], 0, 0, 'paper'); tri([TR, BR, O], 0, 0, 'paper');
        g.text(-4, 2.75, '2 dm'); g.text(-6.9, 0, '2 dm');
        if (t >= 1) { g.text(5, 0, 'S = 2 dm²'); g.text(7.3, 1.6, '$\\sqrt{2}$ dm'); }
        g.grow(-8, -3.4, 8.6, 3.6);
        return { rows: [['Hình vuông lớn', '4 dm²'], ['Mỗi tam giác', '4 : 4 = 1 dm²'], ['Hai tam giác ghép lại', '2 dm²', 'teal'], ['Cạnh hình vuông mới', '$\\sqrt{2} \\approx 1{,}414$ dm', 'red']], note: t >= 1 ? 'Hình vuông mới có diện tích 2 dm² nên cạnh của nó là $\\sqrt{2}$ dm.' : 'Kéo “Ghép hai mảnh” hoặc chạy mô phỏng.' };
      }
      const u = 1.35, ox = -7.5, oy = -4, x = s.x, S = s.S, q = x * x, du = q - S;
      g.rect(ox, oy, x * u, x * u, 'teal', 0.5);
      for (let i = 0; i <= 6; i++) { g.thin(ox + i * u, oy, ox + i * u, oy + 6 * u); g.thin(ox, oy + i * u, ox + 6 * u, oy + i * u); }
      g.text(ox + x * u / 2, oy - 0.65, `$x = ${so(x, 2)}$`); g.text(ox + x * u / 2, oy + x * u / 2, `$x^2 = ${so(q, 2)}$`);
      const H = 8, y0 = -4, h = v => y0 + Math.min(v, 30) / 30 * H;
      g.rect(5, y0, 1.6, h(q) - y0, Math.abs(du) < 0.03 ? 'yellow' : 'teal', 0.85); g.line(4.3, h(S), 7.3, h(S), 'red', 0.08);
      g.text(8.4, h(S), `$S = ${S}$`); g.text(5.8, y0 - 0.65, 'So diện tích');
      g.grow(ox - 0.5, -5.2, 9.5, 4.6);
      D.handle(g.at(ox + x * u, oy + x * u, 0.05), 'wall', (X1, Y1) => set({ x: within((X1 - ox + Y1 - oy) / 2 / u, 0.5, 5.5, 0.01) }));
      const gan = Math.abs(du) < 0.03, dung = Number.isInteger(Math.sqrt(S));
      return { rows: [['Cạnh đang thử', `$x = ${so(x, 2)}$`], ['Diện tích', `$x^2 = ${so(q, 4)}$`, 'teal'], ['So với S', gan ? 'Rất sát S.' : du < 0 ? 'Còn nhỏ hơn S: tăng x.' : 'Lớn hơn S: giảm x.', 'red'], ['$\\sqrt{S}$', gan ? `$\\sqrt{${S}} ${dung ? `= ${Math.sqrt(S)}` : `\\approx ${so(Math.sqrt(S), 3)}`}$` : 'Dò sát hơn để đọc.']],
        note: gan ? (dung ? `${S} là số chính phương: căn bậc hai số học của nó là số tự nhiên.` : `$\\sqrt{${S}}$ là số vô tỉ: phần thập phân kéo dài mãi, không tuần hoàn.`) : 'Kéo góc trên bên phải của hình vuông để diện tích đúng bằng S.' };
    },
    steps: ['Dò cạnh hình vuông diện tích 9 ô rồi 2 ô. Trường hợp nào tìm được số “đẹp”?', 'Với S = 2, thử $x = 1{,}4$; $1{,}41$; $1{,}414$ và so sánh $x^2$.', 'Cắt ghép để thấy đoạn dài $\\sqrt{2}$ có thật trên hình.'],
    ask: ['Vì sao $\\sqrt{2}$ là số vô tỉ?', 'Phân biệt căn bậc hai số học của 9 với các số có bình phương bằng 9'],
    quiz: [
      () => { const a = ri(2, 12); return { q: `Tính $\\sqrt{${a * a}}$.`, ans: a, unit: '', hint: 'Số không âm nào bình phương lên được số đó?', sol: `$\\sqrt{${a * a}} = ${a}$ vì $${a}^2 = ${a * a}$.` }; },
      () => { const a = ri(3, 15); return { q: `Sân hình vuông có diện tích ${a * a} m². Tính chu vi sân (m).`, ans: 4 * a, unit: 'm', hint: 'Tìm cạnh trước.', sol: `Cạnh ${a} m, chu vi ${4 * a} m.` }; },
      () => mcq('Số nào sau đây là số vô tỉ?', ['$\\sqrt{2}$', '$\\sqrt{16}$', '$0{,}(3)$', '$\\frac{22}{7}$'], '$\\sqrt{2}$ viết dạng thập phân vô hạn không tuần hoàn.', 'Số vô tỉ không viết được thành phân số.', { cach: 'do', S: 2 })]
  },
  /* ================= Bài 7 ================= */
  {
    id: 'so-thuc', group: G2, name: 'Điểm biểu diễn số thực', ...ngang, play: 'quay',
    lead: 'Mỗi số thực ứng với một điểm trên trục số, kể cả số vô tỉ.',
    keo: 'Chọn một số rồi dựng điểm; với “Tự kéo” hãy kéo điểm đỏ để xem giá trị tuyệt đối.',
    params: [SEL('chon', 'Số cần biểu diễn', { can2: '√2', am: '−√2', can5: '√5', pi: 'π', tp: '1,(3)', tuy: 'Tự kéo' }, 'can2'), P('x', 'Số x', -4, 4, -2.5, 0.1, '', { if: s => s.chon === 'tuy' }), PC('quay', 'Dựng điểm', 100), CHK('gttd', 'Hiện giá trị tuyệt đối', true)],
    draw(D, s, set) {
      const g = Bang(D), u = 2.5, t = s.quay / 100, c = s.chon;
      const val = { can2: Math.SQRT2, am: -Math.SQRT2, can5: Math.sqrt(5), pi: Math.PI, tp: 4 / 3, tuy: s.x }[c];
      const ten = { can2: '\\sqrt{2}', am: '-\\sqrt{2}', can5: '\\sqrt{5}', pi: '\\pi', tp: '1{,}(3)', tuy: so(s.x, 1) }[c];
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
        g.line(0, 0, cx, 0, 'red', 0.11); g.text(0, u + 0.6, 'Đường kính 1');
      }
      if (c === 'tp') { g.dot(u + u / 3 * t, 0, 'red', 0.2); g.text(1.5 * u, 1.1, 'Chia đoạn từ 1 đến 2 thành 3 phần'); }
      if (t >= 1 || c === 'tuy') { g.dot(val * u, 0, 'red', 0.22); g.text(val * u, c === 'pi' || c === 'tp' ? -1.6 : -1.6, `$${ten}$`); }
      if (s.gttd && (t >= 1 || c === 'tuy')) { g.line(0, -2.4, val * u, -2.4, 'red', 0.08); g.line(0, -2.6, 0, -2.2, 'red'); g.line(val * u, -2.6, val * u, -2.2, 'red'); g.text(val * u / 2, -3.1, `$|x| ${c === 'tuy' || c === 'tp' ? '=' : '\\approx'} ${so(Math.abs(val), 3)}$`); }
      g.grow(-4 * u - 1, -3.6, 4 * u + 1.2, 4);
      if (c === 'tuy') D.handle(g.at(val * u, 0, 0.05), 'wall', x => set({ x: within(x / u, -4, 4, 0.1) }));
      const huuti = c === 'tp' || c === 'tuy';
      return { rows: [['Số thực', `$${ten}$`, 'red'], ['Dạng thập phân', { can2: '1,41421356…', am: '−1,41421356…', can5: '2,23606797…', pi: '3,14159265…', tp: '1,3333…', tuy: so(val, 1).replace('{,}', ',') }[c]], ['Loại', huuti ? 'Số hữu tỉ.' : 'Số vô tỉ.'], ['Giá trị tuyệt đối', `$|${ten}| = ${val < 0 ? ten.replace('-', '') : ten}$`]],
        note: c === 'pi' ? 'Hình tròn đường kính 1 lăn đúng một vòng thì đi được một đoạn dài π.' : c === 'tp' ? '1,(3) là số hữu tỉ: bằng 4/3.' : c === 'tuy' ? 'Giá trị tuyệt đối là khoảng cách từ điểm đến O nên không bao giờ âm.' : 'Đường chéo của hình chữ nhật được quay xuống trục số bằng compa.' };
    },
    steps: ['Dựng $\\sqrt{2}$ và $-\\sqrt{2}$: hai điểm có vị trí thế nào so với O?', 'Lăn hình tròn để tìm điểm biểu diễn π, so sánh π với 3,14.', 'Chọn “Tự kéo”, tìm tất cả các số có $|x| = 2{,}5$.'],
    ask: ['Số thực gồm những loại số nào?', 'Vì sao trục số gọi là trục số thực?'],
    quiz: [
      () => { const a = ri(1, 39) / 10; return { q: `Tính $|-${so(a)}|$.`, ans: a, unit: '', hint: 'Khoảng cách đến O.', sol: `$|-${so(a)}| = ${so(a)}$.`, set: { chon: 'tuy', x: -a } }; },
      () => mcq('Có bao nhiêu số thực x thoả mãn $|x| = 2{,}5$?', ['Hai số: 2,5 và −2,5', 'Một số: 2,5', 'Một số: −2,5', 'Không có số nào'], 'Hai điểm cách O 2,5 đơn vị nằm ở hai phía.', 'Nghĩ về hai phía của O.', { chon: 'tuy', x: 2.5 }),
      () => mcq('Khẳng định nào đúng?', ['$\\sqrt{2} \\in \\mathbb{R}$', '$\\sqrt{2} \\in \\mathbb{Q}$', '$\\pi \\in \\mathbb{Z}$', '$-3 \\notin \\mathbb{R}$'], '$\\sqrt{2}$ là số vô tỉ nên là số thực.', 'Số thực gồm số hữu tỉ và số vô tỉ.', { chon: 'can2' })]
  });
}
