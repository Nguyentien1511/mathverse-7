/* Tệp sinh tự động bởi i18n/build.mjs từ js/sims3.js – đừng sửa trực tiếp. */
/* Mô phỏng riêng cho từng bài chương V (Dữ liệu) và chương VI (Tỉ lệ thức, đại lượng tỉ lệ). */
/** Số ngẫu nhiên lặp lại được theo hạt giống, để vẽ lại không làm đổi mẫu đã lấy. */
const hatGiong = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const AN = (k, v, min, max) => ({ k, v, min, max, hidden: true, tam: true, label: k });
const MAU = ['#4c8dff', '#ff8a5b', '#2fbf8f', '#ffc12e'];

{
  const G5 = 'Collecting and showing data', G6 = 'Ratios and proportional quantities', ngang = { cam: [0, 0], flat: 'front' };
  const THE = [['Hours of TV', 1], ['Level of satisfaction', 2], ['Favourite subject', 3], ['Height (cm)', 1], ['Academic grade', 2], ['Player\'s shirt number', 3], ['Students in the group', 1], ['Medal', 2], ['Favourite colour', 3]];
  const O = ['Numerical data', 'Non-numerical, can be ordered', 'Non-numerical, cannot be ordered'];
  const BO_QUAT = { mon: [30, 25, 20], boi: [50, 35, 15] };
  const BO_DUONG = { nhiet: [[23, 25, 34, 32, 26, 22, 18], ['8h', '10h', '12h', '14h', '16h', '18h', '20h'], '°C'], cay: [[0.5, 0.75, 1, 1.4, 2.5], ['N1', 'N2', 'N3', 'N4', 'N5'], 'cm'], chay: [[8, 8, 8, 7, 6.5, 6.5, 6], ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], 'minutes'] };
  SIMS.push(
  /* ================= Bài 17 ================= */
  {
    id: 'du-lieu', group: G5, name: 'Classifying data and choosing samples', ...ngang, play: null,
    lead: 'Drag the cards into the right boxes; then try sampling to see what representative data are.',
    keo: 'Drag a data card into a box on the right (or tap to move it on). In “Sampling”, press “Draw” on the right for a new sample.',
    params: [SEL('phan', 'Topic', { the: 'Sort the cards', mau: 'Sampling' }, 'the'), ...THE.map((_, i) => AN('c' + i, 0, 0, 3)), AN('mx', 0, -40, 40), AN('my', 0, -40, 40), AN('mi', -1, -1, 8),
      SEL('cach', 'Sampling method', { ngau: 'Random from the whole school', nam: 'Ask boys only', nu: 'Ask girls only' }, 'ngau', { if: s => s.phan === 'mau' }), P('n', 'Sample size', 5, 50, 20, 5, 'students', { if: s => s.phan === 'mau' }), AN('hat', 1, 1, 100000)],
    draw(D, s, set) {
      const g = Bang(D);
      if (s.phan === 'mau') {
        const pos = i => [-9 + (i % 20) * 0.72 + (i % 20 >= 10 ? 1 : 0), 3.4 - Math.floor(i / 20) * 0.9];
        const rnd = hatGiong(7), thich = [];
        for (let i = 0; i < 100; i++) thich.push(false);
        /* 50 bạn nam (cột trái) có 35 bạn thích, 50 bạn nữ (cột phải) có 15 bạn thích. */
        for (const [boy, k] of [[true, 35], [false, 15]]) {
          const ids = [...Array(100).keys()].filter(i => (i % 20 < 10) === boy).map(i => [rnd(), i]).sort((p, q) => p[0] - q[0]);
          ids.slice(0, k).forEach(([, i]) => thich[i] = true);
        }
        const r = hatGiong(Math.round(s.hat) * 97 + 13), pool = [...Array(100).keys()].filter(i => s.cach === 'ngau' || (i % 20 < 10) === (s.cach === 'nam'));
        const chon = pool.map(i => [r(), i]).sort((p, q) => p[0] - q[0]).slice(0, s.n).map(x => x[1]);
        for (let i = 0; i < 100; i++) { const [x, y] = pos(i); if (chon.includes(i)) g.rect(x - 0.32, y - 0.32, 0.64, 0.64, 'yellow', 0.9); g.dot(x, y, thich[i] ? 'teal' : 'red', 0.19); }
        g.text(-5.8, 4.3, '50 boys'); g.text(4.4, 4.3, '50 girls'); g.text(0, -1.9, 'Green dot: likes football. Yellow box: student asked.');
        const k = chon.filter(i => thich[i]).length, pc = Math.round(k / chon.length * 100);
        [['Whole school', 50, 'teal', -2.9], ['In the sample', pc, 'yellow', -4]].forEach(([ten, v, c, y]) => { g.rect(-4, y - 0.35, v / 100 * 10, 0.7, c, 0.85); g.rect(-4, y - 0.35, 10, 0.7, 'paper', 0.1); g.text(-5.8, y, ten); g.text(7.2, y, `${v}%`); });
        g.grow(-10, -4.8, 9, 4.9);
        D.dock('right', { items: [{ icon: 'turn', label: 'Draw', tap: () => set({ hat: Math.round(s.hat) + 1 }) }] });
        return { rows: [['Whole-school percentage', '50% like football', 'teal'], ['Sample percentage', `${k}/${chon.length} = ${pc}%`, 'yellow'], ['Difference', `${Math.abs(pc - 50)}%`]], note: s.cach === 'ngau' ? 'A random sample represents the whole school; larger samples are usually closer.' : 'Only one group is asked, so the sample is not representative and the result is biased.' };
      }
      const doc = innerWidth < 640, oy = i => doc ? -3.2 - i * 2.9 : 3.4 - i * 3.1, dem = [0, 0, 0], bx = doc ? -5.6 : 1.2, bw = doc ? 11.2 : 9.2, cot = bx + bw / 2;
      O.forEach((ten, i) => { g.rect(bx, oy(i) - 1.35, bw, 2.7, ['teal', 'yellow', 'red'][i], 0.16); g.text(cot, oy(i) + 1.0, ten, ''); });
      let dung = 0, xong = 0;
      THE.forEach(([ten, loai], i) => {
        const o = Math.round(s['c' + i]); let x, y;
        if (o) { const k = dem[o - 1]++; x = cot + (k % 2 ? 1 : -1) * bw / 4, y = oy(o - 1) + 0.3 - Math.floor(k / 2) * 0.62; xong++; if (o === loai) dung++; }
        else if (doc) x = -2.9 + (i % 2) * 5.8, y = 6 - Math.floor(i / 2) * 1.55;
        else x = -8 + (i % 2) * 5, y = 3.9 - Math.floor(i / 2) * 1.85;
        if (s.mi === i) x = s.mx, y = s.my;
        const w = o && s.mi !== i ? bw / 2 - 0.3 : doc ? 5.5 : 4.6, h = o && s.mi !== i ? 0.55 : doc ? 1.2 : 1.3, pts = [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];
        g.poly(pts, o && s.mi !== i ? (o === loai ? 'teal' : 'red') : 'paper', o && s.mi !== i ? 0.55 : 1);
        g.text(x, y, ten);
        D.grab(null, pts.map(p => g.at(...p)), g0 => {
          const move = gg => { const q = gg.wall(0); if (q) set({ mi: i, mx: q.x, my: q.y }); };
          return { move, tap: () => set({ mi: -1, ['c' + i]: (o + 1) % 4 }), drop: () => { const X1 = s.mx, Y1 = s.my, hit = X1 > bx - 0.2 ? [0, 1, 2].find(k => Math.abs(Y1 - oy(k)) < 1.5) : undefined; set({ mi: -1, ['c' + i]: hit === undefined ? 0 : hit + 1 }); } };
        });
      });
      if (doc) g.grow(-6, -10.6, 6, 6.8); else g.grow(-10.6, -5, 10.8, 5);
      return { rows: [['Placed', `${xong} / ${THE.length} cards`], ['Correct', `${dung}`, 'teal'], ['Wrong', `${xong - dung}`, 'red']], note: xong === THE.length && dung === xong ? 'All correct! Note: players\' shirt numbers only name them, so they are not numerical data.' : 'Correct cards turn green, wrong ones red.' };
    },
    steps: ['Each group sorts nine cards and explains why a “player\'s shirt number” is not numerical data.', 'Choose “Ask boys only”: how far is the result from the whole school?', 'Draw random samples of size 5, then 50, many times and compare how much they vary.'],
    ask: ['When are data said to be representative?', 'Give an example of non-numerical data that can be ordered'],
    quiz: [
      () => mcq('Which data are numerical?', ['Hours of self-study per day', 'The bus number you usually take', 'Favourite sport', 'Conduct grade'], 'Hours are a count or measurement; a bus number is only the name of a route.', 'Numbers used as names are not numerical data.', { phan: 'the' }),
      () => mcq('To find out which subject the whole school likes, which method is most representative?', ['Ask a few students at random in every class', 'Ask the football club', 'Ask your classmates', 'Ask the students in the library'], 'Choose at random, covering all grades.', 'The sample must include many kinds of people.', { phan: 'mau', cach: 'ngau' })]
  },
  /* ================= Bài 18 ================= */
  {
    id: 'bieu-do-quat', group: G5, name: 'Pie charts', cam: [-0.2, 1.05], play: null,
    lead: 'The whole circle is 100%; each part takes a matching angle.',
    keo: 'Drag the red points on the rim to change the percentage of each part.',
    params: [SEL('bo', 'Data', { mon: 'Free-time activities', boi: 'Swimming ability', tuy: 'Custom' }, 'mon', { apply: s => { const b = BO_QUAT[s.bo]; if (b) [s.v1, s.v2, s.v3] = b; } }),
      P('v1', 'First part', 0, 100, 30, 5, '%', { apply: s => { s.bo = 'tuy'; } }), P('v2', 'Second part', 0, 100, 25, 5, '%', { apply: s => { s.bo = 'tuy'; } }), P('v3', 'Third part', 0, 100, 20, 5, '%', { apply: s => { s.bo = 'tuy'; } }), P('N', 'Total number of students', 20, 400, 200, 20, 'students'), CHK('noi', 'Raise the largest part', true)],
    draw(D, s, set) {
      const a = Math.min(100, s.v1), b = Math.min(100 - a, s.v2), c = Math.min(100 - a - b, s.v3), v = [a, b, c, 100 - a - b - c];
      const ten = { mon: ['Reading', 'Sport', 'Listening to music', 'Other'], boi: ['Swims well', 'Weak swimmer', 'Cannot swim', 'Other'], tuy: ['Part 1', 'Part 2', 'Part 3', 'Remaining'] }[s.bo];
      const R = 5, at = (frac, r, h) => fl(r * Math.sin(frac / 100 * 2 * Math.PI), r * Math.cos(frac / 100 * 2 * Math.PI), h), big = v.indexOf(Math.max(...v));
      let from = 0;
      v.forEach((val, i) => {
        if (val > 0) {
          const n = Math.max(2, Math.ceil(val / 2)), pts = [fl(0, 0, 0.02)], h = s.noi && i === big ? 1.5 : 0.8;
          for (let k = 0; k <= n; k++) pts.push(at(from + val * k / n, R, 0.02));
          D.solid(pts, h, MAU[i]); D.grow(...pts, fl(0, 0, h));
          for (let k = 1; k < pts.length - 1; k++) D.line(pts[k].clone().setY(h + 0.03), pts[k + 1].clone().setY(h + 0.03), 'ink', 0.03);
          D.line(fl(0, 0, h + 0.03), pts[1].clone().setY(h + 0.03), 'ink', 0.035); D.line(fl(0, 0, h + 0.03), pts.at(-1).clone().setY(h + 0.03), 'ink', 0.035);
          D.label(at(from + val / 2, R * 0.62, h + 0.25), `${val}%`, 'dim');
          D.label(at(from + val / 2, R + 1.7, 0.6), ten[i], '');
        }
        from += val;
      });
      D.grow(fl(-R - 2.6, -R - 1.4, 0), fl(R + 2.6, R + 1.4, 1.6));
      let acc = 0;
      [0, 1, 2].forEach(i => {
        const before = acc; acc += v[i];
        D.handle(at(acc, R, 1.7), 'floor', (x, y) => {
          let f = (Math.atan2(x, y) / (2 * Math.PI) * 100 + 100) % 100;
          if (i === 0 && f > 97) f = v[0] > 50 ? 100 : 0;
          const val = Math.max(0, Math.min(100 - before, Math.round((f - before) / 5) * 5));
          set({ bo: 'tuy', v1: a, v2: b, v3: c, ['v' + (i + 1)]: val });
        });
      });
      return { rows: v.map((val, i) => [ten[i], `${val}% · angle ${so(val * 3.6, 1).replace('.', ',')}° · ${Math.round(val * s.N / 100)} students`, MAU[i]]), note: `The four parts always add up to 100% (the whole circle, 360°). Number of students = percentage × ${s.N}.` };
    },
    steps: ['Drag one part to a half circle: what percentage is that?', 'With 200 students, find the number in each part and check against the table.', 'When should a pie chart be used, and when not?'],
    ask: ['How to find the central angle of a 15% part', 'Why must the parts add up to 100%?'],
    quiz: [
      () => { const p = pick([10, 15, 20, 25, 30, 45]), N = pick([40, 60, 200, 300]); return { q: `One part takes ${p}% of ${N} students. How many students are in that part?`, ans: p * N / 100, unit: 'students', hint: 'Multiply the percentage by the total.', sol: `${p}% · ${N} = ${so(p * N / 100).replace('.', ',')} students.`, set: { bo: 'tuy', v1: p, v2: 30, v3: 20, N } }; },
      () => { const p = pick([10, 25, 40, 50, 75]); return { q: `What central angle does the ${p}% part of a pie chart have?`, ans: p * 3.6, unit: '°', hint: '100% corresponds to 360°.', sol: `${p}% · 360° = ${p * 3.6}°.`, set: { bo: 'tuy', v1: p, v2: 100 - p > 30 ? 30 : 0, v3: 0 } }; }]
  },
  /* ================= Bài 19 ================= */
  {
    id: 'bieu-do-doan', group: G5, name: 'Line graphs', ...ngang, play: 'noi',
    lead: 'Each point is a value at a time; the joining segments show increases or decreases.',
    keo: 'Drag the red points up and down to change the data; run the simulation to join the points one by one.',
    params: [SEL('bo', 'Data', { nhiet: 'Hanoi temperature', cay: 'Height of a bean plant', chay: '1500 m running time', tuy: 'Free drag' }, 'nhiet'), ...[10, 20, 15, 30, 25, 35, 40].map((v, i) => AN('d' + i, v, 0, 40)), PC('noi', 'Join the points', 100), CHK('goc0', 'Vertical axis starts at 0', true)],
    draw(D, s, set) {
      const g = Bang(D), [data, labels, unit] = BO_DUONG[s.bo] || [[0, 1, 2, 3, 4, 5, 6].map(i => s['d' + i]), ['1', '2', '3', '4', '5', '6', '7'], ''];
      const lo0 = Math.min(...data), hi0 = Math.max(...data), lo = s.bo === 'tuy' || s.goc0 ? 0 : Math.floor(lo0 * 0.9), hi = s.bo === 'tuy' ? 40 : hi0 > 5 ? Math.ceil(hi0 * 1.15 / 5) * 5 : 3;
      const n = data.length, px = i => -7 + i * 15 / (n - 1), py = v => -4 + (v - lo) / (hi - lo) * 8;
      g.arrow(-8.3, -4, 9.4, -4, 'ink', 0.055); g.arrow(-8.3, -4, -8.3, 5, 'ink', 0.055);
      for (let k = 0; k <= 4; k++) { const v = lo + (hi - lo) * k / 4; g.thin(-8.3, py(v), 8.6, py(v)); g.text(-9.3, py(v), String(+v.toFixed(2))); }
      labels.forEach((l, i) => g.text(px(i), -4.7, l));
      const k = s.noi / 100 * (n - 1);
      for (let i = 0; i < n - 1; i++) { const t = Math.max(0, Math.min(1, k - i)); if (t) g.line(px(i), py(data[i]), px(i) + (px(i + 1) - px(i)) * t, py(data[i]) + (py(data[i + 1]) - py(data[i])) * t, data[i + 1] >= data[i] ? 'teal' : 'red', 0.09); }
      data.forEach((v, i) => {
        g.text(px(i), py(v) + 0.65, String(v));
        D.handle(g.at(px(i), py(v), 0.05), 'wall', (x, y) => {
          const val = Math.max(0, Math.min(40, Math.round((lo + (y + 4) / 8 * (hi - lo)) * 2) / 2));
          const next = { bo: 'tuy' }; for (let j = 0; j < 7; j++) next['d' + j] = s.bo === 'tuy' ? s['d' + j] : Math.min(40, data[j] ?? data.at(-1));
          next['d' + i] = val; set(next);
        });
      });
      g.text(-7.2, 5.4, unit ? `(${unit})` : '');
      g.grow(-10.4, -5.4, 9.8, 6);
      const d = data.slice(1).map((v, i) => +(v - data[i]).toFixed(2)), j = d.reduce((m, x, i) => Math.abs(x) > Math.abs(d[m]) ? i : m, 0), up = d.filter(x => x > 0).length, down = d.filter(x => x < 0).length;
      const f = x => String(x);
      return { rows: [['Largest', `${f(hi0)} ${unit} (${labels[data.indexOf(hi0)]})`, 'teal'], ['Smallest', `${f(lo0)} ${unit} (${labels[data.indexOf(lo0)]})`, 'red'], ['Biggest change', `from ${labels[j]} to ${labels[j + 1]}: ${d[j] > 0 ? 'increases' : 'decreases'} ${f(Math.abs(d[j]))} ${unit}`], ['Trend', !down ? 'Never decreases: rising.' : !up ? 'Never increases: falling.' : 'Sometimes rising, sometimes falling.']],
        note: 'Blue segments rise (or stay level), red ones fall. The steeper the segment, the bigger the change.' };
    },
    steps: ['Before joining, guess whether the data rise or fall.', 'Untick “Vertical axis starts at 0”: how does the line look now? Have the data changed?', 'Drag the points to make a “steadily rising” graph and a “rise then fall” graph.'],
    ask: ['Tell line graphs and pie charts apart', 'The steps for drawing a line graph'],
    quiz: [
      () => mcq('To follow the temperature during a day, which chart should you use?', ['Line graphs', 'Pie charts', 'Either will do', 'No chart can be drawn'], 'The data change over time.', 'A pie chart is for the parts of a whole.', { bo: 'nhiet' }),
      () => ({ q: 'In the Hanoi temperature data, how many degrees does it rise from 10h to 12h?', ans: 9, unit: '°C', hint: 'Subtract the earlier value from the later one.', sol: '34 − 25 = 9 °C.', set: { bo: 'nhiet', noi: 100 } })]
  },
  /* ================= Bài 20 ================= */
  {
    id: 'ti-le-thuc', group: G6, name: 'Two flags with the same ratio', ...ngang, play: null,
    lead: 'Two rectangles with a : b = c : d have their diagonals on one straight line.',
    keo: 'Drag the corner of the second flag (blue border) until the two diagonals line up.',
    params: [P('a', 'Red flag: width a', 1, 6, 2, 1, 'dm'), P('b', 'Red flag: length b', 1, 9, 3, 1, 'dm'), P('c', 'Flag 2: width c', 1, 8, 5, 1, 'dm'), P('d', 'Flag 2: length d', 1, 12, 6, 1, 'dm'), CHK('cheo', 'Draw the diagonals', true)],
    draw(D, s, set) {
      const g = Bang(D), { a, b, c, d } = s, u = 1.3, ox = -8, oy = -4.6, ok = a * d === b * c;
      g.rect(ox, oy, b * u, a * u, 'red', 0.85);
      const cx = ox + b * u / 2, cy = oy + a * u / 2, r = Math.min(a, b) * u * 0.3, star = [...Array(10)].map((_, i) => { const t = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.4 : r; return g.at(cx + q * Math.cos(t), cy + q * Math.sin(t), 0.02); });
      for (let i = 0; i < 10; i++) D.paper([g.at(cx, cy, 0.02), star[i], star[(i + 1) % 10]], 'yellow');
      const P2 = [[ox, oy], [ox + d * u, oy], [ox + d * u, oy + c * u], [ox, oy + c * u]];
      P2.forEach((p, i) => g.line(...p, ...P2[(i + 1) % 4], 'teal', 0.09));
      if (s.cheo) { g.line(ox, oy, ox + b * u, oy + a * u, 'yellow', 0.07); g.dash(ox, oy, ox + d * u, oy + c * u, 'teal'); if (ok) g.line(ox, oy, ox + Math.max(b, d) * u, oy + Math.max(b, d) * a / b * u, 'ink', 0.03); }
      g.text(ox + b * u / 2, oy - 0.6, `b = ${b} dm`); g.text(ox - 1.3, oy + a * u / 2, `a = ${a} dm`);
      g.text(ox + d * u / 2, oy + c * u + 0.6, `flag 2: ${c} × ${d}`);
      g.text(6.8, 2, `$\\dfrac{a}{b} = ${ps(a, b).replace('\\frac', '\\dfrac')}$`); g.text(6.8, 0, `$\\dfrac{c}{d} = ${ps(c, d).replace('\\frac', '\\dfrac')}$`); g.text(6.8, -2, ok ? 'A proportion' : 'Not equal yet');
      g.grow(ox - 2.4, -5.6, 9, 6.4);
      D.handle(g.at(ox + d * u, oy + c * u, 0.05), 'wall', (x, y) => set({ d: within((x - ox) / u, 1, 12), c: within((y - oy) / u, 1, 8) }));
      return { rows: [['Ratio of the red flag', `$${a} : ${b} = ${ps(a, b)}$`, 'red'], ['Ratio of flag 2', `$${c} : ${d} = ${ps(c, d)}$`, 'teal'], ['Cross products', `$a \\cdot d = ${a * d}$, $b \\cdot c = ${b * c}$`]], note: ok ? `$\\frac{${a}}{${b}} = \\frac{${c}}{${d}}$ is a proportion: the two flags have the same shape.` : 'The two cross products differ, so no proportion is formed.' };
    },
    steps: ['Keep the red flag 2 × 3 and find all sizes of the second flag with the same ratio.', 'For each size found, calculate the two cross products and comment.', 'A national flag has width 2/3 of its length: how wide is a flag 9 m long?'],
    ask: ['What is the property of a proportion?', 'Which proportions can be formed from 2 · 6 = 3 · 4?'],
    quiz: [
      () => { const k = ri(2, 4); return { q: `Find x: $\\frac{x}{${3 * k}} = \\frac{2}{3}$.`, ans: 2 * k, unit: '', hint: 'Cross-multiply: what does 3x equal?', sol: `$x = \\frac{2 \\cdot ${3 * k}}{3} = ${2 * k}$.`, set: { a: 2, b: 3, c: Math.min(8, 2 * k), d: Math.min(12, 3 * k) } }; },
      () => mcq('From $a \\cdot d = b \\cdot c$ (all numbers non-zero) it follows:', ['$\\frac{a}{b} = \\frac{c}{d}$', '$\\frac{a}{b} = \\frac{d}{c}$', '$\\frac{a}{c} = \\frac{d}{b}$', '$\\frac{a}{d} = \\frac{b}{c}$'], 'Divide both sides by bd.', 'Check by cross-multiplying again.')]
  },
  /* ================= Bài 21 ================= */
  {
    id: 'day-ti-so', group: G6, name: 'Sharing a total in a given ratio', ...ngang, play: 'chia',
    lead: 'Divide the bar into r₁ + r₂ + r₃ equal parts and give them to three people.',
    keo: 'Change the total and the three ratio numbers; run the simulation to share out part by part.',
    params: [P('T', 'Total to share', 12, 600, 450, 3, ''), P('r1', 'x\'s number of parts', 1, 9, 3, 1, ''), P('r2', 'y\'s number of parts', 1, 9, 5, 1, ''), P('r3', 'z\'s number of parts', 1, 9, 7, 1, ''), PC('chia', 'Share part by part', 100)],
    draw(D, s) {
      const g = Bang(D), r = [s.r1, s.r2, s.r3], sum = r[0] + r[1] + r[2], w = 18 / sum, shown = Math.floor(s.chia / 100 * sum + 1e-6), unit = s.T / sum, f = x => String(+x.toFixed(2));
      g.rect(-9, 2.4, 18, 1.2, 'paper'); g.text(0, 4.4, `Total: ${s.T}`);
      for (let i = 1; i < sum; i++) g.thin(-9 + i * w, 2.4, -9 + i * w, 3.6);
      let at = 0;
      r.forEach((n, j) => {
        const x0 = -9 + at * w, got = Math.max(0, Math.min(n, shown - at)), y = -0.6;
        for (let i = 0; i < got; i++) { g.rect(x0 + i * w, 2.4, w, 1.2, MAU[j], 0.9, null); g.rect(x0 + i * w, y - 0.6, w * 0.92, 1.2, MAU[j], 0.9); }
        g.line(x0 + 0.08, 1.9, x0 + n * w - 0.08, 1.9, 'ink'); g.line(x0 + 0.08, 1.9, x0 + 0.08, 2.15, 'ink'); g.line(x0 + n * w - 0.08, 1.9, x0 + n * w - 0.08, 2.15, 'ink');
        g.text(x0 + n * w / 2, 1.3, `${'xyz'[j]}: ${n} parts`);
        if (got === n) g.text(x0 + n * w / 2, y - 1.4, `$${'xyz'[j]} = ${so(n * unit, 2)}$`);
        at += n;
      });
      g.text(0, -3.4, `$\\frac{x}{${r[0]}} = \\frac{y}{${r[1]}} = \\frac{z}{${r[2]}} = \\frac{x+y+z}{${sum}} = ${so(unit, 2)}$`);
      g.grow(-10, -4.4, 10, 5);
      return { rows: [['Total number of parts', `${r[0]} + ${r[1]} + ${r[2]} = ${sum}`], ['One part', `${s.T} : ${sum} = ${f(unit)}`, 'teal'], ...r.map((n, j) => [`${'xyz'[j]}`, `${n} · ${f(unit)} = ${f(n * unit)}`, MAU[j]])], note: 'Every part is equal, so x : y : z is exactly the given ratio, and the total is unchanged.' };
    },
    steps: ['Three donors give 450 million in the ratio 3 : 5 : 7: guess, then check.', 'Change the ratio to 1 : 1 : 1, then 2 : 4 : 6. Compare with 1 : 2 : 3.', 'Write the chain of equal ratios that matches the figure.'],
    ask: ['The property of a chain of equal ratios', 'What does “x, y, z are proportional to 3, 5, 7” mean?'],
    quiz: [
      () => { const k = ri(2, 9); return { q: `Divide ${10 * k} notebooks are shared between two pupils in the ratio 2 : 3. How many does the one with more get?`, ans: 6 * k, unit: 'notebooks', hint: 'There are 5 equal parts.', sol: `One part is ${2 * k} notebooks, 3 parts are ${6 * k} notebooks.` }; },
      () => { const k = ri(2, 8); return { q: `$\\frac{x}{3} = \\frac{y}{5}$ and $x + y = ${8 * k}$. Find x.`, ans: 3 * k, unit: '', hint: 'Add numerators together and denominators together.', sol: `$\\frac{x+y}{8} = ${k}$, so x = ${3 * k}.` }; }]
  },
  /* ================= Bài 22 ================= */
  {
    id: 'ti-le-thuan', group: G6, name: 'A car at constant speed: direct proportion', ...ngang, play: 't',
    lead: 'At constant speed, the distance is directly proportional to the time.',
    keo: 'Drag the car along the road or run the simulation; change the speed and watch the graph.',
    params: [P('k', 'Speed k', 10, 80, 60, 5, 'km/h'), P('t', 'Time t', 0, 5, 2, 0.1, 'h')],
    draw(D, s, set) {
      const g = Bang(D), { k, t } = s, d = k * t, f = x => String(+x.toFixed(2));
      const rx = v => -9 + v / 400 * 18, gx = v => -8 + v * 2.6, gy = v => -7.4 + v / 400 * 8;
      g.rect(-9.5, 2.6, 19.4, 0.5, 'paper');
      for (let v = 0; v <= 400; v += 100) { g.line(rx(v), 2.3, rx(v), 2.6, 'ink'); g.text(rx(v), 1.8, `${v} km`); }
      const cx = rx(d);
      g.rect(cx - 0.8, 3.45, 1.6, 0.7, 'red', 1); g.rect(cx - 0.45, 4.15, 0.9, 0.5, 'yellow', 1); g.dot(cx - 0.45, 3.35, 'ink', 0.3); g.dot(cx + 0.45, 3.35, 'ink', 0.3); g.text(cx, 5.3, `${f(d)} km`);
      g.arrow(-8, -7.4, 6.2, -7.4, 'ink'); g.arrow(-8, -7.4, -8, 1.2, 'ink'); g.text(7.1, -7.4, 't (h)'); g.text(-7, 1.1, 's (km)');
      for (let v = 1; v <= 5; v++) { g.thin(gx(v), -7.4, gx(v), 0.6); g.text(gx(v), -8.1, `${v}`); }
      for (let v = 100; v <= 400; v += 100) { g.thin(-8, gy(v), 5, gy(v)); g.text(-8.9, gy(v), `${v}`); }
      g.line(gx(0), gy(0), gx(5), gy(5 * k), 'teal', 0.08);
      for (let v = 1; v <= 5; v++) g.dot(gx(v), gy(v * k), 'teal', 0.14);
      g.dash(gx(t), -7.4, gx(t), gy(d), 'red'); g.dash(-8, gy(d), gx(t), gy(d), 'red'); g.dot(gx(t), gy(d), 'red', 0.22);
      g.text(7.6, -2.5, `$s = ${k} \\cdot t$`);
      g.grow(-10, -8.6, 10.4, 5.8);
      D.grab(g.at(cx, 3.8, 0.05), null, () => ({ move: gg => { const q = gg.wall(0); if (q) set({ t: within((q.x + 9) / 18 * 400 / s.k, 0, 5, 0.1) }); } }));
      return { rows: [['Formula', `$s = ${k}t$`, 'teal'], ['At t', `s = ${k} · ${f(t)} = ${f(d)} km`, 'red'], ['Ratio s : t', t ? `${f(d)} : ${f(t)} = ${k}` : 'Cannot be calculated when t = 0'], ['t = 1; 2; 3 h', `s = ${k}; ${2 * k}; ${3 * k} km`]], note: 'However many times the time increases, the distance increases as many times; the ratio s : t always equals the constant k.' };
    },
    steps: ['Make a table with t = 1; 2; 3; 4 and s. Calculate the ratios s : t.', 'If the time doubles, what happens to the distance? Check with the figure.', 'Change the speed: is the graph steeper or flatter?'],
    ask: ['What properties do two directly proportional quantities have?', 'An example of two quantities that increase together but are not directly proportional'],
    quiz: [
      () => { const k = pick([40, 50, 60]), t = ri(2, 5); return { q: `A car travels at a steady ${k} km/h. After ${t} hours, how many km has it covered?`, ans: k * t, unit: 'km', hint: 's = k · t.', sol: `s = ${k} · ${t} = ${k * t} km.`, set: { k, t } }; },
      () => { const k = ri(2, 9), x = ri(2, 6); return { q: `y is directly proportional to x; when x = ${x} then y = ${k * x}. What is the constant of proportionality?`, ans: k, unit: '', hint: 'k = y : x.', sol: `k = ${k * x} : ${x} = ${k}.` }; }]
  },
  /* ================= Bài 23 ================= */
  {
    id: 'ti-le-nghich', group: G6, name: 'Same area: inverse proportion', ...ngang, play: null,
    lead: 'Keep the area fixed: when the width increases, the height must decrease.',
    keo: 'Drag the corner of the rectangle along the curve.',
    params: [P('a', 'Fixed area a', 12, 36, 24, 6, 'squares'), P('x', 'Width x', 3, 12, 4, 0.5, '')],
    draw(D, s, set) {
      const g = Bang(D), { a, x } = s, y = a / x, u = 0.85, ox = -8, oy = -5, f = v => String(+v.toFixed(2));
      g.rect(ox, oy, x * u, y * u, 'teal', 0.5);
      for (let i = 1; i < x; i++) g.thin(ox + i * u, oy, ox + i * u, oy + y * u, 'ink');
      for (let j = 1; j < y; j++) g.thin(ox, oy + j * u, ox + x * u, oy + j * u, 'ink');
      g.arrow(ox, oy, ox + 13 * u, oy, 'ink'); g.arrow(ox, oy, ox, oy + 13 * u, 'ink');
      let p = null;
      for (let v = a / 12; v <= 12.001; v += 0.2) { const q = [ox + v * u, oy + a / v * u]; if (p) g.line(...p, ...q, 'yellow', 0.07); p = q; }
      g.text(ox + x * u / 2, oy - 0.65, `x = ${f(x)}`); g.text(ox - 1.3, oy + y * u / 2, `y = ${f(y)}`);
      g.text(6.5, 3, `$x \\cdot y = ${a}$`); g.text(6.5, 1.2, `$y = \\frac{${a}}{x}$`);
      g.grow(ox - 2.4, oy - 1.2, 8.6, oy + 13 * u);
      D.handle(g.at(ox + x * u, oy + y * u, 0.05), 'wall', X1 => set({ x: within((X1 - ox) / u, 3, 12, 0.5) }));
      return { rows: [['Width x', f(x), 'teal'], ['Height y', `${a} : ${f(x)} ${Number.isInteger(y * 100) ? '=' : '≈'} ${f(y)}`], ['Product x · y', `${a}`, 'yellow'], ['When x doubles', `x = ${f(2 * x)} then y = ${f(a / (2 * x))}`]], note: 'However many times x increases, y decreases as many times; the product x · y is unchanged.' };
    },
    steps: ['Find all rectangles with natural-number sides and area 24 squares.', 'Compare the ratio x₁ : x₂ with y₁ : y₂.', 'The problem of 4 builders in 9 days: which quantities play the roles of x, y, a?'],
    ask: ['Tell direct and inverse proportion apart', 'How do you share in inverse proportion to 4, 6, 8?'],
    quiz: [
      () => { const [n, d, m] = pick([[4, 9, 6], [12, 5, 10], [8, 6, 16], [15, 4, 6]]); return { q: `${n} builders finish a wall in ${d} days. ${m} builders (same productivity) take how many days?`, ans: n * d / m, unit: 'days', hint: 'The numbers of builders and days are inversely proportional.', sol: `${n} · ${d} : ${m} = ${n * d / m} days.` }; },
      () => { const x = pick([3, 4, 6, 8, 12]); return { q: `A rectangle has area 24 squares and width ${x} squares. How many squares is its height?`, ans: 24 / x, unit: 'squares', hint: 'x · y = 24.', sol: `y = 24 : ${x} = ${24 / x}.`, set: { a: 24, x } }; }]
  });
}
