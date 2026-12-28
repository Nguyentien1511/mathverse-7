/* Mô phỏng riêng cho từng bài chương V (Dữ liệu) và chương VI (Tỉ lệ thức, đại lượng tỉ lệ). */
/** Số ngẫu nhiên lặp lại được theo hạt giống, để vẽ lại không làm đổi mẫu đã lấy. */
const hatGiong = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const AN = (k, v, min, max) => ({ k, v, min, max, hidden: true, tam: true, label: k });
const MAU = ['#4c8dff', '#ff8a5b', '#2fbf8f', '#ffc12e'];

{
  const G5 = 'Thu thập và biểu diễn dữ liệu', G6 = 'Tỉ lệ thức và đại lượng tỉ lệ', ngang = { cam: [0, 0], flat: 'front' };
  const THE = [['Giờ xem ti vi', 1], ['Mức hài lòng', 2], ['Môn yêu thích', 3], ['Chiều cao (cm)', 1], ['Xếp loại học lực', 2], ['Số áo cầu thủ', 3], ['Số bạn trong tổ', 1], ['Huy chương', 2], ['Màu yêu thích', 3]];
  const O = ['Số liệu', 'Không là số, sắp thứ tự được', 'Không là số, không sắp thứ tự'];
  const BO_QUAT = { mon: [30, 25, 20], boi: [50, 35, 15] };
  const BO_DUONG = { nhiet: [[23, 25, 34, 32, 26, 22, 18], ['8h', '10h', '12h', '14h', '16h', '18h', '20h'], '°C'], cay: [[0.5, 0.75, 1, 1.4, 2.5], ['N1', 'N2', 'N3', 'N4', 'N5'], 'cm'], chay: [[8, 8, 8, 7, 6.5, 6.5, 6], ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], 'phút'] };
  SIMS.push(
  /* ================= Bài 17 ================= */
  {
    id: 'du-lieu', group: G5, name: 'Phân loại dữ liệu và chọn mẫu', ...ngang, play: null,
    lead: 'Kéo thẻ vào đúng ô; rồi thử lấy mẫu để thấy thế nào là dữ liệu có tính đại diện.',
    keo: 'Kéo thẻ dữ liệu thả vào ô bên phải (chạm để chuyển lần lượt). Ở phần “Chọn mẫu”, bấm “Lấy” bên phải để lấy mẫu mới.',
    params: [SEL('phan', 'Nội dung', { the: 'Phân loại thẻ', mau: 'Chọn mẫu' }, 'the'), ...THE.map((_, i) => AN('c' + i, 0, 0, 3)), AN('mx', 0, -40, 40), AN('my', 0, -40, 40), AN('mi', -1, -1, 8),
      SEL('cach', 'Cách lấy mẫu', { ngau: 'Ngẫu nhiên cả trường', nam: 'Chỉ hỏi bạn nam', nu: 'Chỉ hỏi bạn nữ' }, 'ngau', { if: s => s.phan === 'mau' }), P('n', 'Cỡ mẫu', 5, 50, 20, 5, 'bạn', { if: s => s.phan === 'mau' }), AN('hat', 1, 1, 100000)],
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
        g.text(-5.8, 4.3, '50 bạn nam'); g.text(4.4, 4.3, '50 bạn nữ'); g.text(0, -1.9, 'Chấm xanh: thích bóng đá. Ô vàng: bạn được hỏi.');
        const k = chon.filter(i => thich[i]).length, pc = Math.round(k / chon.length * 100);
        [['Cả trường', 50, 'teal', -2.9], ['Trong mẫu', pc, 'yellow', -4]].forEach(([ten, v, c, y]) => { g.rect(-4, y - 0.35, v / 100 * 10, 0.7, c, 0.85); g.rect(-4, y - 0.35, 10, 0.7, 'paper', 0.1); g.text(-5.8, y, ten); g.text(7.2, y, `${v}%`); });
        g.grow(-10, -4.8, 9, 4.9);
        D.dock('right', { items: [{ icon: 'turn', label: 'Lấy', tap: () => set({ hat: Math.round(s.hat) + 1 }) }] });
        return { rows: [['Tỉ lệ cả trường', '50% thích bóng đá', 'teal'], ['Tỉ lệ trong mẫu', `${k}/${chon.length} = ${pc}%`, 'yellow'], ['Chênh lệch', `${Math.abs(pc - 50)}%`]], note: s.cach === 'ngau' ? 'Mẫu ngẫu nhiên đại diện cho cả trường; cỡ mẫu càng lớn thường càng sát.' : 'Chỉ hỏi một nhóm nên mẫu không đại diện, kết quả bị lệch.' };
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
      return { rows: [['Đã xếp', `${xong} / ${THE.length} thẻ`], ['Xếp đúng', `${dung}`, 'teal'], ['Xếp nhầm', `${xong - dung}`, 'red']], note: xong === THE.length && dung === xong ? 'Đúng hết! Chú ý: số áo cầu thủ chỉ dùng để gọi tên nên không phải số liệu.' : 'Thẻ đúng chuyển màu xanh, thẻ nhầm màu đỏ.' };
    },
    steps: ['Mỗi nhóm xếp chín thẻ, giải thích vì sao “số áo cầu thủ” không phải số liệu.', 'Chọn mẫu “Chỉ hỏi bạn nam”: kết quả lệch bao nhiêu so với cả trường?', 'Lấy mẫu ngẫu nhiên cỡ 5 rồi cỡ 50 nhiều lần, so sánh độ dao động.'],
    ask: ['Dữ liệu thế nào thì gọi là có tính đại diện?', 'Cho ví dụ dữ liệu không là số nhưng sắp thứ tự được'],
    quiz: [
      () => mcq('Dữ liệu nào là số liệu?', ['Số giờ tự học mỗi ngày', 'Số xe buýt em hay đi', 'Môn thể thao yêu thích', 'Xếp loại hạnh kiểm'], 'Số giờ là kết quả đo đếm; số xe buýt chỉ là tên tuyến.', 'Số dùng để đặt tên thì không phải số liệu.', { phan: 'the' }),
      () => mcq('Muốn biết học sinh cả trường thích môn gì, cách nào đại diện nhất?', ['Hỏi ngẫu nhiên vài bạn ở mọi lớp', 'Hỏi câu lạc bộ bóng đá', 'Hỏi các bạn lớp em', 'Hỏi các bạn ở thư viện'], 'Chọn ngẫu nhiên, đủ các khối lớp.', 'Mẫu phải gồm nhiều nhóm đối tượng.', { phan: 'mau', cach: 'ngau' })]
  },
  /* ================= Bài 18 ================= */
  {
    id: 'bieu-do-quat', group: G5, name: 'Biểu đồ hình quạt tròn', cam: [-0.2, 1.05], play: null,
    lead: 'Cả hình tròn là 100%; mỗi phần chiếm một góc tương ứng.',
    keo: 'Kéo các chấm đỏ trên vành để đổi tỉ lệ từng phần.',
    params: [SEL('bo', 'Dữ liệu', { mon: 'Hoạt động lúc rảnh', boi: 'Kĩ năng bơi', tuy: 'Tự chỉnh' }, 'mon', { apply: s => { const b = BO_QUAT[s.bo]; if (b) [s.v1, s.v2, s.v3] = b; } }),
      P('v1', 'Phần thứ nhất', 0, 100, 30, 5, '%', { apply: s => { s.bo = 'tuy'; } }), P('v2', 'Phần thứ hai', 0, 100, 25, 5, '%', { apply: s => { s.bo = 'tuy'; } }), P('v3', 'Phần thứ ba', 0, 100, 20, 5, '%', { apply: s => { s.bo = 'tuy'; } }), P('N', 'Tổng số bạn', 20, 400, 200, 20, 'bạn'), CHK('noi', 'Nâng phần lớn nhất', true)],
    draw(D, s, set) {
      const a = Math.min(100, s.v1), b = Math.min(100 - a, s.v2), c = Math.min(100 - a - b, s.v3), v = [a, b, c, 100 - a - b - c];
      const ten = { mon: ['Đọc sách', 'Thể thao', 'Nghe nhạc', 'Khác'], boi: ['Bơi thành thạo', 'Bơi chưa thạo', 'Chưa biết bơi', 'Khác'], tuy: ['Phần 1', 'Phần 2', 'Phần 3', 'Còn lại'] }[s.bo];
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
      return { rows: v.map((val, i) => [ten[i], `${val}% · góc ${so(val * 3.6, 1).replace('{,}', ',')}° · ${Math.round(val * s.N / 100)} bạn`, MAU[i]]), note: `Tổng bốn phần luôn là 100% (cả hình tròn, 360°). Số bạn = tỉ lệ × ${s.N}.` };
    },
    steps: ['Kéo một phần thành nửa hình tròn: đó là bao nhiêu phần trăm?', 'Với 200 bạn, tính số bạn của mỗi phần rồi đối chiếu bảng.', 'Khi nào nên dùng biểu đồ quạt, khi nào không?'],
    ask: ['Cách tính góc ở tâm của một phần 15%', 'Tại sao tổng các phần phải bằng 100%?'],
    quiz: [
      () => { const p = pick([10, 15, 20, 25, 30, 45]), N = pick([40, 60, 200, 300]); return { q: `Một phần chiếm ${p}% trong ${N} bạn. Phần đó có bao nhiêu bạn?`, ans: p * N / 100, unit: 'bạn', hint: 'Lấy tỉ lệ nhân tổng số.', sol: `${p}% · ${N} = ${so(p * N / 100).replace('{,}', ',')} bạn.`, set: { bo: 'tuy', v1: p, v2: 30, v3: 20, N } }; },
      () => { const p = pick([10, 25, 40, 50, 75]); return { q: `Phần ${p}% trên biểu đồ quạt ứng với góc ở tâm bao nhiêu độ?`, ans: p * 3.6, unit: '°', hint: '100% ứng với 360°.', sol: `${p}% · 360° = ${p * 3.6}°.`, set: { bo: 'tuy', v1: p, v2: 100 - p > 30 ? 30 : 0, v3: 0 } }; }]
  },
  /* ================= Bài 19 ================= */
  {
    id: 'bieu-do-doan', group: G5, name: 'Biểu đồ đoạn thẳng', ...ngang, play: 'noi',
    lead: 'Mỗi điểm là một số liệu theo thời gian; đoạn nối cho thấy tăng hay giảm.',
    keo: 'Kéo các chấm đỏ lên xuống để đổi số liệu; chạy mô phỏng để nối dần các điểm.',
    params: [SEL('bo', 'Dữ liệu', { nhiet: 'Nhiệt độ Hà Nội', cay: 'Chiều cao cây đậu', chay: 'Thời gian chạy 1500 m', tuy: 'Tự kéo' }, 'nhiet'), ...[10, 20, 15, 30, 25, 35, 40].map((v, i) => AN('d' + i, v, 0, 40)), PC('noi', 'Nối các điểm', 100), CHK('goc0', 'Trục đứng bắt đầu từ 0', true)],
    draw(D, s, set) {
      const g = Bang(D), [data, labels, unit] = BO_DUONG[s.bo] || [[0, 1, 2, 3, 4, 5, 6].map(i => s['d' + i]), ['1', '2', '3', '4', '5', '6', '7'], ''];
      const lo0 = Math.min(...data), hi0 = Math.max(...data), lo = s.bo === 'tuy' || s.goc0 ? 0 : Math.floor(lo0 * 0.9), hi = s.bo === 'tuy' ? 40 : hi0 > 5 ? Math.ceil(hi0 * 1.15 / 5) * 5 : 3;
      const n = data.length, px = i => -7 + i * 15 / (n - 1), py = v => -4 + (v - lo) / (hi - lo) * 8;
      g.arrow(-8.3, -4, 9.4, -4, 'ink', 0.055); g.arrow(-8.3, -4, -8.3, 5, 'ink', 0.055);
      for (let k = 0; k <= 4; k++) { const v = lo + (hi - lo) * k / 4; g.thin(-8.3, py(v), 8.6, py(v)); g.text(-9.3, py(v), String(+v.toFixed(2)).replace('.', ',')); }
      labels.forEach((l, i) => g.text(px(i), -4.7, l));
      const k = s.noi / 100 * (n - 1);
      for (let i = 0; i < n - 1; i++) { const t = Math.max(0, Math.min(1, k - i)); if (t) g.line(px(i), py(data[i]), px(i) + (px(i + 1) - px(i)) * t, py(data[i]) + (py(data[i + 1]) - py(data[i])) * t, data[i + 1] >= data[i] ? 'teal' : 'red', 0.09); }
      data.forEach((v, i) => {
        g.text(px(i), py(v) + 0.65, String(v).replace('.', ','));
        D.handle(g.at(px(i), py(v), 0.05), 'wall', (x, y) => {
          const val = Math.max(0, Math.min(40, Math.round((lo + (y + 4) / 8 * (hi - lo)) * 2) / 2));
          const next = { bo: 'tuy' }; for (let j = 0; j < 7; j++) next['d' + j] = s.bo === 'tuy' ? s['d' + j] : Math.min(40, data[j] ?? data.at(-1));
          next['d' + i] = val; set(next);
        });
      });
      g.text(-7.2, 5.4, unit ? `(${unit})` : '');
      g.grow(-10.4, -5.4, 9.8, 6);
      const d = data.slice(1).map((v, i) => +(v - data[i]).toFixed(2)), j = d.reduce((m, x, i) => Math.abs(x) > Math.abs(d[m]) ? i : m, 0), up = d.filter(x => x > 0).length, down = d.filter(x => x < 0).length;
      const f = x => String(x).replace('.', ',');
      return { rows: [['Lớn nhất', `${f(hi0)} ${unit} (${labels[data.indexOf(hi0)]})`, 'teal'], ['Nhỏ nhất', `${f(lo0)} ${unit} (${labels[data.indexOf(lo0)]})`, 'red'], ['Thay đổi mạnh nhất', `từ ${labels[j]} đến ${labels[j + 1]}: ${d[j] > 0 ? 'tăng' : 'giảm'} ${f(Math.abs(d[j]))} ${unit}`], ['Xu hướng', !down ? 'Không giảm lần nào: tăng dần.' : !up ? 'Không tăng lần nào: giảm dần.' : 'Lúc tăng, lúc giảm.']],
        note: 'Đoạn màu xanh là tăng (hoặc giữ nguyên), màu đỏ là giảm. Đoạn càng dốc thì thay đổi càng nhiều.' };
    },
    steps: ['Trước khi nối, đoán xem số liệu tăng hay giảm.', 'Bỏ chọn “Trục đứng bắt đầu từ 0”: đường trông khác thế nào? Số liệu có đổi không?', 'Kéo điểm để tạo biểu đồ “tăng đều”, “tăng rồi giảm”.'],
    ask: ['Phân biệt biểu đồ đoạn thẳng và biểu đồ quạt', 'Các bước vẽ biểu đồ đoạn thẳng'],
    quiz: [
      () => mcq('Theo dõi nhiệt độ trong một ngày, nên dùng biểu đồ nào?', ['Biểu đồ đoạn thẳng', 'Biểu đồ hình quạt tròn', 'Cả hai đều được', 'Không vẽ được biểu đồ'], 'Số liệu thay đổi theo thời gian.', 'Quạt tròn dùng cho các phần của một tổng thể.', { bo: 'nhiet' }),
      () => ({ q: 'Với dữ liệu nhiệt độ Hà Nội, từ 10h đến 12h nhiệt độ tăng bao nhiêu độ?', ans: 9, unit: '°C', hint: 'Lấy giá trị sau trừ giá trị trước.', sol: '34 − 25 = 9 °C.', set: { bo: 'nhiet', noi: 100 } })]
  },
  /* ================= Bài 20 ================= */
  {
    id: 'ti-le-thuc', group: G6, name: 'Hai lá cờ cùng tỉ lệ', ...ngang, play: null,
    lead: 'Hai hình chữ nhật có a : b = c : d thì đường chéo của chúng nằm trên một đường thẳng.',
    keo: 'Kéo góc lá cờ thứ hai (viền xanh) cho đến khi hai đường chéo trùng phương.',
    params: [P('a', 'Cờ đỏ: chiều rộng a', 1, 6, 2, 1, 'dm'), P('b', 'Cờ đỏ: chiều dài b', 1, 9, 3, 1, 'dm'), P('c', 'Cờ 2: chiều rộng c', 1, 8, 5, 1, 'dm'), P('d', 'Cờ 2: chiều dài d', 1, 12, 6, 1, 'dm'), CHK('cheo', 'Vẽ đường chéo', true)],
    draw(D, s, set) {
      const g = Bang(D), { a, b, c, d } = s, u = 1.3, ox = -8, oy = -4.6, ok = a * d === b * c;
      g.rect(ox, oy, b * u, a * u, 'red', 0.85);
      const cx = ox + b * u / 2, cy = oy + a * u / 2, r = Math.min(a, b) * u * 0.3, star = [...Array(10)].map((_, i) => { const t = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.4 : r; return g.at(cx + q * Math.cos(t), cy + q * Math.sin(t), 0.02); });
      for (let i = 0; i < 10; i++) D.paper([g.at(cx, cy, 0.02), star[i], star[(i + 1) % 10]], 'yellow');
      const P2 = [[ox, oy], [ox + d * u, oy], [ox + d * u, oy + c * u], [ox, oy + c * u]];
      P2.forEach((p, i) => g.line(...p, ...P2[(i + 1) % 4], 'teal', 0.09));
      if (s.cheo) { g.line(ox, oy, ox + b * u, oy + a * u, 'yellow', 0.07); g.dash(ox, oy, ox + d * u, oy + c * u, 'teal'); if (ok) g.line(ox, oy, ox + Math.max(b, d) * u, oy + Math.max(b, d) * a / b * u, 'ink', 0.03); }
      g.text(ox + b * u / 2, oy - 0.6, `b = ${b} dm`); g.text(ox - 1.3, oy + a * u / 2, `a = ${a} dm`);
      g.text(ox + d * u / 2, oy + c * u + 0.6, `cờ 2: ${c} × ${d}`);
      g.text(6.8, 2, `$\\dfrac{a}{b} = ${ps(a, b).replace('\\frac', '\\dfrac')}$`); g.text(6.8, 0, `$\\dfrac{c}{d} = ${ps(c, d).replace('\\frac', '\\dfrac')}$`); g.text(6.8, -2, ok ? 'Là tỉ lệ thức' : 'Chưa bằng nhau');
      g.grow(ox - 2.4, -5.6, 9, 6.4);
      D.handle(g.at(ox + d * u, oy + c * u, 0.05), 'wall', (x, y) => set({ d: within((x - ox) / u, 1, 12), c: within((y - oy) / u, 1, 8) }));
      return { rows: [['Tỉ số cờ đỏ', `$${a} : ${b} = ${ps(a, b)}$`, 'red'], ['Tỉ số cờ 2', `$${c} : ${d} = ${ps(c, d)}$`, 'teal'], ['Tích chéo', `$a \\cdot d = ${a * d}$, $b \\cdot c = ${b * c}$`]], note: ok ? `$\\frac{${a}}{${b}} = \\frac{${c}}{${d}}$ là tỉ lệ thức: hai lá cờ cùng hình dạng.` : 'Hai tích chéo khác nhau nên không lập được tỉ lệ thức.' };
    },
    steps: ['Giữ cờ đỏ 2 × 3, tìm mọi cỡ cờ thứ hai cùng tỉ lệ.', 'Với mỗi cỡ tìm được, tính hai tích chéo và nhận xét.', 'Quốc kì có chiều rộng bằng 2/3 chiều dài: cờ dài 9 m thì rộng bao nhiêu?'],
    ask: ['Tính chất của tỉ lệ thức là gì?', 'Từ 2 · 6 = 3 · 4 lập được những tỉ lệ thức nào?'],
    quiz: [
      () => { const k = ri(2, 4); return { q: `Tìm x: $\\frac{x}{${3 * k}} = \\frac{2}{3}$.`, ans: 2 * k, unit: '', hint: 'Nhân chéo: 3x bằng gì?', sol: `$x = \\frac{2 \\cdot ${3 * k}}{3} = ${2 * k}$.`, set: { a: 2, b: 3, c: Math.min(8, 2 * k), d: Math.min(12, 3 * k) } }; },
      () => mcq('Từ $a \\cdot d = b \\cdot c$ (các số khác 0) suy ra:', ['$\\frac{a}{b} = \\frac{c}{d}$', '$\\frac{a}{b} = \\frac{d}{c}$', '$\\frac{a}{c} = \\frac{d}{b}$', '$\\frac{a}{d} = \\frac{b}{c}$'], 'Chia hai vế cho bd.', 'Kiểm tra bằng cách nhân chéo lại.')]
  },
  /* ================= Bài 21 ================= */
  {
    id: 'day-ti-so', group: G6, name: 'Chia một tổng theo tỉ lệ', ...ngang, play: 'chia',
    lead: 'Chia đều thanh thành r₁ + r₂ + r₃ phần bằng nhau rồi gom cho ba người.',
    keo: 'Đổi tổng và ba số tỉ lệ; chạy mô phỏng để chia từng phần.',
    params: [P('T', 'Tổng cần chia', 12, 600, 450, 3, ''), P('r1', 'Số phần của x', 1, 9, 3, 1, ''), P('r2', 'Số phần của y', 1, 9, 5, 1, ''), P('r3', 'Số phần của z', 1, 9, 7, 1, ''), PC('chia', 'Chia từng phần', 100)],
    draw(D, s) {
      const g = Bang(D), r = [s.r1, s.r2, s.r3], sum = r[0] + r[1] + r[2], w = 18 / sum, shown = Math.floor(s.chia / 100 * sum + 1e-6), unit = s.T / sum, f = x => String(+x.toFixed(2)).replace('.', ',');
      g.rect(-9, 2.4, 18, 1.2, 'paper'); g.text(0, 4.4, `Tổng: ${s.T}`);
      for (let i = 1; i < sum; i++) g.thin(-9 + i * w, 2.4, -9 + i * w, 3.6);
      let at = 0;
      r.forEach((n, j) => {
        const x0 = -9 + at * w, got = Math.max(0, Math.min(n, shown - at)), y = -0.6;
        for (let i = 0; i < got; i++) { g.rect(x0 + i * w, 2.4, w, 1.2, MAU[j], 0.9, null); g.rect(x0 + i * w, y - 0.6, w * 0.92, 1.2, MAU[j], 0.9); }
        g.line(x0 + 0.08, 1.9, x0 + n * w - 0.08, 1.9, 'ink'); g.line(x0 + 0.08, 1.9, x0 + 0.08, 2.15, 'ink'); g.line(x0 + n * w - 0.08, 1.9, x0 + n * w - 0.08, 2.15, 'ink');
        g.text(x0 + n * w / 2, 1.3, `${'xyz'[j]}: ${n} phần`);
        if (got === n) g.text(x0 + n * w / 2, y - 1.4, `$${'xyz'[j]} = ${so(n * unit, 2)}$`);
        at += n;
      });
      g.text(0, -3.4, `$\\frac{x}{${r[0]}} = \\frac{y}{${r[1]}} = \\frac{z}{${r[2]}} = \\frac{x+y+z}{${sum}} = ${so(unit, 2)}$`);
      g.grow(-10, -4.4, 10, 5);
      return { rows: [['Tổng số phần', `${r[0]} + ${r[1]} + ${r[2]} = ${sum}`], ['Một phần', `${s.T} : ${sum} = ${f(unit)}`, 'teal'], ...r.map((n, j) => [`${'xyz'[j]}`, `${n} · ${f(unit)} = ${f(n * unit)}`, MAU[j]])], note: 'Mỗi phần bằng nhau nên x : y : z đúng bằng tỉ lệ đã cho, và tổng không đổi.' };
    },
    steps: ['Ba nhà hảo tâm góp 450 triệu theo tỉ lệ 3 : 5 : 7: đoán rồi kiểm tra.', 'Đổi tỉ lệ thành 1 : 1 : 1, rồi 2 : 4 : 6. So sánh với 1 : 2 : 3.', 'Viết dãy tỉ số bằng nhau tương ứng với hình.'],
    ask: ['Tính chất của dãy tỉ số bằng nhau', '“x, y, z tỉ lệ với 3, 5, 7” nghĩa là gì?'],
    quiz: [
      () => { const k = ri(2, 9); return { q: `Chia ${10 * k} quyển vở cho hai bạn theo tỉ lệ 2 : 3. Bạn được nhiều hơn nhận mấy quyển?`, ans: 6 * k, unit: 'quyển', hint: 'Có 5 phần bằng nhau.', sol: `Một phần ${2 * k} quyển, 3 phần là ${6 * k} quyển.` }; },
      () => { const k = ri(2, 8); return { q: `$\\frac{x}{3} = \\frac{y}{5}$ và $x + y = ${8 * k}$. Tìm x.`, ans: 3 * k, unit: '', hint: 'Cộng tử với tử, mẫu với mẫu.', sol: `$\\frac{x+y}{8} = ${k}$ nên x = ${3 * k}.` }; }]
  },
  /* ================= Bài 22 ================= */
  {
    id: 'ti-le-thuan', group: G6, name: 'Xe chạy đều: tỉ lệ thuận', ...ngang, play: 't',
    lead: 'Vận tốc không đổi thì quãng đường tỉ lệ thuận với thời gian.',
    keo: 'Kéo xe trên đường hoặc chạy mô phỏng; đổi vận tốc và quan sát đồ thị.',
    params: [P('k', 'Vận tốc k', 10, 80, 60, 5, 'km/h'), P('t', 'Thời gian t', 0, 5, 2, 0.1, 'h')],
    draw(D, s, set) {
      const g = Bang(D), { k, t } = s, d = k * t, f = x => String(+x.toFixed(2)).replace('.', ',');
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
      return { rows: [['Công thức', `$s = ${k}t$`, 'teal'], ['Tại t', `s = ${k} · ${f(t)} = ${f(d)} km`, 'red'], ['Tỉ số s : t', t ? `${f(d)} : ${f(t)} = ${k}` : 'Chưa tính được khi t = 0'], ['t = 1; 2; 3 h', `s = ${k}; ${2 * k}; ${3 * k} km`]], note: 'Thời gian tăng bao nhiêu lần thì quãng đường tăng bấy nhiêu lần; tỉ số s : t luôn bằng hệ số tỉ lệ k.' };
    },
    steps: ['Lập bảng t = 1; 2; 3; 4 và s. Tính các tỉ số s : t.', 'Gấp đôi thời gian thì quãng đường thế nào? Kiểm tra bằng hình.', 'Đổi vận tốc: đồ thị dốc hơn hay thoải hơn?'],
    ask: ['Hai đại lượng tỉ lệ thuận có tính chất gì?', 'Ví dụ hai đại lượng cùng tăng nhưng không tỉ lệ thuận'],
    quiz: [
      () => { const k = pick([40, 50, 60]), t = ri(2, 5); return { q: `Xe đi đều ${k} km/h. Sau ${t} giờ đi được bao nhiêu km?`, ans: k * t, unit: 'km', hint: 's = k · t.', sol: `s = ${k} · ${t} = ${k * t} km.`, set: { k, t } }; },
      () => { const k = ri(2, 9), x = ri(2, 6); return { q: `y tỉ lệ thuận với x; khi x = ${x} thì y = ${k * x}. Hệ số tỉ lệ là bao nhiêu?`, ans: k, unit: '', hint: 'k = y : x.', sol: `k = ${k * x} : ${x} = ${k}.` }; }]
  },
  /* ================= Bài 23 ================= */
  {
    id: 'ti-le-nghich', group: G6, name: 'Cùng diện tích: tỉ lệ nghịch', ...ngang, play: null,
    lead: 'Giữ diện tích không đổi: chiều rộng tăng thì chiều cao phải giảm.',
    keo: 'Kéo góc hình chữ nhật chạy theo đường cong.',
    params: [P('a', 'Diện tích không đổi a', 12, 36, 24, 6, 'ô'), P('x', 'Chiều rộng x', 3, 12, 4, 0.5, '')],
    draw(D, s, set) {
      const g = Bang(D), { a, x } = s, y = a / x, u = 0.85, ox = -8, oy = -5, f = v => String(+v.toFixed(2)).replace('.', ',');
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
      return { rows: [['Chiều rộng x', f(x), 'teal'], ['Chiều cao y', `${a} : ${f(x)} ${Number.isInteger(y * 100) ? '=' : '≈'} ${f(y)}`], ['Tích x · y', `${a}`, 'yellow'], ['Khi x gấp đôi', `x = ${f(2 * x)} thì y = ${f(a / (2 * x))}`]], note: 'x tăng bao nhiêu lần thì y giảm bấy nhiêu lần; tích x · y không đổi.' };
    },
    steps: ['Tìm mọi hình chữ nhật có cạnh là số tự nhiên với diện tích 24 ô.', 'So sánh tỉ số x₁ : x₂ với y₁ : y₂.', 'Bài toán 4 thợ xây 9 ngày: đại lượng nào đóng vai x, y, a?'],
    ask: ['Phân biệt tỉ lệ thuận và tỉ lệ nghịch', 'Chia theo tỉ lệ nghịch với 4, 6, 8 làm thế nào?'],
    quiz: [
      () => { const [n, d, m] = pick([[4, 9, 6], [12, 5, 10], [8, 6, 16], [15, 4, 6]]); return { q: `${n} thợ xây xong bức tường trong ${d} ngày. ${m} thợ (cùng năng suất) xây trong mấy ngày?`, ans: n * d / m, unit: 'ngày', hint: 'Số thợ và số ngày tỉ lệ nghịch.', sol: `${n} · ${d} : ${m} = ${n * d / m} ngày.` }; },
      () => { const x = pick([3, 4, 6, 8, 12]); return { q: `Hình chữ nhật diện tích 24 ô, chiều rộng ${x} ô. Chiều cao mấy ô?`, ans: 24 / x, unit: 'ô', hint: 'x · y = 24.', sol: `y = 24 : ${x} = ${24 / x}.`, set: { a: 24, x } }; }]
  });
}
