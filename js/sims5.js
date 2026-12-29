/* Mô phỏng riêng cho các bài Hình học trước đây dùng chung mô hình (bài 10, 11, 14, 15, 31, 35) và mục lục Lab theo từng bài. */
{
  const G3 = 'Góc và đường thẳng song song', GT = 'Tam giác', GQ = 'Quan hệ trong tam giác', ngang = { cam: [0, 0], flat: 'front' };
  const huong = d => V(Math.cos(d * RAD), Math.sin(d * RAD), 0);
  const tim = id => SIMS.find(m => m.id === id);

  /* ---- Bài 13 và bài 14: mỗi bài một mô hình, chỉ có các trường hợp của bài đó ---- */
  const bang = tim('tam-giac-bang-nhau'), chiGiu = (m, k, ds) => m.params.map(p => p.k === k ? { ...p, opts: Object.fromEntries(ds.map(d => [d, p.opts[d]])), v: ds[0] } : p);
  SIMS.push({ ...bang, id: 'bang-nhau-2-3', name: 'Trường hợp c.g.c và g.c.g', params: chiGiu(bang, 'th', ['cgc', 'gcg', 'ccg']),
    steps: ['Cho hai cạnh và góc xen giữa: mọi bạn vẽ được mấy tam giác khác nhau?', 'Chuyển sang “Góc – cạnh – góc” rồi chồng hình kiểm tra.', 'Chọn “Cạnh – cạnh – góc”: vì sao góc phải xen giữa hai cạnh?'],
    ask: ['Cho em một bài chứng minh dùng trường hợp c.g.c', 'Góc – cạnh – góc khác gì cạnh – góc – cạnh?'] });
  Object.assign(bang, { name: 'Trường hợp cạnh – cạnh – cạnh', params: chiGiu(bang, 'th', ['ccc']),
    steps: ['Mỗi nhóm nhận ba độ dài và vẽ tam giác trên giấy, rồi so sánh các bài.', 'Lật, xoay và chồng hai tam giác để kiểm tra chúng trùng khít.', 'Đổi độ dài sao cho không dựng được tam giác và giải thích.'],
    ask: ['Vì sao ba cạnh đã xác định một tam giác duy nhất?', 'Cho em một bài chứng minh dùng trường hợp c.c.c'],
    quiz: [
      () => mcq('△ABC và △MNP có AB = MN, BC = NP, CA = PM. Hai tam giác bằng nhau theo trường hợp nào?', ['Cạnh – cạnh – cạnh', 'Cạnh – góc – cạnh', 'Góc – cạnh – góc', 'Chưa đủ điều kiện'], 'Ba cạnh bằng nhau từng đôi một.', 'Đếm số cạnh đã biết bằng nhau.', { th: 'ccc' }),
      () => { const a = ri(4, 9), b = ri(4, 9), c = ri(4, 7); return { q: `△ABC = △DEF, biết AB = ${a} cm, BC = ${b} cm, DF = ${c} cm. Tính chu vi △ABC (cm).`, ans: a + b + c, unit: 'cm', hint: 'DF tương ứng với cạnh AC.', sol: `AC = DF = ${c} nên chu vi = ${a} + ${b} + ${c} = ${a + b + c} cm.` }; }] });

  /* ---- Bài 34 và bài 35 ---- */
  const dq = tim('dong-quy'), cau = dq.quiz;
  SIMS.push({ ...dq, id: 'dong-quy-cao', group: GQ, name: 'Ba đường trung trực, ba đường cao', params: chiGiu(dq, 'loai', ['tr', 'dc']),
    lead: 'Tâm cách đều ba đỉnh và trực tâm của tam giác.',
    steps: ['Kéo các đỉnh: ba đường trung trực có luôn gặp nhau tại một điểm không?', 'Đổi tam giác nhọn, vuông, tù: điểm O, H nằm ở đâu?', 'Tìm vị trí đặt giếng cách đều ba ngôi nhà.'],
    ask: ['Trực tâm của tam giác vuông ở đâu?', 'Vì sao giao điểm ba trung trực cách đều ba đỉnh?'],
    quiz: [cau[3], () => mcq('Trực tâm của tam giác vuông trùng với điểm nào?', ['Đỉnh góc vuông', 'Trung điểm cạnh huyền', 'Trọng tâm', 'Một đỉnh góc nhọn'], 'Hai cạnh góc vuông chính là hai đường cao.', 'Đường cao từ một đỉnh góc nhọn là cạnh nào?', { loai: 'dc' })] });
  Object.assign(dq, { name: 'Ba đường trung tuyến, ba đường phân giác', params: chiGiu(dq, 'loai', ['tt', 'pg']), quiz: cau.slice(0, 3),
    lead: 'Trọng tâm và điểm cách đều ba cạnh: đặt thử tấm bìa lên mũi kim.',
    steps: ['Kéo các đỉnh: ba đường trung tuyến có luôn gặp nhau không?', 'Đo AG và AM, tìm tỉ số không đổi.', 'Đặt tấm bìa lên mũi kim: điểm nào giữ thăng bằng?'],
    ask: ['Tính chất trọng tâm của tam giác', 'Vì sao giao điểm ba phân giác cách đều ba cạnh?'] });

  SIMS.push(
  /* ================= Bài 10 ================= */
  {
    id: 'tien-de-euclid', group: G3, name: 'Tiên đề Euclid: chỉ một đường song song', ...ngang, play: null,
    lead: 'Qua M ngoài đường thẳng a, chỉ cần nghiêng đi một chút là đường thẳng b sẽ cắt a.',
    keo: 'Kéo chấm đỏ ở đầu đường b để xoay; kéo điểm M lên xuống; bấm “Về //” bên phải.',
    params: [P('h', 'Khoảng cách từ M đến a', 1, 5, 3, 0.5, 'cm'), P('goc', 'Độ nghiêng của b so với a', -30, 30, 14, 1, '°'), CHK('cat', 'Vẽ cát tuyến c', true)],
    draw(D, s, set) {
      const g = Bang(D), h = s.h, a = Math.round(s.goc), t = a * RAD, M = [0, h], p = r => [r * Math.cos(t), h + r * Math.sin(t)];
      g.line(-9.5, 0, 9.5, 0, 'ink', 0.08); g.text(10.1, 0, 'a', 'pt');
      g.line(...p(-9), ...p(9), 'red', 0.08); g.text(p(9)[0] + 0.6, p(9)[1], 'b', 'pt'); g.dot(...M, 'red', 0.2); g.text(0.3, h + 0.8, 'M', 'pt');
      const xc = a ? -h / Math.tan(t) : null;
      if (xc !== null && Math.abs(xc) <= 13) { g.dot(xc, 0, 'yellow', 0.3); g.text(xc, -0.8, 'giao điểm'); if (Math.abs(xc) > 9) { const e = [xc, 0], q = p(xc < 0 ? -9 : 9); g.dash(...q, ...e, 'red'); g.dash(xc < 0 ? -9.5 : 9.5, 0, ...e); } }
      const N = [-3, 0], phi = Math.atan2(h, 3) / RAD, gN = Math.round(phi), gM = gN - a;
      if (s.cat) {
        g.line(N[0] - 2 * Math.cos(phi * RAD), N[1] - 2 * Math.sin(phi * RAD), M[0] + 2.4 * Math.cos(phi * RAD), M[1] + 2.4 * Math.sin(phi * RAD), 'teal', 0.06);
        g.text(M[0] + 2.9 * Math.cos(phi * RAD), M[1] + 2.9 * Math.sin(phi * RAD), 'c', 'pt'); g.dot(...N, 'ink'); g.text(-2.5, -0.7, 'N', 'pt');
        D.wedge(g.at(...N, 0), huong(0), huong(phi), 0.9, 'teal', 0.4); D.deg(g.at(...N, 0), huong(0), huong(phi), 0.9, `${gN}°`);
        D.wedge(g.at(...M, 0), huong(a), huong(phi), 0.9, 'red', 0.4); D.deg(g.at(...M, 0), huong(a), huong(phi), 0.9, `${gM}°`);
      }
      g.grow(-13.6, -2.6, 13.6, Math.max(7.8, h + 5));
      D.handle(g.at(...p(6), 0.05), 'wall', (x, y) => set({ goc: Math.max(-30, Math.min(30, Math.round(Math.atan2(y - s.h, Math.max(1, x)) / RAD))) }));
      D.handle(g.at(...M, 0.05), 'wall', (x, y) => set({ h: within(y, 1, 5, 0.5) }));
      D.dock('right', { items: [{ icon: 'turn', label: 'Về //', tap: () => glide(s, set, 'goc', 0, 1, 700) }] });
      return { rows: [['Góc tại N', `${gN}°`, 'teal'], ['Góc đồng vị tại M', `${gM}°`, 'red'], ['Đường thẳng b', a ? `Cắt a${Math.abs(xc) > 13 ? ' ở rất xa' : ''}.` : 'Song song với a.'], ['Qua M', 'Chỉ có một đường thẳng song song với a.']],
        note: a ? 'Hai góc đồng vị khác nhau nên b cắt a, dù giao điểm có thể ở rất xa.' : 'b // a và hai góc đồng vị bằng nhau. Xoay b thêm 1° là mất tính song song.' };
    },
    steps: ['Nghiêng b chỉ 1°: hai đường có cắt nhau không? Ở phía nào?', 'Đưa b về song song rồi so sánh các góc đồng vị.', 'Phát biểu tiên đề Euclid và tính chất hai đường thẳng song song.'],
    ask: ['Tiên đề Euclid nói gì?', 'a // b thì các góc so le trong thế nào?'],
    quiz: [
      () => mcq('Qua điểm M nằm ngoài đường thẳng a vẽ được mấy đường thẳng song song với a?', ['Đúng một', 'Hai', 'Vô số', 'Không có đường nào'], 'Đó là nội dung tiên đề Euclid.', 'Thử xoay đường thẳng b.', { goc: 0 }),
      () => { const x = ri(35, 80); return { q: `Đường thẳng c cắt hai đường thẳng song song a, b. Một góc so le trong bằng ${x}°. Góc so le trong còn lại bằng bao nhiêu độ?`, ans: x, unit: '°', hint: 'Hai góc so le trong của hai đường song song.', sol: `Bằng ${x}°.` }; }]
  },
  /* ================= Bài 11 ================= */
  {
    id: 'dinh-li', group: G3, name: 'Giả thiết, kết luận và chứng minh', ...ngang, play: 'buoc',
    lead: 'Mỗi bước chứng minh làm sáng một phần hình: từ giả thiết đi đến kết luận.',
    keo: 'Chọn định lí, chạy từng bước chứng minh; kéo chấm đỏ để đổi hình.',
    params: [SEL('dl', 'Định lí', { dd: 'Hai góc đối đỉnh', pg: 'Phân giác hai góc kề bù', vg: 'Cùng vuông góc' }, 'dd'), P('g', 'Số đo góc xOy', 25, 155, 55, 1, '°', { if: s => s.dl !== 'vg' }), PC('buoc', 'Chứng minh từng bước', 100)],
    draw(D, s, set) {
      const g = Bang(D), G = Math.round(s.g), k = Math.floor(s.buoc / 100 * 3 + 1e-6), O = [-6, 0], R = 4.6, end = (d, r = R) => [O[0] + r * Math.cos(d * RAD), O[1] + r * Math.sin(d * RAD)], o = g.at(...O, 0);
      const goc = (d0, d1, mau, ten, r = 1.2) => { D.wedge(o, huong(d0), huong(d1), r, mau, 0.45); if (ten) g.text(...end((d0 + d1) / 2, r + 0.75), ten); };
      const ray = (d, ten, mau = 'ink') => { g.line(...O, ...end(d), mau, 0.07); g.text(...end(d, R + 0.6), ten, 'pt'); };
      const info = {
        dd: ['Hai góc đối đỉnh thì bằng nhau', '$\\widehat{O_1}$ và $\\widehat{O_3}$ đối đỉnh', '$\\widehat{O_1} = \\widehat{O_3}$', ['$\\widehat{O_1} + \\widehat{O_2} = 180^\\circ$ (kề bù)', '$\\widehat{O_3} + \\widehat{O_2} = 180^\\circ$ (kề bù)', 'Suy ra $\\widehat{O_1} = \\widehat{O_3}$']],
        pg: ['Phân giác của hai góc kề bù vuông góc với nhau', "xOy và yOx' kề bù; Om, On là phân giác", '$Om \\perp On$', [`$\\widehat{mOy} = \\frac{1}{2}\\widehat{xOy}$`, `$\\widehat{yOn} = \\frac{1}{2}\\widehat{yOx'}$`, `$\\widehat{mOn} = \\frac{1}{2} \\cdot 180^\\circ = 90^\\circ$`]],
        vg: ['Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song', '$a \\perp c$ và $b \\perp c$', '$a // b$', ['$\\widehat{A_1} = 90^\\circ$ vì $a \\perp c$', '$\\widehat{B_1} = 90^\\circ$ vì $b \\perp c$', 'Hai góc đồng vị bằng nhau nên $a // b$']] }[s.dl];
      if (s.dl === 'dd') {
        ray(0, 'x'); ray(180, "x'"); ray(G, 'y'); ray(G + 180, "y'");
        const sang = [[], [1, 2], [3, 2], [1, 3]][k], at = { 1: [0, G], 2: [G, 180], 3: [180, 180 + G] };
        [1, 2, 3].forEach(i => goc(...at[i], sang.includes(i) ? (i === 2 ? 'yellow' : 'red') : 'teal', `$O_${i}$`, i === 2 ? 0.95 : 1.25));
      } else if (s.dl === 'pg') {
        ray(0, 'x'); ray(180, "x'"); ray(G, 'y'); ray(G / 2, 'm', 'red'); ray(90 + G / 2, 'n', 'teal');
        if (k === 1 || k === 3) goc(G / 2, G, 'red', `${f1(G / 2)}°`, 1.5);
        if (k >= 2) goc(G, 90 + G / 2, 'teal', `${f1((180 - G) / 2)}°`, 1.5);
        if (k === 3) D.right(o, huong(G / 2), huong(90 + G / 2), 0.8);
      } else {
        const ya = 2.2, yb = -2.2;
        g.line(-6, -4.6, -6, 4.6, 'ink', 0.07); g.text(-6, 5.2, 'c', 'pt');
        [[ya, 'a', 'A'], [yb, 'b', 'B']].forEach(([y, ten, diem], i) => {
          g.line(-10, y, -1.2, y, i ? 'teal' : 'red', 0.08); g.text(-0.6, y, ten, 'pt'); g.text(-6.6, y - 0.7, diem, 'pt'); D.right(g.at(-6, y, 0), X(), Y(), 0.55);
          if (k > i) { D.wedge(g.at(-6, y, 0), huong(0), huong(90), 1.1, 'yellow', 0.5); g.text(-4.6, y + 1.1, `$${diem}_1$`); }
        });
      }
      g.rect(0.6, 2.6, 10.8, 2.6, 'yellow', 0.18); g.text(6, 4.5, `GT: ${info[1]}`); g.text(6, 3.3, `KL: ${info[2]}`);
      info[3].forEach((t, i) => { if (i < k) { g.rect(0.6, 0.9 - i * 1.7 - 0.6, 10.8, 1.2, i === k - 1 ? 'teal' : 'paper', 0.3); g.text(6, 0.9 - i * 1.7, t); } });
      g.grow(-11.4, -5.6, 11.8, 6);
      if (s.dl !== 'vg') D.handle(g.at(...end(G, R * 0.75), 0.05), 'wall', (x, y) => set({ g: Math.max(25, Math.min(155, Math.round(Math.atan2(Math.max(0.1, y - O[1]), x - O[0]) / RAD))) }));
      return { rows: [['Định lí', info[0]], ['Giả thiết', info[1], 'yellow'], ['Kết luận', info[2], 'red'], ['Bước đang xét', k ? info[3][k - 1] : 'Đọc giả thiết, kết luận trước.', 'teal']], note: k === 3 ? 'Chứng minh xong: mỗi khẳng định đều có lí do, và đi đến đúng kết luận.' : 'Định lí thường viết dạng “Nếu … thì …”: phần “nếu” là giả thiết, phần “thì” là kết luận.' };
    },
    steps: ['Trước khi chạy, ghi GT, KL vào vở.', 'Ở mỗi bước, hỏi: vì sao khẳng định này đúng?', 'Kéo đổi góc: lập luận có còn đúng không? Vì sao đó là chứng minh chứ không phải đo?'],
    ask: ['Định lí gồm những phần nào?', 'Vì sao đo đạc chưa phải là chứng minh?'],
    quiz: [
      () => mcq('Trong định lí “Hai góc đối đỉnh thì bằng nhau”, giả thiết là:', ['Hai góc đối đỉnh', 'Hai góc bằng nhau', 'Hai góc kề bù', 'Hai góc so le trong'], 'Phần đã cho là giả thiết.', 'Viết lại dạng “Nếu … thì …”.', { dl: 'dd' }),
      () => mcq('Kết luận của định lí “Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song” là:', ['Hai đường thẳng đó song song', 'Hai đường thẳng đó vuông góc', 'Có đường thẳng thứ ba', 'Hai đường thẳng cắt nhau'], 'Phần sau chữ “thì”.', 'Tìm chữ “thì”.', { dl: 'vg' })]
  },
  /* ================= Bài 15 ================= */
  {
    id: 'tam-giac-vuong', group: GT, name: 'Bốn trường hợp bằng nhau của tam giác vuông', ...ngang, play: 'chong',
    lead: 'Chỉ cần hai yếu tố (ngoài góc vuông) đã đủ kết luận hai tam giác vuông bằng nhau.',
    keo: 'Kéo đỉnh B, C để đổi tam giác; chạy mô phỏng để lật và chồng △DEF lên △ABC.',
    params: [SEL('th', 'Trường hợp', { hcgv: 'Hai cạnh góc vuông', gn: 'Cạnh góc vuông – góc nhọn', hgn: 'Cạnh huyền – góc nhọn', hcg: 'Cạnh huyền – cạnh góc vuông' }, 'hcgv'), P('b', 'Cạnh AB', 2, 6, 4, 0.5, 'cm'), P('c', 'Cạnh AC', 2, 6, 3, 0.5, 'cm'), PC('chong', 'Đặt chồng hai tam giác', 0)],
    draw(D, s, set) {
      const g = Bang(D), { b, c, th } = s, u = 1.35, t = s.chong / 100, y0 = -3.6, huyen = Math.hypot(b, c), B0 = Math.round(Math.atan2(c, b) / RAD);
      const ABC = [[-9, y0], [-9 + b * u, y0], [-9, y0 + c * u]], giua = ABC[0][0] + b * u / 2;
      const DEF = ABC.map(([x, y]) => { const dx = x - giua, cx = (9 - b * u / 2) * (1 - t) + giua * t; return [cx - Math.cos(Math.PI * t) * dx, y, Math.sin(Math.PI * t) * Math.abs(dx) + 0.04]; });
      const ve = (pts, mau, ten, lech) => {
        const q = pts.map(([x, y, z = 0]) => g.at(x, y, z));
        D.paper(q, mau, 0.55); q.forEach((p, i) => D.line(p, q[(i + 1) % 3], 'ink', 0.07));
        D.right(q[0], q[1].clone().sub(q[0]), q[2].clone().sub(q[0]), 0.55);
        const M = centre(q);
        if (th === 'hcgv' || th === 'gn') D.tick(q[0], q[1], 1, M, 'red');
        if (th === 'hcgv') D.tick(q[0], q[2], 2, M, 'red');
        if (th === 'hgn' || th === 'hcg') D.tick(q[1], q[2], 1, M, 'red');
        if (th === 'hcg') D.tick(q[0], q[2], 2, M, 'red');
        if (th === 'gn' || th === 'hgn') D.wedge(q[1], q[0].clone().sub(q[1]), q[2].clone().sub(q[1]), 0.9, 'yellow', 0.6);
        if (ten) q.forEach((p, i) => D.label(outward(p, M, 0.65).add(V(lech, 0, 0)), ten[i], 'pt'));
      };
      ve(ABC, 'teal', 'ABC', 0); ve(DEF, 'paper', t < 0.02 || t > 0.98 ? (t > 0.98 ? null : 'DEF') : null, 0);
      if (t > 0.98) g.text(-9 + b * u / 2, y0 - 1.6, 'D ≡ A, E ≡ B, F ≡ C');
      else g.text(-9 + b * u / 2, y0 - 1.3, `AB = ${cm(b)}`);
      g.grow(-10.6, -5.6, 10.6, 5.6);
      D.handle(g.at(...ABC[1], 0.08), 'wall', x => set({ b: within((x + 9) / u, 2, 6, 0.5) }));
      D.handle(g.at(...ABC[2], 0.08), 'wall', (x, y) => set({ c: within((y - y0) / u, 2, 6, 0.5) }));
      const biet = { hcgv: 'AB = DE, AC = DF', gn: 'AB = DE, góc B = góc E', hgn: 'BC = EF, góc B = góc E', hcg: 'BC = EF, AC = DF' }[th];
      const ten = { hcgv: 'hai cạnh góc vuông', gn: 'cạnh góc vuông – góc nhọn kề', hgn: 'cạnh huyền – góc nhọn', hcg: 'cạnh huyền – cạnh góc vuông' }[th];
      return { rows: [['Đã biết', `góc A = góc D = 90°; ${biet}`, 'red'], ['Cạnh AB, AC', `${cm(b)}, ${cm(c)}`], ['Cạnh huyền BC', cm(huyen)], ['Góc B, góc C', `${B0}°, ${90 - B0}°`, 'yellow'], ['Kết luận', `△ABC = △DEF (${ten})`, 'teal']],
        note: t > 0.98 ? 'Hai tam giác trùng khít: mọi cạnh, mọi góc tương ứng đều bằng nhau.' : 'Kí hiệu đỏ là các yếu tố đã biết bằng nhau. Lật △DEF đặt lên △ABC để kiểm tra.' };
    },
    steps: ['Với từng trường hợp, chỉ ra hai yếu tố bằng nhau trên hình.', 'Chồng hai tam giác để kiểm chứng.', 'Đối chiếu mỗi trường hợp với c.c.c, c.g.c, g.c.g đã học.'],
    ask: ['Vì sao cạnh huyền – góc nhọn đúng?', 'Cho em bài chứng minh dùng cạnh huyền – cạnh góc vuông'],
    quiz: [
      () => mcq('△ABC vuông tại A, △DEF vuông tại D, BC = EF, AC = DF. Hai tam giác bằng nhau theo trường hợp nào?', ['Cạnh huyền – cạnh góc vuông', 'Hai cạnh góc vuông', 'Cạnh huyền – góc nhọn', 'Chưa đủ điều kiện'], 'BC, EF là cạnh huyền.', 'Cạnh đối diện góc vuông là cạnh gì?', { th: 'hcg' }),
      () => { const x = ri(25, 65); return { q: `△ABC = △DEF, vuông tại A và D, góc B = ${x}°. Góc F bằng bao nhiêu độ?`, ans: 90 - x, unit: '°', hint: 'Góc F tương ứng góc C, phụ với góc B.', sol: `Góc F = góc C = 90° − ${x}° = ${90 - x}°.` }; }]
  },
  /* ================= Bài 31 ================= */
  {
    id: 'goc-canh', group: GQ, name: 'Góc và cạnh đối diện', cam: [0, 1.569], flat: 'top', play: null,
    lead: 'Cạnh nào đối diện với góc lớn hơn thì dài hơn: xem cùng màu để đối chiếu.',
    keo: 'Kéo ba đỉnh và quan sát thứ tự màu của các cạnh, góc.',
    params: [...triParams, CHK('mau', 'Tô màu cạnh và góc đối diện', true)],
    draw(D, s, set) {
      const P3 = triPts(s, 0.03), C0 = centre(P3), ten = ['A', 'B', 'C'];
      const canh = [0, 1, 2].map(i => P3[(i + 1) % 3].distanceTo(P3[(i + 2) % 3])), goc = [0, 1, 2].map(i => angAt(P3[i], P3[(i + 1) % 3], P3[(i + 2) % 3]));
      const thu = [0, 1, 2].sort((i, j) => canh[j] - canh[i]), mau = []; thu.forEach((i, r) => mau[i] = ['red', 'yellow', 'teal'][r]);
      D.paper(P3);
      const deg = goc.map(Math.round);
      [0, 1, 2].forEach(i => {
        const p = P3[i], q = P3[(i + 1) % 3], r = P3[(i + 2) % 3];
        D.line(q, r, s.mau ? mau[i] : 'ink', s.mau ? 0.12 : 0.06);
        D.wedge(p, q.clone().sub(p), r.clone().sub(p), 0.85, s.mau ? mau[i] : 'teal', 0.55);
        D.deg(p, q.clone().sub(p), r.clone().sub(p), 0.85, `${deg[i]}°`);
        D.label(outward(p, C0, 0.65), ten[i], 'pt'); D.label(outward(mid(q, r), p, 0.55), cm(canh[i]), 'dim');
      });
      triHandles(D, s, set);
      const tenCanh = ['BC', 'CA', 'AB'], dau = (x, y) => Math.abs(x - y) < 0.05 ? '=' : '>';
      return { rows: [['Cạnh (dài → ngắn)', `${tenCanh[thu[0]]} ${dau(canh[thu[0]], canh[thu[1]])} ${tenCanh[thu[1]]} ${dau(canh[thu[1]], canh[thu[2]])} ${tenCanh[thu[2]]}`, 'red'], ['Góc đối diện (lớn → nhỏ)', `góc ${ten[thu[0]]} ${dau(canh[thu[0]], canh[thu[1]])} góc ${ten[thu[1]]} ${dau(canh[thu[1]], canh[thu[2]])} góc ${ten[thu[2]]}`], ['Cạnh lớn nhất', `${tenCanh[thu[0]]} = ${cm(canh[thu[0]])}, đối diện góc ${deg[thu[0]]}°`]],
        note: Math.max(...goc) > 90.5 ? 'Tam giác tù: cạnh đối diện góc tù là cạnh dài nhất.' : Math.abs(Math.max(...goc) - 90) < 0.5 ? 'Tam giác vuông: cạnh huyền là cạnh dài nhất.' : 'Thứ tự các cạnh luôn giống thứ tự các góc đối diện.' };
    },
    steps: ['Dự đoán cạnh dài nhất khi biết ba góc, rồi kiểm tra.', 'Tạo tam giác tù: cạnh nào dài nhất?', 'Tạo tam giác cân: hai góc nào bằng nhau?'],
    ask: ['Định lí về góc và cạnh đối diện', 'Tam giác ABC có góc A = 100°, cạnh nào dài nhất?'],
    quiz: [
      () => { const A = ri(9, 13) * 10, B = ri(2, 3) * 10; return mcq(`Tam giác ABC có góc A = ${A}°, góc B = ${B}°. Cạnh lớn nhất là:`, ['BC', 'CA', 'AB', 'Không xác định được'], 'Góc A là góc tù nên là góc lớn nhất; cạnh đối diện là BC.', 'Tìm góc lớn nhất trước.', { dang: 'tu' }); },
      () => mcq('Tam giác MNP có MN < NP < PM. Góc lớn nhất là:', ['Góc N', 'Góc M', 'Góc P', 'Chưa xác định được'], 'Cạnh PM dài nhất, góc đối diện là góc N.', 'Góc đối diện cạnh dài nhất.')]
  });
  function f1(x) { return String(+x.toFixed(1)).replace('.', ','); }
}

