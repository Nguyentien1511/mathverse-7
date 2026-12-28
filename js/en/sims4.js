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
  const G7 = 'Biểu thức đại số và đa thức một biến', G8 = 'Biến cố và xác suất', ngang = { cam: [0, 0], flat: 'front' };
  const f = x => String(+(+x).toFixed(3)).replace('.', ',');
  const CHIA = { a: [[1, 5, 6], [1, 2]], b: [[1, 0, 0, -8], [1, -2]], c: [[5, -3, -1, 7], [1, 0, 1]], d: [[2, -3, -3, 6, -2], [1, 0, -2]], e: [[3, 0, 0, -6, -5], [1, 3, -1]] };
  const BC = {
    gt1: ['Tổng số chấm lớn hơn 1', (i, j) => i + j > 1], b1: ['Tổng số chấm bằng 1', (i, j) => i + j === 1], b7: ['Tổng số chấm bằng 7', (i, j) => i + j === 7],
    h6: ['Cả hai mặt 6 chấm', (i, j) => i === 6 && j === 6], h: ['Hiệu số chấm bằng 6', (i, j) => Math.abs(i - j) === 6], chan: ['Tổng số chấm là số chẵn', (i, j) => (i + j) % 2 === 0] };
  SIMS.push(
  /* ================= Bài 24 ================= */
  {
    id: 'bieu-thuc', group: G7, name: 'Biểu thức và giá trị của biểu thức', ...ngang, play: 'x',
    lead: 'Một biểu thức mô tả cả một họ hình; thay số vào biến để được giá trị cụ thể.',
    keo: 'Kéo góc hình chữ nhật để đổi x, hoặc chạy mô phỏng cho x tăng dần.',
    params: [SEL('bt', 'Đại lượng', { cv: 'Chu vi hình chữ nhật', dt: 'Diện tích hình chữ nhật', duong: 'Quãng đường đã đi' }, 'cv'), P('x', 'Biến x', 0.5, 6, 2, 0.5, ''), P('y', 'Biến y (giờ đi bộ)', 0, 3, 1, 0.5, '', { if: s => s.bt === 'duong' })],
    draw(D, s, set) {
      const g = Bang(D), { x, y, bt } = s;
      if (bt === 'duong') {
        const L = 40 * x + 5 * y, k = 17 / 255, x0 = -8.5, xe = x0 + 40 * x * k;
        g.rect(x0, -0.3, 40 * x * k, 0.6, 'red', 0.9); if (y) g.rect(xe, -0.3, 5 * y * k, 0.6, 'yellow', 0.95);
        g.line(x0, -0.9, x0, 0.9, 'ink'); g.line(xe, -0.7, xe, 0.7, 'ink'); g.line(xe + 5 * y * k, -0.9, xe + 5 * y * k, 0.9, 'ink');
        g.text((x0 + xe) / 2, 1.1, `ô tô: 40 · ${f(x)} = ${f(40 * x)} km`); if (y) g.text(xe + 5 * y * k / 2, -1.4, `đi bộ: 5 · ${f(y)} = ${f(5 * y)} km`);
        g.text(0, 3.2, `$40x + 5y = 40 \\cdot ${so(x)} + 5 \\cdot ${so(y)} = ${so(L)}$`);
        g.grow(-9.5, -3, 9.5, 4.2);
        D.grab(g.at(xe, 0, 0.05), null, () => ({ move: gg => { const q = gg.wall(0); if (q) set({ x: within((q.x - x0) / k / 40, 0.5, 6, 0.5) }); } }));
        return { rows: [['Biểu thức', '$40x + 5y$'], ['Biến', 'x (giờ đi ô tô), y (giờ đi bộ)'], ['Giá trị', `${f(L)} km`, 'red']], note: 'Mỗi cặp giá trị của x và y cho một giá trị của biểu thức.' };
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
      return { rows: [['Biểu thức', `$${bieu}$`], ['Thay x = ' + f(x), `$${thay}$`], ['Giá trị', bt === 'cv' ? `${f(V1)} (đơn vị dài)` : `${f(V1)} (đơn vị diện tích)`, bt === 'cv' ? 'red' : 'teal']], note: 'x là biến: nó nhận nhiều giá trị, mỗi giá trị cho một hình chữ nhật khác nhau.' };
    },
    steps: ['Viết biểu thức trước khi xem, rồi kiểm tra bằng x = 2 và x = 5.', 'Tăng x thêm 1: chu vi tăng thêm bao nhiêu? Diện tích thì sao?', 'Đổi sang quãng đường: biểu thức có mấy biến?'],
    ask: ['Biểu thức số khác biểu thức đại số thế nào?', 'Viết biểu thức tính tiền mua x vở và y bút'],
    quiz: [
      () => { const x = ri(1, 6); return { q: `Tính giá trị của $4x + 6$ tại $x = ${x}$.`, ans: 4 * x + 6, unit: '', hint: 'Thay x rồi tính.', sol: `$4 \\cdot ${x} + 6 = ${4 * x + 6}$.`, set: { bt: 'cv', x } }; },
      () => { const x = ri(1, 6); return { q: `Tính giá trị của $x(x + 3)$ tại $x = ${x}$.`, ans: x * (x + 3), unit: '', hint: 'Tính trong ngoặc trước.', sol: `$${x} \\cdot ${x + 3} = ${x * (x + 3)}$.`, set: { bt: 'dt', x } }; }]
  },
  /* ================= Bài 25 ================= */
  {
    id: 'da-thuc', group: G7, name: 'Giá trị và nghiệm của đa thức', ...ngang, play: 'x',
    lead: 'Cho x chạy, giá trị P(x) thay đổi; chỗ P(x) = 0 chính là nghiệm.',
    keo: 'Kéo điểm đỏ sang trái, phải để đổi x; đổi ba hệ số của đa thức.',
    params: [P('a', 'Hệ số của x²', -2, 2, 1, 0.5, ''), P('b', 'Hệ số của x', -5, 5, -1, 0.5, ''), P('c', 'Hệ số tự do', -6, 6, -2, 0.5, ''), P('x', 'Giá trị của x', -4, 4, 1, 0.1, '')],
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
      return { rows: [['Đa thức', `$P(x) = ${bt}$`], ['Bậc; hệ số cao nhất', a || b || c ? `bậc ${bac}; ${f(a || b || c)}` : 'Đa thức không, không có bậc'], ['Hệ số tự do', f(c)], ['Giá trị tại x', `$P(${so(x)}) = ${so(v, 2)}$`, 'red'],
          ['Nghiệm', !a && !b ? (c ? 'Không có nghiệm.' : 'Mọi số đều là nghiệm.') : nghiem.length ? nghiem.map(r => (Math.abs(r * 100 - Math.round(r * 100)) < 1e-6 ? '' : '≈ ') + f(+r.toFixed(2))).join(' ; ') : 'Không có nghiệm.', 'yellow']],
        note: Math.abs(v) < 1e-9 ? `P(${f(x)}) = 0 nên x = ${f(x)} là một nghiệm.` : 'Chấm vàng trên trục ngang đánh dấu các nghiệm. Đường cong chỉ để theo dõi giá trị, không yêu cầu vẽ ở lớp 7.' };
    },
    steps: ['Cho x = −1; 0; 1; 2, lập bảng giá trị của $x^2 - x - 2$ và tìm nghiệm.', 'Đổi hệ số tự do: các nghiệm thay đổi thế nào?', 'Tìm bộ hệ số để đa thức không có nghiệm.'],
    ask: ['Nghiệm của đa thức là gì?', 'Đa thức bậc 2 có tối đa mấy nghiệm?'],
    quiz: [
      () => { const x = ri(-3, 3); return { q: `Cho $P(x) = x^2 - x - 2$. Tính $P(${x})$.`, ans: x * x - x - 2, unit: '', hint: 'Đặt số âm trong ngoặc khi thay.', sol: `$P(${x}) = ${x * x - x - 2}$.`, set: { a: 1, b: -1, c: -2, x } }; },
      () => { const r = ri(-4, 4), k = pick([2, 3, 5]); return { q: `Tìm nghiệm của đa thức $${daThuc([k, -k * r])}$.`, ans: r, unit: '', hint: 'Cho đa thức bằng 0 rồi chuyển vế.', sol: `Nghiệm là x = ${r}.` }; }]
  },
  /* ================= Bài 26 ================= */
  {
    id: 'gach-dai-so', group: G7, name: 'Cộng, trừ đa thức bằng gạch đại số', ...ngang, play: 'gop',
    lead: 'Mỗi tấm gạch là một đơn thức; hai tấm cùng loại trái dấu triệt tiêu nhau.',
    keo: 'Đổi hệ số của P và Q, chọn cộng hoặc trừ, rồi gộp gạch.',
    params: [SEL('pt', 'Phép tính', { cong: 'P + Q', tru: 'P − Q' }, 'cong'), P('a', 'P: hệ số x²', -3, 3, 2, 1, ''), P('b', 'P: hệ số x', -4, 4, -3, 1, ''), P('c', 'P: số hạng tự do', -4, 4, 2, 1, ''),
      P('d', 'Q: hệ số x²', -3, 3, -1, 1, ''), P('e', 'Q: hệ số x', -4, 4, 1, 1, ''), P('h', 'Q: số hạng tự do', -4, 4, -3, 1, ''), PC('gop', 'Gộp gạch', 0)],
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
      return { rows: [['P', `$${daThuc(Ps)}$`], ['Q', `$${daThuc([s.d, s.e, s.h])}$`], [s.pt === 'tru' ? 'P − Q' : 'P + Q', t >= 1 ? `$${daThuc(R)}$` : 'Gộp gạch để xem.', 'teal']],
        note: s.pt === 'tru' ? 'Trừ Q là cộng với −Q: mọi tấm gạch của Q đổi màu.' : 'Gạch xanh mang dấu cộng, gạch đỏ mang dấu trừ. Một xanh gặp một đỏ cùng loại thì mất cả hai.' };
    },
    steps: ['Dự đoán kết quả theo từng loại gạch rồi mới gộp.', 'Chuyển sang P − Q, giải thích vì sao gạch của Q đổi màu.', 'Tìm Q sao cho P + Q = 0.'],
    ask: ['Cách đặt tính trừ hai đa thức', 'Thế nào là hai đa thức đối nhau?'],
    quiz: [
      () => { const a = ri(-4, 4), b = ri(-4, 4); return { q: `Trong tổng $(${daThuc([a, 1])}) + (${daThuc([b, 2])})$, hệ số của x là bao nhiêu?`, ans: a + b, unit: '', hint: 'Cộng hệ số của hai hạng tử bậc 1.', sol: `${a} + (${b}) = ${a + b}.`, set: { pt: 'cong', a: 0, b: a, c: 1, d: 0, e: b, h: 2 } }; },
      () => mcq('Kết quả của $(x^2 + 1) - (x^2 - x)$ là:', ['$x + 1$', '$2x^2 - x + 1$', '$1 - x$', '$x^2 + x + 1$'], 'Bỏ ngoặc có dấu trừ thì đổi dấu mọi hạng tử.', '−(x² − x) = −x² + x.', { pt: 'tru', a: 1, b: 0, c: 1, d: 1, e: -1, h: 0 })]
  },
  /* ================= Bài 27 ================= */
  {
    id: 'nhan-da-thuc', group: G7, name: 'Nhân đa thức bằng diện tích', ...ngang, play: 'tach',
    lead: 'Tích (ax + b)(cx + d) là diện tích hình chữ nhật, chia thành bốn mảnh.',
    keo: 'Đổi các hệ số; chạy mô phỏng để tách bốn mảnh diện tích.',
    params: [P('a', 'Hệ số a', 1, 3, 1, 1, ''), P('b', 'Số b', 0, 5, 2, 1, ''), P('c', 'Hệ số c', 1, 3, 1, 1, ''), P('d', 'Số d', 0, 5, 3, 1, ''), P('x', 'Độ dài x (để vẽ)', 1.5, 4, 2.5, 0.5, ''), PC('tach', 'Tách các mảnh', 0)],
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
      return { rows: [['Bốn tích', `$${daThuc([a * c, 0, 0])}$ ; $${daThuc([a * d, 0])}$ ; $${daThuc([b * c, 0])}$ ; ${b * d}`], ['Gộp hạng tử bậc 1', `$${daThuc([a * d, 0])} + ${daThuc([b * c, 0])} = ${daThuc([a * d + b * c, 0])}$`], ['Tích', `$${daThuc(R)}$`, 'teal']], note: 'Nhân mỗi hạng tử của đa thức này với mỗi hạng tử của đa thức kia, ứng với bốn mảnh hình.' };
    },
    steps: ['Đặt a = c = 1, b = 2, d = 3, dự đoán bốn diện tích.', 'Cho b = d và quan sát: xuất hiện hình vuông nào?', 'Thay x bằng số, so sánh diện tích lớn với tổng bốn mảnh.'],
    ask: ['Quy tắc nhân hai đa thức', 'Khai triển (x + 1)² bằng hình vẽ'],
    quiz: [
      () => { const b = ri(1, 5), d = ri(1, 5); return { q: `Trong tích $(x + ${b})(x + ${d})$, hệ số của x là bao nhiêu?`, ans: b + d, unit: '', hint: 'Có hai mảnh chứa x bậc 1.', sol: `$x^2 + ${b + d}x + ${b * d}$.`, set: { a: 1, b, c: 1, d, tach: 100 } }; },
      () => mcq('Tích $2x(x + 3)$ bằng:', ['$2x^2 + 6x$', '$2x^2 + 3$', '$2x + 6$', '$8x^2$'], 'Nhân 2x với từng hạng tử.', 'Phân phối vào cả hai hạng tử.', { a: 2, b: 0, c: 1, d: 3 })]
  },
  /* ================= Bài 28 ================= */
  {
    id: 'chia-da-thuc', group: G7, name: 'Đặt tính chia đa thức', ...ngang, play: 'buoc',
    lead: 'Chia hạng tử cao nhất, nhân ngược lại, trừ đi, rồi lặp lại cho đến khi bậc của dư nhỏ hơn bậc số chia.',
    keo: 'Chọn một phép chia và chạy từng bước.',
    params: [SEL('vd', 'Phép chia', { a: '(x² + 5x + 6) : (x + 2)', b: '(x³ − 8) : (x − 2)', c: '(5x³ − 3x² − x + 7) : (x² + 1)', d: '(2x⁴ − 3x³ − 3x² + 6x − 2) : (x² − 2)', e: '(3x⁴ − 6x − 5) : (x² + 3x − 1)' }, 'c'), PC('buoc', 'Chia từng bước', 0)],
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
      return { rows: [['Đang làm', !k ? 'Chưa bắt đầu.' : k % 2 ? `Tìm hạng tử $${don(dang.q, dang.bac)}$ của thương rồi nhân với số chia.` : 'Trừ để được dư mới.'], ['Thương Q', het ? `$${daThuc(thuong)}$` : '…', 'teal'], ['Dư R', het ? `$${daThuc(du)}$` : '…', 'red']],
        note: het ? `$A = B \\cdot (${daThuc(thuong)})${du.some(v => v) ? ` + (${daThuc(du)})` : ''}$. ${du.some(v => v) ? 'Dư có bậc nhỏ hơn bậc số chia nên dừng.' : 'Dư bằng 0: phép chia hết.'}` : 'Chạy mô phỏng hoặc kéo thanh “Chia từng bước”.' };
    },
    steps: ['Trước mỗi bước, tự tìm hạng tử tiếp theo của thương.', 'Giải thích vì sao phải để trống chỗ bậc bị khuyết.', 'Kiểm tra lại bằng đẳng thức A = B · Q + R.'],
    ask: ['Khi nào phép chia đa thức dừng lại?', 'Cách chia đa thức cho đơn thức'],
    quiz: [
      () => mcq('Khi chia cho $x^2 + 1$, dư có thể là:', ['$-6x + 10$', '$x^2$', '$2x^3$', '$x^2 - 1$'], 'Bậc của dư phải nhỏ hơn 2.', 'So bậc của dư với bậc số chia.', { vd: 'c', buoc: 100 }),
      () => { const a = ri(2, 9), b = ri(2, 5); return { q: `Tính $${a * b}x^5 : ${b}x^2$. Hệ số của thương là bao nhiêu?`, ans: a, unit: '', hint: 'Chia hệ số, trừ số mũ.', sol: `Thương là $${a}x^3$.` }; }]
  },
  /* ================= Bài 29 ================= */
  {
    id: 'xuc-xac', group: G8, name: 'Gieo hai xúc xắc: các loại biến cố', cam: [-0.3, 0.8], play: null,
    lead: 'Bảng 36 ô liệt kê mọi kết quả; ô vàng là kết quả làm biến cố xảy ra.',
    keo: 'Bấm “Gieo” bên phải để gieo hai xúc xắc.',
    params: [SEL('bc', 'Biến cố', Object.fromEntries(Object.entries(BC).map(([k, v]) => [k, v[0]])), 'b7', { apply: s => { s.cnt = 0; s.hit = 0; } }), AN('u', 3, 1, 6), AN('v', 4, 1, 6), AN('lan', 100, 0, 100), AN('cnt', 0, 0, 1e6), AN('hit', 0, 0, 1e6)],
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
      D.label(fl(o + 3 * c, 4.6, 0.1), 'xúc xắc vàng', 'dim'); D.label(fl(o - 1.2, 0, 0.1), 'trắng', 'dim');
      D.grow(V(-8.2, 0, -5), V(7, 4, 4.4));
      D.label(V(-4.7, 4.6, 0.6), t >= 1 ? `${s.u} + ${s.v} = ${s.u + s.v}` : '…', 'dim');
      const gieo = () => {
        if (s.lan < 100) return;
        set({ u: ri(1, 6), v: ri(1, 6), lan: 0 });
        glide(s, set, 'lan', 100, 1, 1100, () => set({ cnt: s.cnt + 1, hit: s.hit + (BC[s.bc][1](s.u, s.v) ? 1 : 0) }));
      };
      D.dock('right', { items: [{ icon: 'turn', label: 'Gieo', tap: gieo }] });
      const loai = thuan === 36 ? 'Biến cố chắc chắn' : thuan === 0 ? 'Biến cố không thể' : 'Biến cố ngẫu nhiên';
      return { rows: [['Biến cố', ten], ['Loại', loai, 'teal'], ['Kết quả làm biến cố xảy ra', `${thuan} / 36 ô`, 'yellow'], ['Đã gieo', `${s.cnt} lần, biến cố xảy ra ${s.hit} lần`, 'red']], note: thuan === 36 ? 'Mọi ô đều vàng: gieo thế nào biến cố cũng xảy ra.' : thuan === 0 ? 'Không có ô vàng: biến cố không bao giờ xảy ra.' : 'Có ô vàng và ô trắng: không biết trước lần gieo này có xảy ra hay không.' };
    },
    steps: ['Đoán loại của từng biến cố trước khi nhìn bảng.', 'Gieo 10 lần biến cố “Tổng bằng 7”, ghi số lần xảy ra.', 'Tự nghĩ một biến cố chắc chắn và một biến cố không thể khác.'],
    ask: ['Phân biệt ba loại biến cố', 'Cho ví dụ biến cố ngẫu nhiên trong đời sống'],
    quiz: [
      () => mcq('“Tổng số chấm trên hai xúc xắc lớn hơn 1” là biến cố gì?', ['Chắc chắn', 'Không thể', 'Ngẫu nhiên', 'Không phải biến cố'], 'Tổng nhỏ nhất là 2.', 'Tổng nhỏ nhất có thể là bao nhiêu?', { bc: 'gt1' }),
      () => mcq('“Hiệu số chấm trên hai xúc xắc bằng 6” là biến cố gì?', ['Không thể', 'Chắc chắn', 'Ngẫu nhiên', 'Đồng khả năng'], 'Hiệu lớn nhất là 6 − 1 = 5.', 'Hiệu lớn nhất có thể là bao nhiêu?', { bc: 'h' })]
  },
  /* ================= Bài 30 ================= */
  {
    id: 'vong-quay', group: G8, name: 'Vòng quay và xác suất', ...ngang, play: null,
    lead: 'Các phần bằng nhau thì khả năng như nhau; quay càng nhiều, tỉ lệ trúng càng gần xác suất.',
    keo: 'Bấm “Quay” (một lần) hoặc “×100” (trăm lần) bên phải; đổi số phần và số phần đỏ.',
    params: [P('n', 'Số phần bằng nhau', 2, 12, 8, 1, '', { apply: s => { s.k = Math.min(s.k, s.n); s.lan = 0; s.trung = 0; } }), P('k', 'Số phần màu đỏ', 0, 12, 3, 1, '', { apply: s => { s.k = Math.min(s.k, s.n); s.lan = 0; s.trung = 0; } }), AN('goc', 0, -1e9, 1e9), AN('lan', 0, 0, 1e7), AN('trung', 0, 0, 1e7)],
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
      [[3, p, 'red', 'Xác suất', `${ps(k, n)}`], [6.6, q, 'yellow', 'Đã quay', s.lan ? f(+q.toFixed(3)) : '—']].forEach(([x, v, c, ten, val]) => {
        if (v) g.rect(x - 0.8, y0, 1.6, v * H, c, 0.9); g.rect(x - 0.8, y0, 1.6, H, 'paper', 0.08);
        g.text(x, y0 - 0.7, ten); g.text(x, y0 + Math.max(v * H, 0) + 0.7, val.includes('frac') ? `$${val}$` : val);
      });
      g.line(1.9, y0 + p * H, 7.7, y0 + p * H, 'red', 0.04);
      g.grow(-10, -5.6, 8.6, 5.6);
      const trongKim = goc => Math.floor((((-goc) % 360) + 360) % 360 / step);
      const quay = () => { if (s.dang) return; s.dang = true; glide(s, set, 'goc', s.goc + 720 + Math.random() * 360, 0.1, 1500, () => { s.dang = false; set({ lan: s.lan + 1, trung: s.trung + (trongKim(s.goc) < k ? 1 : 0) }); }); };
      const nhieu = () => { if (s.dang) return; let hit = 0; for (let i = 0; i < 100; i++) if (ri(0, n - 1) < k) hit++; set({ lan: s.lan + 100, trung: s.trung + hit }); };
      D.dock('right', { items: [{ icon: 'turn', label: 'Quay', tap: quay }, { icon: 'turn', label: '×100', tap: nhieu }, { icon: 'flip', label: 'Xoá', tap: () => set({ lan: 0, trung: 0 }) }] });
      return { rows: [['Xác suất kim chỉ phần đỏ', `$\\frac{${k}}{${n}}$${k && k < n && UCLN(k, n) > 1 ? ` = $${ps(k, n)}$` : ''}`, 'red'], ['Số lần quay', `${s.lan}`], ['Số lần trúng đỏ', `${s.trung}`], ['Tỉ lệ trúng', s.lan ? f(+q.toFixed(3)) : 'Chưa quay', 'yellow']],
        note: k === 0 ? 'Không có phần đỏ: biến cố không thể, xác suất 0.' : k === n ? 'Cả vòng đỏ: biến cố chắc chắn, xác suất 1.' : 'Mỗi phần là một kết quả đồng khả năng. Vài lần quay có thể lệch nhiều; hàng trăm lần thì sát hơn.' };
    },
    steps: ['Dự đoán xác suất, quay 10 lần và so sánh.', 'Bấm “×100” vài lần: tỉ lệ trúng thay đổi thế nào?', 'Tạo vòng quay có biến cố chắc chắn và vòng có biến cố không thể.'],
    ask: ['Xác suất của biến cố là gì?', 'Quay 10 lần không trúng thì lần sau có chắc trúng không?'],
    quiz: [
      () => { const n = pick([4, 5, 8, 10]), k = ri(1, n - 1); return { q: `Vòng quay chia ${n} phần bằng nhau, ${k} phần đỏ. Xác suất kim chỉ phần đỏ là bao nhiêu? (số thập phân)`, ans: k / n, unit: '', hint: 'Số phần đỏ chia cho tổng số phần.', sol: `${k} : ${n} = ${so(k / n)}.`, set: { n, k } }; },
      () => mcq('Gieo một xúc xắc cân đối, xác suất được mặt 6 chấm là:', ['$\\frac{1}{6}$', '$\\frac{1}{2}$', '$\\frac{5}{6}$', '1'], 'Sáu mặt đồng khả năng.', 'Có mấy kết quả như nhau?', { n: 6, k: 1 })]
  });
}
