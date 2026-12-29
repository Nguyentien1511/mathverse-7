/* Tệp sinh tự động bởi i18n/build.mjs từ js/sims5.js – đừng sửa trực tiếp. */
/* Mô phỏng riêng cho các bài Hình học trước đây dùng chung mô hình (bài 10, 11, 14, 15, 31, 35) và mục lục Lab theo từng bài. */
{
  const G3 = 'Angles and parallel lines', GT = 'Triangles', GQ = 'Relations in triangles', ngang = { cam: [0, 0], flat: 'front' };
  const huong = d => V(Math.cos(d * RAD), Math.sin(d * RAD), 0);
  const tim = id => SIMS.find(m => m.id === id);

  /* ---- Bài 13 và bài 14: mỗi bài một mô hình, chỉ có các trường hợp của bài đó ---- */
  const bang = tim('tam-giac-bang-nhau'), chiGiu = (m, k, ds) => m.params.map(p => p.k === k ? { ...p, opts: Object.fromEntries(ds.map(d => [d, p.opts[d]])), v: ds[0] } : p);
  SIMS.push({ ...bang, id: 'bang-nhau-2-3', name: 'The SAS and ASA cases', params: chiGiu(bang, 'th', ['cgc', 'gcg', 'ccg']),
    steps: ['Given two sides and the included angle: how many different triangles can everyone draw?', 'Switch to “Angle – side – angle” and check by overlaying.', 'Choose “Side – side – angle”: why must the angle be between the two sides?'],
    ask: ['Give me a proof exercise that uses the SAS case', 'How does angle – side – angle differ from side – angle – side?'] });
  Object.assign(bang, { name: 'The side – side – side case', params: chiGiu(bang, 'th', ['ccc']),
    steps: ['Each group gets three lengths, draws a triangle on paper and then compares the results.', 'Flip, rotate and overlay the two triangles to check that they coincide.', 'Change the lengths so that no triangle can be built and explain why.'],
    ask: ['Why do three sides determine exactly one triangle?', 'Give me a proof exercise that uses the SSS case'],
    quiz: [
      () => mcq('△ABC and △MNP have AB = MN, BC = NP, CA = PM. By which case are they congruent?', ['Side – side – side', 'Side – angle – side', 'Angle – side – angle', 'Not enough conditions'], 'The three sides are equal in pairs.', 'Count how many sides are known to be equal.', { th: 'ccc' }),
      () => { const a = ri(4, 9), b = ri(4, 9), c = ri(4, 7); return { q: `△ABC = △DEF, with AB = ${a} cm, BC = ${b} cm, DF = ${c} cm. Find the perimeter of △ABC (cm).`, ans: a + b + c, unit: 'cm', hint: 'DF corresponds to side AC.', sol: `AC = DF = ${c} so the perimeter = ${a} + ${b} + ${c} = ${a + b + c} cm.` }; }] });

  /* ---- Bài 34 và bài 35 ---- */
  const dq = tim('dong-quy'), cau = dq.quiz;
  SIMS.push({ ...dq, id: 'dong-quy-cao', group: GQ, name: 'Three perpendicular bisectors, three altitudes', params: chiGiu(dq, 'loai', ['tr', 'dc']),
    lead: 'The centre equidistant from the three vertices and the orthocentre of a triangle.',
    steps: ['Drag the vertices: do the three perpendicular bisectors always meet at one point?', 'Switch between acute, right and obtuse triangles: where are points O and H?', 'Find where to put a well equidistant from three houses.'],
    ask: ['Where is the orthocentre of a right triangle?', 'Why is the meeting point of the three perpendicular bisectors equidistant from the three vertices?'],
    quiz: [cau[3], () => mcq('Which point does the orthocentre of a right triangle coincide with?', ['The vertex of the right angle', 'The midpoint of the hypotenuse', 'Centroid', 'An acute-angle vertex'], 'The two legs are two of the altitudes.', 'Which side is the altitude from an acute-angle vertex?', { loai: 'dc' })] });
  Object.assign(dq, { name: 'Three medians, three angle bisectors', params: chiGiu(dq, 'loai', ['tt', 'pg']), quiz: cau.slice(0, 3),
    lead: 'The centroid and the point equidistant from the three sides: try balancing the cardboard on a needle.',
    steps: ['Drag the vertices: do the three medians always meet?', 'Measure AG and AM and find the constant ratio.', 'Put the cardboard on a needle point: which point keeps it balanced?'],
    ask: ['The property of the centroid of a triangle', 'Why is the meeting point of the three angle bisectors equidistant from the three sides?'] });

  SIMS.push(
  /* ================= Bài 10 ================= */
  {
    id: 'tien-de-euclid', group: G3, name: 'Euclid\'s postulate: only one parallel line', ...ngang, play: null,
    lead: 'Through M off line a, the slightest tilt makes line b cut a.',
    keo: 'Drag the red point at the end of line b to rotate it; drag point M up and down; press “Make //” on the right.',
    params: [P('h', 'Distance from M to a', 1, 5, 3, 0.5, 'cm'), P('goc', 'Tilt of b relative to a', -30, 30, 14, 1, '°'), CHK('cat', 'Draw transversal c', true)],
    draw(D, s, set) {
      const g = Bang(D), h = s.h, a = Math.round(s.goc), t = a * RAD, M = [0, h], p = r => [r * Math.cos(t), h + r * Math.sin(t)];
      g.line(-9.5, 0, 9.5, 0, 'ink', 0.08); g.text(10.1, 0, 'a', 'pt');
      g.line(...p(-9), ...p(9), 'red', 0.08); g.text(p(9)[0] + 0.6, p(9)[1], 'b', 'pt'); g.dot(...M, 'red', 0.2); g.text(0.3, h + 0.8, 'M', 'pt');
      const xc = a ? -h / Math.tan(t) : null;
      if (xc !== null && Math.abs(xc) <= 13) { g.dot(xc, 0, 'yellow', 0.3); g.text(xc, -0.8, 'intersection'); if (Math.abs(xc) > 9) { const e = [xc, 0], q = p(xc < 0 ? -9 : 9); g.dash(...q, ...e, 'red'); g.dash(xc < 0 ? -9.5 : 9.5, 0, ...e); } }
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
      D.dock('right', { items: [{ icon: 'turn', label: 'Make //', tap: () => glide(s, set, 'goc', 0, 1, 700) }] });
      return { rows: [['Angle at N', `${gN}°`, 'teal'], ['Corresponding angle at M', `${gM}°`, 'red'], ['Line b', a ? `Cuts a${Math.abs(xc) > 13 ? ' very far away' : ''}.` : 'Parallel to a.'], ['Through M', 'There is only one line parallel to a.']],
        note: a ? 'The two corresponding angles differ, so b cuts a, though the intersection may be very far away.' : 'b // a and the two corresponding angles are equal. Rotate b by 1° more and they are no longer parallel.' };
    },
    steps: ['Tilt b by just 1°: do the two lines meet? On which side?', 'Bring b back to parallel and compare the corresponding angles.', 'State Euclid\'s postulate and the properties of parallel lines.'],
    ask: ['What does Euclid\'s postulate say?', 'If a // b, what about the alternate interior angles?'],
    quiz: [
      () => mcq('Through point M off line a, how many lines parallel to a can be drawn?', ['Exactly one', 'Two', 'Infinitely many', 'None'], 'That is Euclid\'s postulate.', 'Try rotating line b.', { goc: 0 }),
      () => { const x = ri(35, 80); return { q: `Line c cuts two parallel lines a, b. One alternate interior angle equals ${x}°. How many degrees is the other alternate interior angle?`, ans: x, unit: '°', hint: 'Two alternate interior angles of parallel lines.', sol: `They equal ${x}°.` }; }]
  },
  /* ================= Bài 11 ================= */
  {
    id: 'dinh-li', group: G3, name: 'Hypothesis, conclusion and proof', ...ngang, play: 'buoc',
    lead: 'Each proof step lights up part of the figure: from the hypothesis to the conclusion.',
    keo: 'Choose a theorem and run the proof step by step; drag the red point to change the figure.',
    params: [SEL('dl', 'Theorem', { dd: 'Two vertical angles', pg: 'Bisectors of two adjacent supplementary angles', vg: 'Perpendicular to the same line' }, 'dd'), P('g', 'Measure of angle xOy', 25, 155, 55, 1, '°', { if: s => s.dl !== 'vg' }), PC('buoc', 'Proof step by step', 100)],
    draw(D, s, set) {
      const g = Bang(D), G = Math.round(s.g), k = Math.floor(s.buoc / 100 * 3 + 1e-6), O = [-6, 0], R = 4.6, end = (d, r = R) => [O[0] + r * Math.cos(d * RAD), O[1] + r * Math.sin(d * RAD)], o = g.at(...O, 0);
      const goc = (d0, d1, mau, ten, r = 1.2) => { D.wedge(o, huong(d0), huong(d1), r, mau, 0.45); if (ten) g.text(...end((d0 + d1) / 2, r + 0.75), ten); };
      const ray = (d, ten, mau = 'ink') => { g.line(...O, ...end(d), mau, 0.07); g.text(...end(d, R + 0.6), ten, 'pt'); };
      const info = {
        dd: ['Vertical angles are equal', '$\\widehat{O_1}$ and $\\widehat{O_3}$ are vertically opposite', '$\\widehat{O_1} = \\widehat{O_3}$', ['$\\widehat{O_1} + \\widehat{O_2} = 180^\\circ$ (supplementary)', '$\\widehat{O_3} + \\widehat{O_2} = 180^\\circ$ (supplementary)', 'Suy ra $\\widehat{O_1} = \\widehat{O_3}$']],
        pg: ['The bisectors of two adjacent supplementary angles are perpendicular', "xOy and yOx' are adjacent and supplementary; Om, On are bisectors", '$Om \\perp On$', [`$\\widehat{mOy} = \\frac{1}{2}\\widehat{xOy}$`, `$\\widehat{yOn} = \\frac{1}{2}\\widehat{yOx'}$`, `$\\widehat{mOn} = \\frac{1}{2} \\cdot 180^\\circ = 90^\\circ$`]],
        vg: ['Two lines perpendicular to a third line are parallel', '$a \\perp c$ and $b \\perp c$', '$a // b$', ['$\\widehat{A_1} = 90^\\circ$ because $a \\perp c$', '$\\widehat{B_1} = 90^\\circ$ because $b \\perp c$', 'The two corresponding angles are equal, so $a // b$']] }[s.dl];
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
      return { rows: [['Theorem', info[0]], ['Hypothesis', info[1], 'yellow'], ['Conclusion', info[2], 'red'], ['Current step', k ? info[3][k - 1] : 'Read the hypothesis and conclusion first.', 'teal']], note: k === 3 ? 'The proof is complete: every statement has a reason and it reaches the right conclusion.' : 'A theorem is often written “If … then …”: the “if” part is the hypothesis and the “then” part is the conclusion.' };
    },
    steps: ['Before running it, write the hypothesis and conclusion in your notebook.', 'At each step ask: why is this statement true?', 'Drag to change the angle: does the argument still hold? Why is it a proof and not a measurement?'],
    ask: ['What parts does a theorem have?', 'Why is measuring not yet a proof?'],
    quiz: [
      () => mcq('In the theorem “Vertically opposite angles are equal”, the hypothesis is:', ['Two vertical angles', 'Two equal angles', 'Two adjacent supplementary angles', 'Two alternate interior angles'], 'The given part is the hypothesis.', 'Rewrite it as “If … then …”.', { dl: 'dd' }),
      () => mcq('The conclusion of the theorem “Two lines perpendicular to a third line are parallel” is:', ['The two lines are parallel', 'The two lines are perpendicular', 'There is a third line', 'The two lines intersect'], 'The part after the word “then”.', 'Look for the word “then”.', { dl: 'vg' })]
  },
  /* ================= Bài 15 ================= */
  {
    id: 'tam-giac-vuong', group: GT, name: 'Four congruence cases of right triangles', ...ngang, play: 'chong',
    lead: 'Just two elements (besides the right angle) are enough to conclude that two right triangles are congruent.',
    keo: 'Drag vertices B, C to change the triangle; run the simulation to flip △DEF onto △ABC.',
    params: [SEL('th', 'Case', { hcgv: 'Two legs', gn: 'Leg – acute angle', hgn: 'Hypotenuse – acute angle', hcg: 'Hypotenuse – leg' }, 'hcgv'), P('b', 'Side AB', 2, 6, 4, 0.5, 'cm'), P('c', 'Side AC', 2, 6, 3, 0.5, 'cm'), PC('chong', 'Overlay the two triangles', 0)],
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
      const biet = { hcgv: 'AB = DE, AC = DF', gn: 'AB = DE, angle B = angle E', hgn: 'BC = EF, angle B = angle E', hcg: 'BC = EF, AC = DF' }[th];
      const ten = { hcgv: 'two legs', gn: 'leg – adjacent acute angle', hgn: 'hypotenuse – acute angle', hcg: 'hypotenuse – leg' }[th];
      return { rows: [['Known', `angle A = angle D = 90°; ${biet}`, 'red'], ['Sides AB, AC', `${cm(b)}, ${cm(c)}`], ['Hypotenuse BC', cm(huyen)], ['Angle B, angle C', `${B0}°, ${90 - B0}°`, 'yellow'], ['Conclusion', `△ABC = △DEF (${ten})`, 'teal']],
        note: t > 0.98 ? 'The two triangles coincide: all corresponding sides and angles are equal.' : 'The red marks show the elements known to be equal. Flip △DEF onto △ABC to check.' };
    },
    steps: ['For each case, point out the two equal elements on the figure.', 'Overlay the two triangles to verify.', 'Match each case with SSS, SAS, ASA already learnt.'],
    ask: ['Why is hypotenuse – acute angle true?', 'Give me a proof exercise that uses hypotenuse – leg'],
    quiz: [
      () => mcq('△ABC is right-angled at A, △DEF at D, BC = EF, AC = DF. By which case are they congruent?', ['Hypotenuse – leg', 'Two legs', 'Hypotenuse – acute angle', 'Not enough conditions'], 'BC and EF are the hypotenuses.', 'What is the side opposite the right angle called?', { th: 'hcg' }),
      () => { const x = ri(25, 65); return { q: `△ABC = △DEF, right-angled at A and D, angle B = ${x}°. How many degrees is angle F?`, ans: 90 - x, unit: '°', hint: 'Angle F corresponds to angle C, which is complementary to angle B.', sol: `Angle F = angle C = 90° − ${x}° = ${90 - x}°.` }; }]
  },
  /* ================= Bài 31 ================= */
  {
    id: 'goc-canh', group: GQ, name: 'Angles and opposite sides', cam: [0, 1.569], flat: 'top', play: null,
    lead: 'The side opposite the larger angle is longer: compare using matching colours.',
    keo: 'Drag the three vertices and watch the order of the colours of sides and angles.',
    params: [...triParams, CHK('mau', 'Colour sides and opposite angles', true)],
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
      return { rows: [['Sides (longest → shortest)', `${tenCanh[thu[0]]} ${dau(canh[thu[0]], canh[thu[1]])} ${tenCanh[thu[1]]} ${dau(canh[thu[1]], canh[thu[2]])} ${tenCanh[thu[2]]}`, 'red'], ['Opposite angles (largest → smallest)', `angle ${ten[thu[0]]} ${dau(canh[thu[0]], canh[thu[1]])} angle ${ten[thu[1]]} ${dau(canh[thu[1]], canh[thu[2]])} angle ${ten[thu[2]]}`], ['Longest side', `${tenCanh[thu[0]]} = ${cm(canh[thu[0]])}, opposite angle ${deg[thu[0]]}°`]],
        note: Math.max(...goc) > 90.5 ? 'Obtuse triangle: the side opposite the obtuse angle is the longest.' : Math.abs(Math.max(...goc) - 90) < 0.5 ? 'Right triangle: the hypotenuse is the longest side.' : 'The order of the sides is always the same as the order of the opposite angles.' };
    },
    steps: ['Predict the longest side from the three angles, then check.', 'Make an obtuse triangle: which side is longest?', 'Make an isosceles triangle: which two angles are equal?'],
    ask: ['The theorem on angles and opposite sides', 'Triangle ABC has angle A = 100°; which side is longest?'],
    quiz: [
      () => { const A = ri(9, 13) * 10, B = ri(2, 3) * 10; return mcq(`Triangle ABC has angle A = ${A}°, angle B = ${B}°. The longest side is:`, ['BC', 'CA', 'AB', 'It cannot be determined'], 'Angle A is obtuse, so it is the largest angle; the opposite side is BC.', 'Find the largest angle first.', { dang: 'tu' }); },
      () => mcq('Triangle MNP has MN < NP < PM. The largest angle is:', ['Angle N', 'Angle M', 'Angle P', 'Cannot be determined'], 'Side PM is longest and the angle opposite it is angle N.', 'The angle opposite the longest side.')]
  });
  function f1(x) { return String(+x.toFixed(1)); }
}