/* Mục lục Lab: chương → bài → mô phỏng của riêng bài đó (không mô phỏng nào dùng cho hai bài). */
const MUC_LUC = [
  [1, [[1, 'Tập hợp các số hữu tỉ', ['truc-huu-ti']], [2, 'Cộng, trừ, nhân, chia số hữu tỉ', ['phep-tinh-huu-ti']], [3, 'Luỹ thừa với số mũ tự nhiên của một số hữu tỉ', ['luy-thua']], [4, 'Thứ tự thực hiện các phép tính. Quy tắc chuyển vế', ['chuyen-ve']]]],
  [2, [[5, 'Làm quen với số thập phân vô hạn tuần hoàn', ['so-thap-phan']], [6, 'Số vô tỉ. Căn bậc hai số học', ['can-bac-hai']], [7, 'Tập hợp các số thực', ['so-thuc']]]],
  [3, [[8, 'Góc ở vị trí đặc biệt. Tia phân giác của một góc', ['goc-doi-dinh', 'tia-phan-giac']], [9, 'Hai đường thẳng song song và dấu hiệu nhận biết', ['song-song']], [10, 'Tiên đề Euclid. Tính chất của hai đường thẳng song song', ['tien-de-euclid']], [11, 'Định lí và chứng minh định lí', ['dinh-li']]]],
  [4, [[12, 'Tổng các góc trong một tam giác', ['tong-ba-goc']], [13, 'Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác', ['tam-giac-bang-nhau']], [14, 'Trường hợp bằng nhau thứ hai và thứ ba của tam giác', ['bang-nhau-2-3']], [15, 'Các trường hợp bằng nhau của tam giác vuông', ['tam-giac-vuong']], [16, 'Tam giác cân. Đường trung trực của đoạn thẳng', ['tam-giac-can', 'trung-truc']]]],
  [5, [[17, 'Thu thập và phân loại dữ liệu', ['du-lieu']], [18, 'Biểu đồ hình quạt tròn', ['bieu-do-quat']], [19, 'Biểu đồ đoạn thẳng', ['bieu-do-doan']]]],
  [6, [[20, 'Tỉ lệ thức', ['ti-le-thuc']], [21, 'Tính chất của dãy tỉ số bằng nhau', ['day-ti-so']], [22, 'Đại lượng tỉ lệ thuận', ['ti-le-thuan']], [23, 'Đại lượng tỉ lệ nghịch', ['ti-le-nghich']]]],
  [7, [[24, 'Biểu thức đại số', ['bieu-thuc']], [25, 'Đa thức một biến', ['da-thuc']], [26, 'Phép cộng và phép trừ đa thức một biến', ['gach-dai-so']], [27, 'Phép nhân đa thức một biến', ['nhan-da-thuc']], [28, 'Phép chia đa thức một biến', ['chia-da-thuc']]]],
  [8, [[29, 'Làm quen với biến cố', ['xuc-xac']], [30, 'Làm quen với xác suất của biến cố', ['vong-quay']]]],
  [9, [[31, 'Quan hệ giữa góc và cạnh đối diện trong một tam giác', ['goc-canh']], [32, 'Quan hệ giữa đường vuông góc và đường xiên', ['duong-xien']], [33, 'Quan hệ giữa ba cạnh của một tam giác', ['bat-dang-thuc']], [34, 'Sự đồng quy của ba trung tuyến, ba đường phân giác trong một tam giác', ['dong-quy']], [35, 'Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác', ['dong-quy-cao']]]],
  [10, [[36, 'Hình hộp chữ nhật', ['hinh-hop']], [36, 'Hình lập phương', ['hinh-lap-phuong']], [37, 'Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác', ['lang-tru-tam-giac', 'lang-tru-tu-giac']]]]
];
/* Khi bài học đã nạp: gắn cho mỗi bài đúng mô phỏng của nó, giữ tham số đặt sẵn nếu bài đã khai báo. */
addEventListener('DOMContentLoaded', () => {
  if (typeof BOOK === 'undefined') return;
  const doi = { 'tam-giac-bang-nhau': 'bang-nhau-2-3', 'dong-quy': 'dong-quy-cao' };
  /* Một bài có thể chiếm nhiều dòng trong mục lục (Bài 36 tách hai mô phỏng): gộp mã theo số bài. */
  const theoBai = new Map();
  for (const [, ds] of MUC_LUC) for (const [no, , ids] of ds) theoBai.set(no, [...(theoBai.get(no) || []), ...ids]);
  for (const [no, ids] of theoBai) {
    const s = BOOK.flatMap(c => c.sections).find(x => x.goals && Art.lessonNo(x.id) === no); if (!s) continue;
    const co = (s.sims || []).map(([id, v, n]) => [ids.includes(id) ? id : doi[id], v, n]).filter(([id]) => ids.includes(id));
    for (const id of ids) if (!co.some(x => x[0] === id)) co.push([id, {}, SIMS.find(m => m.id === id).name]);
    s.sims = co;
  }
});