/* Mục lục Lab: chương → bài → mô phỏng của riêng bài đó (không mô phỏng nào dùng cho hai bài). */
const MUC_LUC = [
  [1, [[1, 'The set of rational numbers', ['truc-huu-ti']], [2, 'Adding, subtracting, multiplying and dividing rational numbers', ['phep-tinh-huu-ti']], [3, 'Powers of a rational number with natural exponents', ['luy-thua']], [4, 'Order of operations. The rule for moving terms', ['chuyen-ve']]]],
  [2, [[5, 'Recurring decimals', ['so-thap-phan']], [6, 'Irrational numbers. Arithmetic square roots', ['can-bac-hai']], [7, 'The set of real numbers', ['so-thuc']]]],
  [3, [[8, 'Angles in special positions. Angle bisectors', ['goc-doi-dinh', 'tia-phan-giac']], [9, 'Parallel lines and tests for parallel lines', ['song-song']], [10, 'Euclid\'s postulate. Properties of parallel lines', ['tien-de-euclid']], [11, 'Theorems and proofs', ['dinh-li']]]],
  [4, [[12, 'The sum of the angles of a triangle', ['tong-ba-goc']], [13, 'Congruent triangles. The first congruence case', ['tam-giac-bang-nhau']], [14, 'The second and third congruence cases', ['bang-nhau-2-3']], [15, 'Congruence cases of right triangles', ['tam-giac-vuong']], [16, 'Isosceles triangles. The perpendicular bisector of a segment', ['tam-giac-can', 'trung-truc']]]],
  [5, [[17, 'Collecting and classifying data', ['du-lieu']], [18, 'Pie charts', ['bieu-do-quat']], [19, 'Line graphs', ['bieu-do-doan']]]],
  [6, [[20, 'Proportions', ['ti-le-thuc']], [21, 'The property of a chain of equal ratios', ['day-ti-so']], [22, 'Directly proportional quantities', ['ti-le-thuan']], [23, 'Inversely proportional quantities', ['ti-le-nghich']]]],
  [7, [[24, 'Algebraic expressions', ['bieu-thuc']], [25, 'Polynomials in one variable', ['da-thuc']], [26, 'Adding and subtracting polynomials in one variable', ['gach-dai-so']], [27, 'Multiplying polynomials in one variable', ['nhan-da-thuc']], [28, 'Dividing polynomials in one variable', ['chia-da-thuc']]]],
  [8, [[29, 'Introduction to events', ['xuc-xac']], [30, 'Introduction to the probability of an event', ['vong-quay']]]],
  [9, [[31, 'Angles and opposite sides in a triangle', ['goc-canh']], [32, 'Perpendiculars and oblique segments', ['duong-xien']], [33, 'Relations between the three sides of a triangle', ['bat-dang-thuc']], [34, 'Concurrency of the medians and of the angle bisectors', ['dong-quy']], [35, 'Concurrency of the perpendicular bisectors and of the altitudes', ['dong-quy-cao']]]],
  [10, [[36, 'Cuboid', ['hinh-hop']], [36, 'Cube', ['hinh-lap-phuong']], [37, 'Triangular and quadrilateral right prisms', ['lang-tru-tam-giac', 'lang-tru-tu-giac']]]]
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
