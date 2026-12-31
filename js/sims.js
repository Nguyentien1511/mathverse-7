/* 13 mô hình. Mỗi mô hình: params (điều khiển), draw(D, s) vẽ và trả về {rows, note}, quiz[] sinh bài tập. */
const n1 = (x, d = 2) => String(+(+x).toFixed(d)).replace('.', ',');
const cm = x => n1(x) + ' cm', cm2 = x => n1(x) + ' cm²', cm3 = x => n1(x) + ' cm³', dg = x => Math.round(x) + '°';
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[ri(0, a.length - 1)];
const P = (k, label, min, max, v, step = 1, unit = 'cm', more = {}) => ({ k, label, min, max, v, step, unit, ...more });
const PC = (k, label, v = 0, more = {}) => P(k, label, 0, 100, v, 1, '%', more);
const SEL = (k, label, opts, v, more = {}) => ({ k, label, opts, v, ...more });
const CHK = (k, label, v, more = {}) => ({ k, label, check: true, v, ...more });
const X = () => V(1, 0, 0), Y = () => V(0, 1, 0), N = () => V(0, 0, -1); // N: chiều "lên" của tờ giấy
const mcq = (q, opts, sol, hint, set) => { const a = opts[0], o = [...opts].sort(() => Math.random() - 0.5); return { q, opts: o, ans: o.indexOf(a), sol, hint, set }; };

/* Tô màu mặt: đáy một màu và mặt bên một màu; mỗi mặt một màu; hoặc tự chạm để tô. */
const MAU_TO = ['white', 'red', 'yellow', 'blue', 'green', 'purple', 'pink'];
const mauMat = (s, i, day) => s.to === 'tu' ? MAU_TO[s['m' + i] || 0] : s.to === 'tung' ? ['blue', 'green', 'purple', 'red', 'yellow', 'pink'][i] : day ? 'yellow' : 'blue';
/** Hình lăng trụ đứng với đáy là đa giác lồi pts (ngược chiều kim đồng hồ), có khai triển và đổ nước. */
function prism(D, s, pts, names, dims, set) {
  const h = s.h, t = s.mo / 100, see = s.to !== 'tu' && s.xuyen && (t < 0.02 && (s.nuoc > 0 || s.dac) ? 0.14 : 0.6), n = pts.length;
  /* Chế độ tự tô: chạm vào mặt để đổi màu, kéo trên mặt vẫn xoay hình như thường. */
  const toMat = (f, i) => {
    if (s.to !== 'tu' || !set) return;
    D.grab(null, f, () => { const { az, el } = D.goal; return { refit: false, move: g => { D.goal.az = az - g.dx * 0.008; D.goal.el = Math.max(0.06, Math.min(1.569, el + g.dy * 0.008)); D.dirty = true; }, tap: () => set({ ['m' + i]: ((s['m' + i] || 0) + 1) % MAU_TO.length }) }; });
    D.grabs.at(-1).gan = true;
  };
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
  const tuGiac = []; // các mặt có 4 đỉnh: mỗi mặt 2 đường chéo
  walls.forEach(([p, r], k) => {
    const f = [W(...p, y0), W(...r, y0), W(...r, y0 + h), W(...p, y0 + h)]; D.face(f, mauMat(s, k, false), see); toMat(f, k);
    f.forEach((v, i) => D.edge(v, f[(i + 1) % 4], see)); tuGiac.push(f);
  });
  const th = t * Math.PI / 2, lid = up => loc.map(([u, v]) => W(u, v * Math.cos(th), (up ? y0 + h : y0) + (up ? 1 : -1) * v * Math.sin(th)));
  const bot = lid(false), top = lid(true);
  [bot, top].forEach((b, k) => { D.face(b, mauMat(s, 4 + k, true), see === 0.6 ? 0.85 : see); toMat(b, 4 + k); b.forEach((v, i) => D.edge(v, b[(i + 1) % n], see)); });
  if (n === 4) tuGiac.push(bot, top);
  const mauMatCheo = n === 3 ? 'red' : 'ink';
  if (s.cheomat) tuGiac.forEach(f => [[f[0], f[2]], [f[1], f[3]]].forEach(([p, q]) => { D.line(p, q, mauMatCheo, n === 3 ? 0.034 : 0.026); if (see) D.dash(p, q, mauMatCheo, n === 3 ? 0.032 : 0.024, true); }));
  /* Đường chéo của hình nằm bên trong nên luôn vẽ cả nét đứt cho phần bị che: AC′, BD′, CA′, DB′. */
  if (s.cheo && n === 4 && t < 0.02) MAU_CHEO.forEach((mau, i) => { const p = bot[i], q = top[(i + 2) % 4]; D.line(p, q, mau, 0.05); D.dash(p, q, mau, 0.055, true); });
  const c = bot.reduce((m, p) => m.add(p), V(0, 0, 0)).divideScalar(n);
  if (t < 0.02) names.forEach((nm, i) => { const o = toward(bot[i], c, -0.45); D.label(o, nm, 'pt'); D.label(o.clone().setY(y0 + h + 0.35), nm + '′', 'pt'); D.grow(o.clone().setY(y0 - 0.45), o.clone().setY(y0 + h + 0.6)); });
  dims.forEach(([i, text]) => {
    const [p, r] = walls[i], A = W(...p, y0), B = W(...r, y0), o = mid(A, B);
    if (t < 0.02) { const k = o.clone().sub(c).setY(0).normalize().multiplyScalar(0.75); D.label(o.add(k), text, 'dim'); } else D.label(o.setY(y0 + h * 0.18), text, 'dim');
  });
  if (s.dc !== false) { const [p, r] = walls[0], o = W(...r, y0 + h / 2); if (t < 0.02) o.x += 0.35; D.label(o, s.ten ? 'cao h = ' + cm(h) : 'h = ' + cm(h), 'dim'); }
  if (t < 0.02 && s.nuoc > 0) D.solid(loc.map(([u, v]) => { const m = W(u, v, y0 + 0.02); return m.lerp(c.clone().setY(m.y), 0.02); }), (h - 0.05) * s.nuoc / 100, 'teal');
  D.net = t > 0.02;
  return { t, W, y0, bot, top };
}
const MAU_CHEO = ['red', 'purple', 'green', 'pink'];
const GOC_CHEO = [-0.24, 0.57]; // góc nhìn gần như hình vẽ trong sách: bốn đường chéo tách nhau và không đường nào bị co ngắn
/** Công tắc đường chéo: trong bảng bên phải và hai nút ở cạnh trái. Lăng trụ tam giác không có đường chéo của hình. */
const cheoParams = (khoi, mat) => [...(khoi ? [CHK('cheo', 'Hiện đường chéo của hình', true, { dock: true })] : []), CHK('cheomat', 'Hiện đường chéo các mặt', mat, { dock: true })];
const cheoDock = (D, s, set, list) => D.dock('left', { title: 'Đường chéo', tone: 'gon', items: list.map(([k, label, aria]) => ({ icon: k, label, aria, pressed: s[k], tap: () => set({ [k]: !s[k] }) })) });
const CHEO_KHOI = [['cheo', 'Hình', 'Đường chéo của hình'], ['cheomat', 'Mặt', 'Đường chéo các mặt']];
/** Dòng ghi trong bảng số đo và lời giải thích dưới hình (n: số cạnh của đáy). */
const cheoRow = n => n === 4 ? ['Đường chéo của hình', '4 đường: AC′, BD′, CA′, DB′'] : ['Đường chéo các mặt bên', '3 mặt, mỗi mặt 2 đường: 6 đường'];
const cheoNote = (s, n) => s.to !== 'day' || s.mo > 98 || (s.nuoc > 0 && s.mo < 2) ? null
  : n === 3 ? (s.cheomat ? 'Lăng trụ đứng tam giác không có đường chéo của hình. Mỗi mặt bên là hình chữ nhật, có 2 đường chéo.' : null)
  : s.cheo && s.mo < 2 ? 'Đường chéo của hình nối hai đỉnh không cùng thuộc một mặt: AC′, BD′, CA′, DB′.'
  : s.cheomat ? 'Mỗi mặt có 2 đường chéo, 6 mặt có 12 đường chéo mặt.' : null;
const toParams = [SEL('to', 'Tô màu mặt', { day: 'Đáy và mặt bên', tung: 'Mỗi mặt một màu', tu: 'Tự tô (chạm vào mặt)' }, 'day'),
  ...[0, 1, 2, 3, 4, 5].map(i => ({ k: 'm' + i, v: 0, min: 0, max: 6, hidden: true, label: `Màu mặt ${i + 1}` }))];
const toNote = s => s.to === 'tu' ? 'Chạm vào một mặt để tô màu, chạm tiếp để đổi màu.' : s.to === 'tung' ? 'Mỗi mặt một màu: đếm xem hình có mấy mặt. Chạm nút Mở bên phải để trải ra.' : 'Mặt đáy màu vàng, mặt bên màu xanh. Chạm nút Mở bên phải để trải các mặt ra.';
const solidParams = more => [...toParams, P('h', 'Chiều cao h', 2, 9, 5), ...more, PC('mo', 'Khai triển hình'), PC('nuoc', 'Rót nước vào hình', 0, { if: s => s.mo < 2 }), CHK('xuyen', 'Nhìn xuyên thấu', true), CHK('dd', 'Hiện cạnh đáy', true, { dock: true }), CHK('dc', 'Hiện chiều cao', true, { dock: true })];
const solidRows = (C, S, h, s) => [
  ['Chu vi đáy', `C = ${cm(C)}`], ['Diện tích đáy', `S = ${cm2(S)}`],
  ['Diện tích xung quanh', `C · h = ${n1(C)} · ${n1(h)} = ${cm2(C * h)}`, 'blue'],
  ['Diện tích toàn phần', `${n1(C * h)} + 2 · ${n1(S)} = ${cm2(C * h + 2 * S)}`],
  ['Thể tích', `S · h = ${n1(S)} · ${n1(h)} = ${cm3(S * h)}`, 'yellow'],
  ...(s.nuoc > 0 && s.mo < 2 ? [['Nước đã rót', cm3(S * h * s.nuoc / 100), 'teal']] : [])];
const solidNote = (s, C) => s.mo > 98 ? `Các mặt bên ghép thành một hình chữ nhật: một cạnh là chu vi đáy (${cm(C)}), cạnh kia là chiều cao (${cm(s.h)}).`
  : s.nuoc > 0 && s.mo < 2 ? `Mực nước cao ${cm(s.h * s.nuoc / 100)}. Thể tích nước bằng diện tích đáy nhân với mực nước.` : toNote(s);

/* Tam giác kéo được trên giấy ô li */
const TRI = { ax: -1, ay: 3.5, bx: -5, by: -2.5, cx: 4.5, cy: -2.5 };
const triShapes = { nhon: TRI, vuong: { ax: -4, ay: 3.5, bx: -4, by: -2.5, cx: 4, cy: -2.5 }, tu: { ax: -4.5, ay: 2.5, bx: -2, by: -2, cx: 6, cy: -2 }, can: { ax: 0, ay: 3.5, bx: -4, by: -2.5, cx: 4, cy: -2.5 }, deu: { ax: 0, ay: 4.2, bx: -4, by: -2.73, cx: 4, cy: -2.73 } };
/** Toạ độ tam giác có góc A, B cho trước (độ), vừa trang giấy. */
const triBy = (A, B) => { const C = 180 - A - B, sn = x => Math.sin(x * RAD), h1 = sn(B) * sn(C) / sn(A), k = Math.min(9, 6.5 / h1), h = k * h1, x = k * sn(C) / sn(A) * Math.cos(B * RAD); return { dang: 'tuy', ax: x - k / 2, ay: h / 2, bx: -k / 2, by: -h / 2, cx: k / 2, cy: -h / 2 }; };
const triParams = [SEL('dang', 'Dạng tam giác', { nhon: 'Nhọn', vuong: 'Vuông', tu: 'Tù', can: 'Cân', deu: 'Đều', tuy: 'Tự kéo' }, 'nhon', { apply: s => triShapes[s.dang] && Object.assign(s, triShapes[s.dang]) }),
  ...Object.entries(TRI).map(([k, v]) => ({ k, v, hidden: true, min: -9, max: 9, label: `Toạ độ ${k[1] === 'x' ? 'ngang' : 'dọc'} của đỉnh ${k[0].toUpperCase()}` }))];
const triPts = (s, h = 0) => ['a', 'b', 'c'].map(k => fl(s[k + 'x'], s[k + 'y'], h));
const triHandles = (D, s, set) => ['a', 'b', 'c'].forEach(k => D.handle(fl(s[k + 'x'], s[k + 'y'], 0.05), 'floor', (x, y) => {
  const n = { ...s, [k + 'x']: Math.max(-9, Math.min(9, Math.round(x * 4) / 4)), [k + 'y']: Math.max(-7, Math.min(7, Math.round(y * 4) / 4)) };
  const area = Math.abs((n.bx - n.ax) * (n.cy - n.ay) - (n.cx - n.ax) * (n.by - n.ay)); if (area > 8) set({ ...n, dang: 'tuy' });
}));
const angAt = (o, a, b) => a.clone().sub(o).angleTo(b.clone().sub(o)) / RAD;
const outward = (p, c, d = 0.55) => toward(p, c, -d);

/* ---- Kéo thả ---- */
const within = (v, lo, hi, step = 1) => +(Math.round(Math.max(lo, Math.min(hi, v)) / step) * step).toFixed(3);
const turnOf = (q, o) => Math.atan2(q.y - o.y, q.x - o.x) / RAD, wrap = a => ((a % 360) + 540) % 360 - 180;
const centre = pts => pts.reduce((m, p) => m.add(p), V(0, 0, 0)).divideScalar(pts.length);
/* Giá trị ẩn chỉ dùng khi đang kéo thả. */
const TEMP = (k, v, min = -360, max = 360) => ({ k, v, min, max, hidden: true, tam: true });
/** Các đỉnh của hình quạt, để nắm cả mảnh góc. */
const sector = (o, a, b, r) => [o.clone(), ...Array.from({ length: 9 }, (_, i) => o.clone().addScaledVector(fl(Math.cos((a + (b - a) * i / 8) * RAD), Math.sin((a + (b - a) * i / 8) * RAD)), r))];
/** Chạm vào nút xoay, lật, gấp: giá trị key chạy dần đến to (làm tròn theo step), xong thì gọi done. */
const glide = (s, set, key, to, step = 1, ms = 600, done) => {
  const from = s[key], t0 = performance.now();
  const tick = now => { const u = Math.min(1, (now - t0) / ms); set({ [key]: +(Math.round((from + (to - from) * u) / step) * step).toFixed(3) }); if (u < 1) requestAnimationFrame(tick); else done?.(); };
  requestAnimationFrame(tick);
};
/** Chấm đỏ đổi một kích thước: kéo được d đơn vị thì giá trị thêm k·d. */
/** Nắm tờ giấy để gấp qua đường gấp: on là điểm trên đường gấp, n chỉ về phía tờ giấy lúc chưa gấp, h là khoảng cách từ chỗ nắm đến đường gấp. */
const foldGrab = (D, s, set, poly, on, n, h) => {
  const toggle = () => glide(s, set, 'gap', s.gap > 50 ? 0 : 100, 1, 900, () => D.ondrop?.(true)), settle = () => set({ gap: s.gap > 80 ? 100 : s.gap < 20 ? 0 : s.gap });
  D.dock('right', { items: [{ icon: 'fold', label: 'Gấp', refit: true, tap: toggle, drag: () => { const v0 = s.gap; return { move: (dx, dy) => set({ gap: within(v0 + (dx - dy) * 0.6, 0, 100) }), drop: settle }; } }] });
  D.grab(null, poly, () => {
  const a = D.screen(on), b = D.screen(on.clone().add(n)), vx = b.x - a.x, vy = b.y - a.y, c0 = Math.cos(s.gap / 100 * Math.PI);
  return {
    move: g => set({ gap: Math.round(Math.acos(Math.max(-1, Math.min(1, c0 + (g.dx * vx + g.dy * vy) / (vx * vx + vy * vy || 1) / Math.max(0.4, h)))) / Math.PI * 100) }),
    drop: settle,
    tap: toggle
  };
});
};
/** Kéo mảnh từ điểm from đến điểm to (toạ độ trên mặt bàn); giá trị key chạy từ 0 đến 100. */
const slideGrab = (D, s, set, at, poly, key, from, to, snap) => D.grab(at, poly, g0 => {
  const q0 = g0.floor(0.05), v0 = s[key], dx = to.x - from.x, dy = to.y - from.y, L = dx * dx + dy * dy || 1;
  return {
    move: g => { const q = g.floor(0.05); if (q0 && q) set({ [key]: within(v0 + ((q.x - q0.x) * dx + (q.y - q0.y) * dy) / L * 100, 0, 100) }); },
    drop: () => set({ [key]: snap(s[key]) })
  };
});
/** Nút Mở/Gấp ở cạnh phải: chạm là mở hẳn hoặc gấp lại, kéo xuống để mở từ từ. */
/** Kéo nút Xoay: sang phải hay lên thì giá trị tăng, k đơn vị cho mỗi điểm ảnh. */
const turnBy = (s, set, key, k, min, max, step = 1) => () => { const v0 = s[key]; return { move: (dx, dy) => set({ [key]: within(v0 + (dx - dy) * k, min, max, step) }) }; };
const lidDock = (D, s, set, goc = [-0.55, 0.5]) => D.dock('right', { items: [{
  icon: 'fold', label: s.mo > 50 ? 'Gấp' : 'Mở', refit: true,
  /* Mở thì quay mặt khai triển ra trước, gấp lại thì về góc nhìn phối cảnh. */
  tap: () => { const open = s.mo <= 50; D.look(...(open ? [-0.08, 0.22] : goc)); glide(s, set, 'mo', open ? 100 : 0, 1, 1200, () => D.ondrop?.(true)); },
  drag: () => { if (s.mo <= 50) D.look(-0.08, 0.22); const v0 = s.mo; return { move: (dx, dy) => set({ mo: within(v0 + dy / 1.6, 0, 100) }), drop: () => set({ mo: s.mo > 80 ? 100 : s.mo < 20 ? 0 : s.mo }) }; }
}] });
/** Nhóm nút ẩn, hiện số đo ở cạnh trái. list: [[khoá, nhãn]]. */
const sizeDock = (D, s, set, list) => D.dock('left', { title: 'Số đo', items: list.map(([k, label]) => ({ icon: 'ruler', label, pressed: s[k], tap: () => set({ [k]: !s[k] }) })) });

/** Nút giảm, tăng từng kích thước, đặt ở cạnh phải khung thay cho chấm kéo trên hình. list: [[khoá, nhãn, [nhỏ nhất, lớn nhất, bước]]]. */
const stepDock = (D, s, set, list) => D.dock('right', { cols: true, items: list.flatMap(([k, label, [lo, hi, step]]) => [['minus', -1, 'Giảm '], ['plus', 1, 'Tăng ']].map(([icon, way, verb]) => ({ icon, label: '', head: way < 0 ? label : '', aria: verb + label, tap: () => set({ [k]: within(s[k] + way * step, lo, hi, step) }) }))) });

const SIMS = [
  /* ================= HÌNH KHỐI ================= */
  {
    id: 'hinh-hop', group: 'Hình khối trong thực tiễn', name: 'Hình hộp chữ nhật', cam: GOC_CHEO, iso: GOC_CHEO, play: 'mo',
    lead: 'Đổi chiều dài, chiều rộng, chiều cao rồi trải hình để hiểu diện tích và thể tích.',
    keo: 'Nút hai bên: tăng giảm kích thước, mở hộp, ẩn hiện chiều dài, rộng, cao.',
    params: [P('a', 'Chiều dài a', 1, 8, 5), P('b', 'Chiều rộng b', 1, 8, 3), P('h', 'Chiều cao h', 1, 8, 4), ...toParams, PC('mo', 'Khai triển hình'), PC('nuoc', 'Rót nước vào hình', 0, { if: s => s.mo < 2 }), CHK('xuyen', 'Nhìn xuyên thấu', true), CHK('dd', 'Hiện chiều dài', true, { dock: true }), CHK('dr', 'Hiện chiều rộng', true, { dock: true }), CHK('dc', 'Hiện chiều cao', true, { dock: true }), ...cheoParams(true, false)],
    draw(D, s, set) {
      const { a, b, h } = s;
      const dims = [s.dd && [0, 'dài a = ' + cm(a)], s.dr && [1, 'rộng b = ' + cm(b)]].filter(Boolean);
      const { t, bot, top } = prism(D, { ...s, ten: true }, [[0, 0], [a, 0], [a, b], [0, b]], ['A', 'B', 'C', 'D'], dims, set);
      sizeDock(D, s, set, [['dd', 'Dài'], ['dr', 'Rộng'], ['dc', 'Cao']]);
      cheoDock(D, s, set, CHEO_KHOI);
      /* Cạnh đang đo được tô đậm cho dễ chỉ: dài đỏ, rộng lục, cao vàng. */
      if (t < 0.02) [[s.dd, bot[0], bot[1], 'red'], [s.dr, bot[1], bot[2], 'green'], [s.dc, bot[1], top[1], 'yellow']].forEach(([on, p, q, c]) => on && D.line(p, q, c, 0.1));
      lidDock(D, s, set, GOC_CHEO);
      stepDock(D, s, set, [['a', 'Dài', [1, 8, 1]], ['b', 'Rộng', [1, 8, 1]], ['h', 'Cao', [1, 8, 1]]]);
      const cube = a === b && b === h;
      return { rows: [...solidRows(2 * (a + b), a * b, h, s), cheoRow(4)], note: cube ? `Ba kích thước bằng nhau: đây là hình lập phương cạnh ${cm(a)}.` : cheoNote(s, 4) || solidNote(s, 2 * (a + b)) };
    },
    steps: ['Đếm số mặt, số đỉnh, số cạnh và số đường chéo của hình hộp chữ nhật.', 'Tăng chiều cao thêm 1 cm: thể tích tăng thêm bao nhiêu? Vì sao?', 'Khai triển hình, tìm hình chữ nhật tạo bởi bốn mặt bên và giải thích vì sao Sxq = 2(a + b)·h.'],
    ask: ['Vì sao thể tích bằng tích ba kích thước?', 'Tăng gấp đôi mọi kích thước thì thể tích tăng mấy lần?'],
    quiz: [
      () => { const a = ri(3, 8), b = ri(2, 6), h = ri(2, 7); return { q: `Một bể cá hình hộp chữ nhật có dài ${a} dm, rộng ${b} dm, cao ${h} dm. Thể tích bể là bao nhiêu dm³?`, ans: a * b * h, unit: 'dm³', hint: 'V = dài · rộng · cao.', sol: `V = ${a} · ${b} · ${h} = ${a * b * h} dm³.`, set: { a, b, h, mo: 0, nuoc: 100 } }; },
      () => { const a = ri(3, 8), b = ri(2, 6), h = ri(2, 7); return { q: `Hộp quà dài ${a} cm, rộng ${b} cm, cao ${h} cm. Tính diện tích xung quanh (cm²).`, ans: 2 * (a + b) * h, unit: 'cm²', hint: 'Bốn mặt bên trải ra thành hình chữ nhật có một cạnh là chu vi đáy.', sol: `Sxq = 2 · (${a} + ${b}) · ${h} = ${2 * (a + b) * h} cm².`, set: { a, b, h, mo: 100 } }; },
      () => mcq('Hình hộp chữ nhật có bao nhiêu cạnh?', ['12 cạnh', '8 cạnh', '6 cạnh', '10 cạnh'], '4 cạnh ở mỗi đáy và 4 cạnh bên: 4 + 4 + 4 = 12.', 'Đếm cạnh của từng đáy, rồi đếm cạnh bên.', { mo: 0, nuoc: 0 })]
  },
  {
    id: 'hinh-lap-phuong', group: 'Hình khối trong thực tiễn', name: 'Hình lập phương', cam: GOC_CHEO, iso: GOC_CHEO, play: 'mo',
    lead: 'Sáu mặt là sáu hình vuông bằng nhau, mọi cạnh dài như nhau.',
    keo: 'Nút hai bên: tăng giảm cạnh, mở hộp, ẩn hiện số đo cạnh.',
    params: [P('a', 'Cạnh a', 1, 8, 4), ...toParams, PC('mo', 'Khai triển hình'), PC('nuoc', 'Rót nước vào hình', 0, { if: s => s.mo < 2 }), CHK('xuyen', 'Nhìn xuyên thấu', true), CHK('dd', 'Hiện số đo cạnh', true, { dock: true }), ...cheoParams(true, false)],
    draw(D, s, set) {
      const a = s.a;
      const { t, bot, top } = prism(D, { ...s, h: a, dc: false }, [[0, 0], [a, 0], [a, a], [0, a]], ['A', 'B', 'C', 'D'], s.dd ? [[0, 'cạnh a = ' + cm(a)]] : [], set);
      sizeDock(D, s, set, [['dd', 'Cạnh']]);
      cheoDock(D, s, set, CHEO_KHOI);
      /* Ba cạnh chung một đỉnh tô cùng một màu: dài, rộng, cao bằng nhau. */
      if (t < 0.02 && s.dd) [[bot[0], bot[1]], [bot[1], bot[2]], [bot[1], top[1]]].forEach(([p, q]) => D.line(p, q, 'red', 0.1));
      lidDock(D, s, set, GOC_CHEO);
      stepDock(D, s, set, [['a', 'Cạnh', [1, 8, 1]]]);
      return { rows: [['Diện tích một mặt', `a² = ${cm2(a * a)}`], ['Diện tích xung quanh', `4 · a² = 4 · ${n1(a * a)} = ${cm2(4 * a * a)}`, 'blue'], ['Diện tích toàn phần', `6 · a² = 6 · ${n1(a * a)} = ${cm2(6 * a * a)}`],
        ['Thể tích', `a³ = ${n1(a)} · ${n1(a)} · ${n1(a)} = ${cm3(a * a * a)}`, 'yellow'], ...(s.nuoc > 0 && s.mo < 2 ? [['Nước đã rót', cm3(a * a * a * s.nuoc / 100), 'teal']] : []), cheoRow(4)],
        note: s.mo > 98 ? `Hình khai triển gồm 6 hình vuông bằng nhau cạnh ${cm(a)}.` : s.nuoc > 0 && s.mo < 2 ? `Mực nước cao ${cm(a * s.nuoc / 100)}. Thể tích nước bằng diện tích đáy nhân với mực nước.` : cheoNote(s, 4) || toNote(s) };
    },
    steps: ['Đếm số mặt, số đỉnh, số cạnh và số đường chéo của hình lập phương.', 'Khai triển hình, chỉ ra sáu hình vuông và giải thích vì sao Stp = 6a².', 'Tăng cạnh lên gấp đôi: thể tích tăng mấy lần?'],
    ask: ['Hình lập phương có phải là hình hộp chữ nhật không?', 'Cạnh tăng gấp đôi thì diện tích toàn phần tăng mấy lần?'],
    quiz: [
      () => { const a = ri(2, 8); return { q: `Hình lập phương cạnh ${a} cm. Tính thể tích (cm³).`, ans: a ** 3, unit: 'cm³', hint: 'V = a · a · a.', sol: `V = ${a}³ = ${a ** 3} cm³.`, set: { a, mo: 0, nuoc: 100 } }; },
      () => { const a = ri(2, 8); return { q: `Hình lập phương cạnh ${a} cm. Tính diện tích toàn phần (cm²).`, ans: 6 * a * a, unit: 'cm²', hint: 'Sáu mặt là sáu hình vuông bằng nhau.', sol: `Stp = 6 · ${a}² = ${6 * a * a} cm².`, set: { a, mo: 100 } }; },
      () => { const a = ri(2, 8); return { q: `Hình lập phương có diện tích một mặt là ${a * a} cm². Thể tích của nó là bao nhiêu cm³?`, ans: a ** 3, unit: 'cm³', hint: 'Tìm cạnh trước: số nào nhân với chính nó ra diện tích một mặt?', sol: `Cạnh bằng ${a} cm nên V = ${a}³ = ${a ** 3} cm³.`, set: { a, mo: 0 } }; }]
  },
  {
    id: 'lang-tru-tam-giac', group: 'Hình khối trong thực tiễn', name: 'Lăng trụ đứng tam giác', cam: [-0.5, 0.45], play: 'mo',
    lead: 'Lều trại, hộp bánh, miếng phô mai: hai đáy là tam giác bằng nhau, mặt bên là hình chữ nhật.',
    keo: 'Nút hai bên: tăng giảm kích thước, mở hộp, ẩn hiện số đo.',
    params: [SEL('day', 'Dạng đáy', { vuong: 'Tam giác vuông', can: 'Tam giác cân', deu: 'Tam giác đều' }, 'vuong'),
      P('a', 'Cạnh đáy AB', 2, 8, 4, 0.5), P('b', 'Chiều cao của đáy ứng với AB', 2, 8, 3, 0.5, 'cm', { if: s => s.day !== 'deu' }), ...solidParams([]), ...cheoParams(false, true)],
    draw(D, s, set) {
      const { a, h } = s, b = s.day === 'deu' ? a * Math.sqrt(3) / 2 : s.b, x = s.day === 'vuong' ? 0 : a / 2, AC = Math.hypot(x, b), BC = Math.hypot(a - x, b), C = a + AC + BC, S = a * b / 2;
      const { t, bot, top } = prism(D, s, [[0, 0], [a, 0], [x, b]], ['A', 'B', 'C'], s.dd ? [[0, cm(a)], [1, cm(BC)], [2, cm(AC)]] : [], set);
      sizeDock(D, s, set, [['dd', 'Đáy'], ['dc', 'Cao']]);
      cheoDock(D, s, set, [CHEO_KHOI[1]]);
      lidDock(D, s, set);
      stepDock(D, s, set, [['a', 'Đáy', [2, 8, 0.5]], ...(s.day !== 'deu' ? [['b', 'Cao đáy', [2, 8, 0.5]]] : []), ['h', 'Cao', [2, 9, 1]]]);
      return { rows: [...solidRows(C, S, h, s), cheoRow(3)], note: cheoNote(s, 3) || solidNote(s, C) };
    },
    steps: ['Hỏi: hình có mấy mặt, mấy cạnh, mấy đỉnh? Xoay hình để đếm.', 'Khai triển hết cỡ, chỉ ra hai đáy (vàng) và ba mặt bên (xanh).', 'Đổi dạng đáy, giữ nguyên chiều cao: đại lượng nào thay đổi, công thức nào vẫn đúng?'],
    ask: ['Cách phân biệt chiều cao lăng trụ với chiều cao của đáy?', 'Đặt mô hình thành một chiếc lều cao 2 đơn vị rồi tính thể tích giúp em'],
    quiz: [
      () => { const [a, b, c] = pick([[3, 4, 5], [6, 8, 10]].map(x => x)), h = ri(3, 9); return { q: `Lăng trụ đứng có đáy là tam giác vuông với ba cạnh ${a} cm, ${b} cm, ${c} cm; chiều cao ${h} cm. Tính diện tích xung quanh (cm²).`, ans: (a + b + c) * h, unit: 'cm²', hint: 'Sxq = chu vi đáy · chiều cao.', sol: `Sxq = (${a} + ${b} + ${c}) · ${h} = ${(a + b + c) * h} cm².`, set: { day: 'vuong', a, b, h, mo: 100 } }; },
      () => { const a = ri(2, 4) * 2, b = ri(3, 7), h = ri(3, 9); return { q: `Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông ${a} cm và ${b} cm, chiều cao ${h} cm. Tính thể tích (cm³).`, ans: a * b / 2 * h, unit: 'cm³', hint: 'Diện tích tam giác vuông bằng nửa tích hai cạnh góc vuông.', sol: `S = ${a} · ${b} : 2 = ${a * b / 2} cm²; V = ${a * b / 2} · ${h} = ${a * b / 2 * h} cm³.`, set: { day: 'vuong', a, b, h, mo: 0, nuoc: 100 } }; },
      () => mcq('Hình lăng trụ đứng tam giác có bao nhiêu cạnh?', ['9 cạnh', '6 cạnh', '12 cạnh', '5 cạnh'], '3 cạnh ở mỗi đáy và 3 cạnh bên: 3 + 3 + 3 = 9.', 'Đếm cạnh của từng đáy, rồi đếm cạnh bên.', { mo: 0, nuoc: 0 })]
  },
  {
    id: 'lang-tru-tu-giac', group: 'Hình khối trong thực tiễn', name: 'Lăng trụ đứng tứ giác', cam: GOC_CHEO, iso: GOC_CHEO, play: 'mo',
    lead: 'Đổi đáy thành hình thang, bình hành hoặc thoi để thấy công thức không đổi.',
    keo: 'Nút hai bên: tăng giảm kích thước, mở hộp, ẩn hiện số đo.',
    params: [SEL('day', 'Dạng đáy', { thang: 'Hình thang cân', binhhanh: 'Hình bình hành', thoi: 'Hình thoi' }, 'thang'),
      P('a', 'Đáy lớn / cạnh đáy / đường chéo 1', 4, 9, 7, 0.5), P('b', 'Đáy nhỏ / đường chéo 2', 2, 7, 4, 0.5, 'cm', { if: s => s.day !== 'binhhanh' }),
      P('hd', 'Chiều cao của đáy', 2, 6, 3, 0.5, 'cm', { if: s => s.day !== 'thoi' }), ...solidParams([]), ...cheoParams(true, false)],
    draw(D, s, set) {
      const { a, h } = s, b = s.b, d = s.hd; let pts, S;
      if (s.day === 'thang') { pts = [[0, 0], [a, 0], [(a + b) / 2, d], [(a - b) / 2, d]]; if (b > a) pts = [[0, 0], [a, 0], [a + (b - a) / 2, d], [-(b - a) / 2, d]]; S = (a + b) * d / 2; }
      else if (s.day === 'binhhanh') { pts = [[0, 0], [a, 0], [a + 1.5, d], [1.5, d]]; S = a * d; } else { pts = [[0, -b / 2], [a / 2, 0], [0, b / 2], [-a / 2, 0]]; S = a * b / 2; }
      const L = pts.map((p, i) => Math.hypot(p[0] - pts[(i + 1) % 4][0], p[1] - pts[(i + 1) % 4][1])), C = L.reduce((x, y) => x + y);
      const { t, bot, top } = prism(D, s, pts, ['A', 'B', 'C', 'D'], L.map((l, i) => [i, cm(l)]).filter(([i]) => s.dd && (s.mo > 2 || i < 2 || s.day === 'thang')), set);
      sizeDock(D, s, set, [['dd', 'Đáy'], ['dc', 'Cao']]);
      cheoDock(D, s, set, CHEO_KHOI);
      lidDock(D, s, set, GOC_CHEO);
      stepDock(D, s, set, [['a', s.day === 'thoi' ? 'Chéo 1' : 'Đáy', [4, 9, 0.5]], ...(s.day !== 'binhhanh' ? [['b', s.day === 'thoi' ? 'Chéo 2' : 'Đáy nhỏ', [2, 7, 0.5]]] : []), ...(s.day !== 'thoi' ? [['hd', 'Cao đáy', [2, 6, 0.5]]] : []), ['h', 'Cao', [2, 9, 1]]]);
      return { rows: [...solidRows(C, S, h, s), cheoRow(4)], note: cheoNote(s, 4) || solidNote(s, C) };
    },
    steps: ['Quan sát: hình hộp chữ nhật có phải lăng trụ đứng tứ giác không?', 'Đổi dạng đáy và ghi lại chu vi, diện tích đáy, thể tích vào bảng.', 'Phát biểu công thức chung cho mọi lăng trụ đứng.'],
    ask: ['Tính lượng đất đắp một đoạn đê có mặt cắt hình thang', 'Hai lăng trụ cùng thể tích thì có cùng diện tích xung quanh không?'],
    quiz: [
      () => { const b = ri(2, 5), a = b + 2 * ri(1, 2), d = pick([2, 4, 6]), h = ri(3, 9); return { q: `Khúc gỗ hình lăng trụ đứng có đáy là hình thang với hai đáy ${a} dm, ${b} dm, chiều cao hình thang ${d} dm. Khúc gỗ dài ${h} dm. Tính thể tích (dm³).`, ans: (a + b) * d / 2 * h, unit: 'dm³', hint: 'Diện tích hình thang = (đáy lớn + đáy nhỏ) · chiều cao : 2.', sol: `S = (${a} + ${b}) · ${d} : 2 = ${(a + b) * d / 2}; V = ${(a + b) * d / 2} · ${h} = ${(a + b) * d / 2 * h} dm³.`, set: { day: 'thang', a, b, hd: d, h, mo: 0, nuoc: 100 } }; },
      () => { const c = ri(3, 8), h = ri(3, 9); return { q: `Lăng trụ đứng có đáy là hình thoi cạnh ${c} cm, chiều cao ${h} cm. Tính diện tích xung quanh (cm²).`, ans: 4 * c * h, unit: 'cm²', hint: 'Hình thoi có bốn cạnh bằng nhau.', sol: `Sxq = 4 · ${c} · ${h} = ${4 * c * h} cm².`, set: {} }; },
      () => mcq('Các mặt bên của hình lăng trụ đứng tứ giác là hình gì?', ['Hình chữ nhật', 'Hình thang', 'Hình thoi', 'Tam giác'], 'Cạnh bên vuông góc với đáy nên mỗi mặt bên là hình chữ nhật.', 'Khai triển mô hình rồi nhìn các mặt màu xanh.', { mo: 100 })]
  },

  /* ================= GÓC, SONG SONG ================= */
  {
    id: 'goc-doi-dinh', group: 'Góc và đường thẳng song song', name: 'Góc kề bù, góc đối đỉnh', cam: [0, 1.569], flat: 'top', play: 'xoay',
    lead: 'Xoay một góc nửa vòng quanh O xem nó có trùng khít góc đối đỉnh.',
    keo: 'Nút Xoay bên phải quay mảnh góc xanh nửa vòng; cũng kéo được mảnh góc và đầu tia y.',
    params: [P('g', 'Góc xOy', 15, 165, 55, 1, '°'), P('xoay', 'Xoay góc xOy quanh O', 0, 180, 0, 1, '°', { apply: s => { s.chieu = 1; s.xoay2 = 0; } }), TEMP('chieu', 1, -1, 1), TEMP('xoay2', 0, 0, 180), TEMP('chieu2', 1, -1, 1)],
    draw(D, s, set) {
      const O = fl(0, 0, 0.05), d = a => fl(Math.cos(a * RAD), Math.sin(a * RAD)), at = (a, r) => O.clone().addScaledVector(d(a), r), g = s.g;
      D.line(at(180, 5), at(0, 5)); D.line(at(g + 180, 4.5), at(g, 4.5)); D.dot(O);
      [[0, g, 'red', 0.6], [g, 180, 'yellow', 0.8], [180, 180 + g, 'red', 0.6], [180 + g, 360, 'yellow', 0.8]].forEach(([a, b, c, r]) => { D.wedge(O, d(a), d(b), r, c, 0.3); D.deg(O, d(a), d(b), r, `${b - a}°`); });
      /* Hai mảnh góc: ^xOy và góc đối đỉnh ^x′Oy′, mảnh nào cũng nhấc lên xoay sang góc kia được. */
      [['xoay', 'chieu', 0], ['xoay2', 'chieu2', 180]].forEach(([key, way, from]) => {
        const turn = s[key] * (s[way] < 0 ? -1 : 1), a = from + turn, P0 = O.clone().add(V(0, Math.sin(s[key] * RAD) * 1.6 + 0.04, 0));
        D.wedge(P0, d(a), d(a + g), 2.2, 'teal', s[key] > 0 ? 0.5 : 0.14, s[key] > 0);
        D.grab(null, sector(P0, a, a + g, 2.2), g0 => {
          const q0 = g0.floor(0.05); let last = q0 ? turnOf(q0, { x: 0, y: 0 }) : 0, total = turn;
          return {
            move: p => { const q = p.floor(0.05); if (!q) return; const now = turnOf(q, { x: 0, y: 0 }); total = Math.max(-180, Math.min(180, total + wrap(now - last))); last = now; set({ [key]: Math.round(Math.abs(total)), [way]: total < 0 ? -1 : 1 }); },
            drop: () => set(s[key] > 155 ? { [key]: 180 } : s[key] < 25 ? { [key]: 0, [way]: 1 } : {}),
            tap: () => glide(s, set, key, s[key] > 90 ? 0 : 180, 1, 1100)
          };
        });
      });
      [['x', 0, 5], ['x′', 180, 5], ['y′', g + 180, 4.5]].forEach(([l, a, r]) => D.label(at(a, r + 0.5), l, 'pt')); D.label(at(g, 5.3), 'y', 'pt'); D.label(at(g > 90 ? 215 : g / 2 - 90, g > 90 ? 0.75 : 0.6), 'O', 'pt');
      D.handle(at(g, 4.5), 'floor', (x, y) => { const a = Math.round(Math.atan2(y, x) / RAD); if (a > 14 && a < 166) set({ g: a }); }, true);
      /* Cạnh phải: xoay từng mảnh góc (chạm là nửa vòng), và đổi góc bằng tia y. */
      const piece = (key, way, label) => ({ icon: 'turn', label, tap: () => glide(s, set, key, s[key] > 90 ? 0 : 180, 1, 1100), drag: () => { const v0 = s[key]; return { move: (dx, dy) => set({ [key]: within(v0 + (dx + dy) * 0.6, 0, 180), [way]: 1 }), drop: () => set(s[key] > 155 ? { [key]: 180 } : s[key] < 25 ? { [key]: 0 } : {}) }; } });
      D.dock('right', { title: 'Xoay', items: [piece('xoay', 'chieu', '^xOy'), piece('xoay2', 'chieu2', '^x′Oy′'),
        { icon: 'turn', label: 'tia y', tap: () => glide(s, set, 'g', s.g + 15 > 165 ? 15 : s.g + 15, 1, 300), drag: turnBy(s, set, 'g', 0.4, 15, 165) }] });
      return { rows: [['Hai góc đối đỉnh', `^xOy = ^x′Oy′ = ${g}°`, 'red'], ['Hai góc đối đỉnh', `^yOx′ = ^y′Ox = ${180 - g}°`, 'yellow'], ['Hai góc kề bù', `^xOy + ^yOx′ = ${g}° + ${180 - g}° = 180°`]], note: s.xoay > 178 || s.xoay2 > 178 ? 'Trùng khít! Hai góc đối đỉnh thì bằng nhau.' : g === 90 ? 'Một góc vuông thì cả bốn góc đều vuông: hai đường thẳng vuông góc.' : s.xoay > 0 || s.xoay2 > 0 ? 'Chưa khít. Xoay tiếp mảnh xanh cho đến khi nằm đúng trên góc đối đỉnh.' : 'Nắm một mảnh xanh, xoay nửa vòng quanh O rồi thả lên góc đối đỉnh.' };
    },
    steps: ['Kéo điểm đỏ, quan sát bốn góc cùng thay đổi.', 'Xoay mảnh xanh 180° để kiểm tra bằng cách chồng hình.', 'Lập luận: ^xOy và ^x′Oy′ cùng kề bù với ^yOx′ nên bằng nhau.'],
    ask: ['Hai góc bằng nhau có chung đỉnh thì có luôn đối đỉnh không?', 'Chứng minh hai góc đối đỉnh bằng nhau thế nào?'],
    quiz: [
      () => { const g = ri(20, 160); return { q: `Hai đường thẳng xx′ và yy′ cắt nhau tại O, ^xOy = ${g}°. Tính ^yOx′ (độ).`, ans: 180 - g, unit: '°', hint: 'Hai góc kề bù có tổng bằng 180°.', sol: `^yOx′ = 180° − ${g}° = ${180 - g}°.`, set: { g } }; },
      () => { const g = ri(20, 80); return { q: `Hai đường thẳng xx′ và yy′ cắt nhau tại O. Biết ^xOy + ^x′Oy′ = ${2 * g}°. Tính ^xOy (độ).`, ans: g, unit: '°', hint: '^xOy và ^x′Oy′ có quan hệ gì đặc biệt?', sol: `Hai góc đối đỉnh nên bằng nhau: ^xOy = ${2 * g}° : 2 = ${g}°.`, set: { g, xoay: 180 } }; }]
  },
  {
    id: 'tia-phan-giac', group: 'Góc và đường thẳng song song', name: 'Tia phân giác của một góc', cam: [0, 1.569], flat: s => s.gap > 0 && s.gap < 100 ? null : 'top', tilt: [-0.45, 0.75], play: 'gap',
    lead: 'Gấp giấy theo tia Oz. Hai cạnh của góc trùng nhau khi Oz là tia phân giác.',
    keo: 'Chạm nút Gấp hoặc kéo tờ giấy để gấp; nút Xoay bên phải cho tia z lệch hay đổi góc.',
    params: [P('g', 'Góc xOy', 30, 150, 80, 2, '°'), P('lech', 'Lệch tia Oz', -12, 12, 0, 1, '°'), PC('gap', 'Gấp giấy theo tia Oz', 0)],
    draw(D, s, set) {
      /* Hai cạnh Ox, Oy đối xứng qua phương ngang; tia Oz lệch khỏi phương ngang đúng bằng độ lệch. */
      const O = fl(-3, 0, 0.03), o = { x: -3, y: 0 }, up = s.g / 2 + s.lech, dn = s.g / 2 - s.lech, z = -s.lech, d = a => fl(Math.cos(a * RAD), Math.sin(a * RAD));
      const F = p => rot(p, O, d(z), s.gap / 100 * Math.PI * 0.995), at = (a, r) => O.clone().addScaledVector(d(z + a), r), R = 7;
      const sec = (a, f) => { const p = [f(O)]; for (let i = 0; i <= 14; i++) p.push(f(at(a * i / 14, R))); return p; };
      const id = p => p.clone(); D.paper(sec(-dn, id)); D.paper(sec(up, F));
      D.line(O, at(-dn, R + 0.6), 'red', 0.06); D.line(F(O), F(at(up, R + 0.6)), 'teal', 0.06); D.dash(O, at(0, R + 1), 'ink', 0.05);
      const v = (f, a) => f(at(a, 1)).sub(f(O)); D.wedge(O, v(id, 0), v(id, -dn), 0.9, 'red', 0.3); D.wedge(F(O), v(F, 0), v(F, up), 0.9, 'teal', 0.3);
      D.deg(O, v(id, 0), v(id, -dn), 0.9, dg(dn)); D.deg(F(O), v(F, 0), v(F, up), 0.9, dg(up)); D.label(at(180, 0.5), 'O', 'pt'); D.label(at(0, R + 1.5), 'z', 'pt'); D.label(at(-dn, R + 1.1), 'y', 'pt'); D.label(F(at(up, R + 1.1)), 'x', 'pt');
      foldGrab(D, s, set, sec(up, F), at(0, R * 0.6), d(z + 90), R * 0.66 * Math.sin(up * 0.55 * RAD));
      D.dock('right', { title: 'Xoay', items: [
        { icon: 'turn', label: 'tia z', tap: () => glide(s, set, 'lech', s.lech >= 12 ? -12 : Math.min(12, s.lech + 4), 1, 300), drag: turnBy(s, set, 'lech', 0.1, -12, 12) },
        { icon: 'turn', label: 'tia x', tap: () => glide(s, set, 'g', s.g + 20 > 150 ? 30 : s.g + 20, 2, 300), drag: turnBy(s, set, 'g', 0.4, 30, 150, 2) }] });
      if (s.gap < 2) {
        D.handle(at(0, R + 0.6), 'floor', (x, y) => set({ lech: within(-turnOf({ x, y }, o), -12, 12) }), true);
        D.handle(at(up, R - 0.5), 'floor', (x, y) => set({ g: within(2 * turnOf({ x, y }, o), 30, 150, 2) }), true);
      }
      return { rows: [['Góc xOz', dg(up), 'teal'], ['Góc zOy', dg(dn), 'red'], ['Góc xOy', dg(s.g)], ['Một nửa góc xOy', dg(s.g / 2)]], note: s.lech ? 'Hai góc khác nhau nên khi gấp, tia Ox và Oy không trùng: Oz chưa phải tia phân giác.' : '^xOz = ^zOy = ½ ^xOy: Oz là tia phân giác của ^xOy.' };
    },
    steps: ['Làm trước với giấy thật: vẽ một góc, gấp cho hai cạnh trùng nhau.', 'Trên mô hình, kéo “Gấp giấy” đến 100%.', 'Cho Oz lệch vài độ rồi gấp lại. Điều kiện nào bị phá vỡ?'],
    ask: ['Tia nằm giữa hai cạnh có luôn là tia phân giác không?', 'Cách vẽ tia phân giác bằng thước đo góc?'],
    quiz: [
      () => { const g = ri(20, 75) * 2; return { q: `Oz là tia phân giác của góc xOy = ${g}°. Tính góc xOz (độ).`, ans: g / 2, unit: '°', hint: 'Tia phân giác chia góc thành hai góc bằng nhau.', sol: `^xOz = ${g}° : 2 = ${g / 2}°.`, set: { g, lech: 0 } }; },
      () => { const g = ri(20, 70); return { q: `Hai góc xOy và yOz kề bù, ^xOy = ${2 * g}°. Ot là tia phân giác của góc yOz. Tính góc tOy (độ).`, ans: 90 - g, unit: '°', hint: 'Tính ^yOz trước, rồi chia đôi.', sol: `^yOz = 180° − ${2 * g}° = ${180 - 2 * g}°, nên ^tOy = ${90 - g}°.`, set: { g: 180 - 2 * g, lech: 0 } }; }]
  },
  {
    id: 'song-song', group: 'Góc và đường thẳng song song', name: 'Hai đường thẳng song song', cam: [0, 1.569], flat: 'top', play: 'dich',
    lead: 'Di chuyển góc ở A đến B để so sánh góc so le trong, đồng vị, trong cùng phía.',
    keo: 'Kéo góc ở A thả vào B, hoặc góc ở B thả vào A; nút Xoay bên phải xoay đường c, b.',
    params: [SEL('cap', 'Cặp góc', { slt: 'So le trong', dv: 'Đồng vị', tcp: 'Trong cùng phía' }, 'slt'), P('g', 'Góc giữa c và a', 40, 140, 62, 1, '°'), P('lech', 'Xoay đường thẳng b', -14, 14, 0, 1, '°'), PC('dich', 'Đưa góc ở A đến B', 0, { apply: s => { s.dichB = 0; } }), TEMP('dichB', 0, 0, 100)],
    draw(D, s, set) {
      const d = a => fl(Math.cos(a * RAD), Math.sin(a * RAD)), y = 0.05, g = s.g, k = 2.2 / Math.tan(g * RAD), A = fl(k, 2.2, y), B = fl(-k, -2.2, y), e = s.lech;
      const go = (o, a, r) => o.clone().addScaledVector(d(a), r); D.line(fl(-8, 2.2, y), fl(8, 2.2, y)); D.line(go(B, e + 180, 8 - k), go(B, e, 8 + k)); D.line(go(A, g, 3), go(B, g + 180, 3), 'ink');
      const [u, w] = { slt: [180, 180 + g], dv: [0, g], tcp: [g - 180, 0] }[s.cap], t = s.dich / 100, vA = w - u, vB = g - e;
      D.wedge(A, d(u), d(w), 0.65, 'red', 0.35); D.wedge(B, d(e), d(g), 0.65, 'yellow', 0.45);
      const lift = Math.sin(t * Math.PI) * 1.8 + 0.05, c = s.cap === 'slt' ? rot(A, V(0, y, 0), Y(), t * Math.PI) : A.clone().lerp(B, t), r = s.cap === 'slt' ? 180 * t : 0; c.y += lift;
      D.wedge(c, d(u + r), d(w + r), 1.7, 'teal', t > 0 ? 0.5 : 0.14, t > 0);
      slideGrab(D, s, set, c.clone().addScaledVector(d((u + w) / 2 + r), 1.55), sector(c, u + r, w + r, 1.7), 'dich', { x: k, y: 2.2 }, { x: -k, y: -2.2 }, v => v > 75 ? 100 : v < 25 ? 0 : v);
      /* Mảnh góc ở B, kéo ngược về A. */
      const tB = s.dichB / 100, c2 = s.cap === 'slt' ? rot(B, V(0, y, 0), Y(), tB * Math.PI) : B.clone().lerp(A, tB), r2 = s.cap === 'slt' ? 180 * tB : 0; c2.y += Math.sin(tB * Math.PI) * 1.8 + 0.05;
      D.wedge(c2, d(e + r2), d(g + r2), 1.7, 'yellow', tB > 0 ? 0.6 : 0.16, tB > 0);
      slideGrab(D, s, set, c2.clone().addScaledVector(d((e + g) / 2 + r2), 0.85), sector(c2, e + r2, g + r2, 1.7), 'dichB', { x: -k, y: -2.2 }, { x: k, y: 2.2 }, v => v > 75 ? 100 : v < 25 ? 0 : v);
      D.dock('right', { title: 'Xoay', items: [
        { icon: 'turn', label: 'đường c', tap: () => glide(s, set, 'g', s.g + 15 > 140 ? 40 : s.g + 15, 1, 300), drag: turnBy(s, set, 'g', 0.4, 40, 140) },
        { icon: 'turn', label: 'đường b', tap: () => glide(s, set, 'lech', s.lech >= 14 ? -14 : Math.min(14, s.lech + 7), 1, 300), drag: turnBy(s, set, 'lech', 0.12, -14, 14) }] });
      if (s.dich < 2 && s.dichB < 2) {
        D.handle(go(A, g, 2.6), 'floor', (x, y) => set({ g: within(turnOf({ x, y }, { x: 0, y: 0 }), 40, 140) }), true);
        D.handle(go(B, e, 6 + k), 'floor', (x, y) => set({ lech: within(turnOf({ x, y }, { x: -k, y: -2.2 }), -14, 14) }), true);
      }
      const [la, oa] = s.cap === 'tcp' ? [w, u] : [u, w]; // nhãn lệch về phía đường thẳng a, b để hai nhãn không đè nhau
      D.deg(A, d(u), d(w), 0.65, dg(vA)); D.deg(B, d(e), d(g), 0.65, dg(vB));
      D.label(fl(8.5, 2.2), 'a', 'pt'); D.label(go(B, e, 8.5 + k), 'b', 'pt'); D.label(go(A, g, 3.5), 'c', 'pt'); D.dot(A); D.dot(B); D.label(go(A, g / 2 + 90, 0.7), 'A', 'pt'); D.label(go(B, g / 2 + 270, 0.7), 'B', 'pt');
      const nm = { slt: 'so le trong', dv: 'đồng vị', tcp: 'trong cùng phía' }[s.cap], ok = !e;
      return { rows: [['Góc ở A', dg(vA), 'red'], ['Góc ở B', dg(vB), 'yellow'], s.cap === 'tcp' ? ['Tổng hai góc', `${dg(vA)} + ${dg(vB)} = ${dg(vA + vB)}`] : ['Hiệu hai góc', dg(Math.abs(vA - vB))], ['Quan hệ của a và b', ok ? 'a ∥ b' : 'a cắt b (khi kéo dài)']],
        note: (s.dich === 100 || s.dichB === 100) && s.cap !== 'tcp' ? (ok ? `Đặt vừa khít! a ∥ b nên hai góc ${nm} bằng nhau.` : `Đặt không khít: hai góc ${nm} khác nhau nên a không song song với b.`) : s.cap === 'tcp' ? (ok ? 'a ∥ b nên hai góc trong cùng phía bù nhau (tổng 180°).' : 'Tổng khác 180° nên a không song song với b.') : ok ? `a ∥ b nên hai góc ${nm} bằng nhau.` : `Hai góc ${nm} khác nhau nên a không song song với b.` };
    },
    steps: ['Giữ b song song a, đổi góc của cát tuyến c. Cặp góc nào luôn bằng nhau?', 'Đưa góc ở A đến B để kiểm tra bằng cách chồng hình.', 'Xoay b đi vài độ. Từ đó phát biểu dấu hiệu nhận biết hai đường thẳng song song.'],
    ask: ['Phân biệt dấu hiệu nhận biết và tính chất hai đường thẳng song song', 'Tiên đề Euclid nói gì, cho ví dụ trên mô hình'],
    quiz: [
      () => { const g = ri(45, 135); return { q: `Cho a ∥ b, đường thẳng c cắt a tại A, cắt b tại B. Một góc ở A bằng ${g}°. Góc so le trong với nó ở B bằng bao nhiêu độ?`, ans: g, unit: '°', hint: 'a ∥ b thì hai góc so le trong có quan hệ gì?', sol: `Hai góc so le trong bằng nhau: ${g}°.`, set: { cap: 'slt', g, lech: 0, dich: 100 } }; },
      () => { const g = ri(45, 135); return { q: `Cho a ∥ b. Hai góc trong cùng phía, một góc bằng ${g}°. Tính góc còn lại (độ).`, ans: 180 - g, unit: '°', hint: 'Hai góc trong cùng phía bù nhau.', sol: `180° − ${g}° = ${180 - g}°.`, set: { cap: 'tcp', g: 180 - g, lech: 0, dich: 100 } }; },
      () => { const g = ri(50, 120), e = ri(3, 10); return mcq(`Đường thẳng c cắt a và b tạo thành hai góc đồng vị ${g}° và ${g - e}°. Kết luận nào đúng?`, ['a không song song với b', 'a song song với b', 'a vuông góc với b'], 'Hai góc đồng vị không bằng nhau nên a không song song với b.', 'Nhớ lại dấu hiệu nhận biết.', { cap: 'dv', g, lech: e, dich: 100 }); }]
  },

  /* ================= TAM GIÁC ================= */
  {
    id: 'tong-ba-goc', group: 'Tam giác', name: 'Tổng ba góc của tam giác', cam: [0, 1.569], flat: 'top', play: 'xe',
    lead: 'Cắt góc B, góc C rồi ghép vào đỉnh A. Ba góc luôn tạo thành góc bẹt.',
    keo: 'Kéo góc B và góc C thả vào đỉnh A; kéo các đỉnh để đổi tam giác.',
    params: [...triParams, PC('xe', 'Cắt và ghép góc', 0, { apply: s => { s.xb = s.xc = s.xe; } }), TEMP('xb', 0, 0, 100), TEMP('xc', 0, 0, 100)],
    draw(D, s, set) {
      const [A, B, C] = triPts(s, 0.04), tb = s.xb / 100, tc = s.xc / 100, b = Math.round(angAt(B, A, C)), c = Math.round(angAt(C, A, B)), a = 180 - b - c;
      D.paper([A, B, C], 'paper'); D.line(A, B); D.line(B, C); D.line(C, A);
      const G = A.clone().add(B).add(C).divideScalar(3), dir = C.clone().sub(B).normalize(), top = 0.03;
      D.dash(A.clone().addScaledVector(dir, -5), A.clone().addScaledVector(dir, 5), 'teal'); D.label(A.clone().addScaledVector(dir, -5.5), 'x', 'pt'); D.label(A.clone().addScaledVector(dir, 5.5), 'y', 'pt');
      const sg = Math.sign((C.x - B.x) * (A.z - B.z) - (C.z - B.z) * (A.x - B.x)) || 1;
      const fly = (o, p, q, col, w, lbl, t, key) => {
        const m = mid(o, A), k = w * sg * Math.PI * t, R = v => rot(v, m, Y(), k), O = R(o); O.y += Math.sin(t * Math.PI) * 1.8 + top;
        const u1 = R(p).sub(R(o)), u2 = R(q).sub(R(o)), half = u1.clone().normalize().add(u2.clone().normalize()).normalize();
        D.wedge(O, u1, u2, 0.8, col, k ? 0.7 : 0.35); if (k) D.wedge(o, p.clone().sub(o), q.clone().sub(o), 0.8, col, 0.2); D.deg(O, u1, u2, 0.8, lbl);
        const rim = [u1, half, u2].map(v => O.clone().addScaledVector(v.clone().normalize(), 1.35));
        slideGrab(D, s, set, O.clone().addScaledVector(half, 1.25), [O, ...rim], key, { x: o.x, y: -o.z }, { x: A.x, y: -A.z }, v => v > 50 ? 100 : 0);
      };
      fly(B, A, C, 'red', 1, `${b}°`, tb, 'xb'); fly(C, A, B, 'yellow', -1, `${c}°`, tc, 'xc'); D.wedge(A, B.clone().sub(A), C.clone().sub(A), 0.8, 'teal', 0.35); D.deg(A, B.clone().sub(A), C.clone().sub(A), 0.8, `${a}°`);
      [[A, 'A'], [B, 'B'], [C, 'C']].forEach(([p, n]) => D.label(outward(p, G, 0.65), n, 'pt')); triHandles(D, s, set);
      const m = Math.max(a, b, c);
      return { rows: [['Góc A', a + '°', 'teal'], ['Góc B', b + '°', 'red'], ['Góc C', c + '°', 'yellow'], ['Tổng', `${a}° + ${b}° + ${c}° = 180°`], ['Cạnh đối diện A, B, C', [B.distanceTo(C), C.distanceTo(A), A.distanceTo(B)].map(n1).join(' · ')], ['Loại tam giác', m > 90 ? 'Tam giác tù' : m === 90 ? 'Tam giác vuông' : 'Tam giác nhọn']], note: tb > 0.98 && tc > 0.98 ? 'Ba góc ghép thành góc bẹt xAy, và xy ∥ BC. Tổng ba góc bằng 180°.' : tb > 0.98 ? 'Đã ghép góc B vào đỉnh A. Kéo tiếp góc C.' : tc > 0.98 ? 'Đã ghép góc C vào đỉnh A. Kéo tiếp góc B.' : 'Nắm chấm đỏ trong góc B, góc C kéo thả vào đỉnh A.' };
    },
    steps: ['Mỗi nhóm kéo một tam giác khác nhau và ghi tổng ba góc.', 'Ghép ^B, ^C vào đỉnh A. Vì sao cạnh ngoài nằm trên đường thẳng song song với BC?', 'Viết chứng minh bằng hai cặp góc so le trong.'],
    ask: ['Chứng minh tổng ba góc bằng 180° từng bước', 'Góc ngoài của tam giác liên hệ thế nào với hai góc trong?'],
    quiz: [
      () => { const a = ri(35, 80), b = ri(30, 70); return { q: `Tam giác ABC có ^A = ${a}°, ^B = ${b}°. Tính ^C (độ).`, ans: 180 - a - b, unit: '°', hint: 'Tổng ba góc của tam giác bằng 180°.', sol: `^C = 180° − ${a}° − ${b}° = ${180 - a - b}°.`, set: { ...triBy(a, b), xe: 100 } }; },
      () => { const b = ri(20, 70); return { q: `Tam giác ABC vuông tại A, ^B = ${b}°. Tính ^C (độ).`, ans: 90 - b, unit: '°', hint: 'Hai góc nhọn của tam giác vuông phụ nhau.', sol: `^C = 90° − ${b}° = ${90 - b}°.`, set: { ...triBy(90, b), xe: 100 } }; },
      () => { const a = ri(35, 80), b = ri(30, 70); return { q: `Tam giác ABC có ^A = ${a}°, ^B = ${b}°. Tính góc ngoài tại đỉnh C (độ).`, ans: a + b, unit: '°', hint: 'Góc ngoài kề bù với góc C.', sol: `Góc ngoài tại C bằng ^A + ^B = ${a}° + ${b}° = ${a + b}°.`, set: { ...triBy(a, b), xe: 0 } }; }]
  },
  {
    id: 'tam-giac-bang-nhau', group: 'Tam giác', name: 'Ba trường hợp bằng nhau', cam: [0, 1.569], flat: s => s.chong > 0 && s.chong < 100 ? null : 'top', tilt: [-0.3, 0.8], play: 'chong',
    lead: 'Lật tam giác A′B′C′ trong không gian để chồng lên tam giác ABC.',
    keo: 'Nút Xoay, Lật, Gấp của mỗi tam giác ở hai bên (chạm sát cạnh nào thì gấp qua cạnh đó); kéo hình đặt chồng lên nhau.',
    params: [SEL('th', 'Trường hợp', { ccc: 'Cạnh – cạnh – cạnh', cgc: 'Cạnh – góc – cạnh', gcg: 'Góc – cạnh – góc', ccg: 'Cạnh – cạnh – góc (phản ví dụ)' }, 'cgc', { apply: s => { s.tay = 0; s.chong = 0; } }),
      P('AB', 'AB = A′B′', 3, 8, 6, 0.5), P('AC', 'AC = A′C′', 3, 8, 4.5, 0.5, 'cm', { if: s => s.th !== 'gcg' }), P('BC', 'BC = B′C′', 3, 9, 5, 0.5, 'cm', { if: s => s.th === 'ccc' }),
      P('gA', 'Góc A = góc A′', 25, 100, 60, 1, '°', { if: s => s.th === 'cgc' || s.th === 'gcg' }), P('gB', 'Góc B = góc B′', 25, 70, 40, 1, '°', { if: s => s.th === 'gcg' || s.th === 'ccg' }), PC('chong', 'Lật và chồng hình', 0, { apply: s => { s.tay = 0; } }),
      TEMP('tay', 0, 0, 1), TEMP('tx', 0, -40, 40), TEMP('ty', 0, -40, 40), TEMP('quay', 0, -3600, 3600), TEMP('lat', 0, 0, 100), TEMP('ax', 0, -40, 40), TEMP('ay', 0, -40, 40), TEMP('aq', 0, -3600, 3600), TEMP('alat', 0, 0, 100), TEMP('gi', 0, 0, 2), TEMP('ge', 0, 0, 2), TEMP('gf', 0, 0, 100)],
    draw(D, s, set) {
      const c = s.AB; let C1, C2, same = true; const at = x => [x, 0];
      if (s.th === 'ccc') { const x = (c * c + s.AC ** 2 - s.BC ** 2) / 2 / c, y2 = s.AC ** 2 - x * x; if (y2 > 0.02) C1 = [x, Math.sqrt(y2)]; }
      if (s.th === 'cgc') C1 = [s.AC * Math.cos(s.gA * RAD), s.AC * Math.sin(s.gA * RAD)];
      if (s.th === 'gcg') { const r = c * Math.sin(s.gB * RAD) / Math.sin((s.gA + s.gB) * RAD); C1 = [r * Math.cos(s.gA * RAD), r * Math.sin(s.gA * RAD)]; }
      if (s.th === 'ccg') { const k = c * Math.cos(s.gB * RAD), q = s.AC ** 2 - (c * Math.sin(s.gB * RAD)) ** 2, f = r => [c - r * Math.cos(s.gB * RAD), r * Math.sin(s.gB * RAD)]; if (q > 0) { const r = Math.sqrt(q); C1 = f(k + r); if (k - r > 0.3 && r > 0.1) { C2 = f(k - r); same = false; } } }
      if (!C1) { D.line(fl(-c / 2, 0, 0.05), fl(c / 2, 0, 0.05), 'red', 0.08); D.label(fl(-c / 2, 0.6), 'A', 'pt'); D.label(fl(c / 2, 0.6), 'B', 'pt'); return { rows: [['Kết quả', 'Không dựng được tam giác']], note: 'Với các số đo này, hai cạnh còn lại không gặp nhau. Hãy đổi độ dài.' }; }
      C2 = C2 || C1; const sh = -Math.max(c, C1[0], C2[0]) - 1.25, y0 = -Math.max(C1[1], C2[1]) / 2, w = p => fl(p[0] + sh, p[1] + y0, 0.03);
      /* Kéo tay được cả hai tam giác. Mỗi tam giác có chỗ đứng ban đầu (△ABC bên trái, △A′B′C′ đối xứng bên phải),
         độ dời, góc xoay và mức lật riêng. mirror: -1 nghĩa là đang úp ngược so với △ABC lúc đầu. */
      const tri = [[at(0), at(c), C1], [at(0), at(c), C2]];
      const mids = tri.map(q => [(q[0][0] + q[1][0] + q[2][0]) / 3, (q[0][1] + q[1][1] + q[2][1]) / 3]);
      const home = [[mids[0][0] + sh, mids[0][1] + y0], [-(mids[1][0] + sh), mids[1][1] + y0]];
      const keys = [['ax', 'ay', 'aq', 'alat'], ['tx', 'ty', 'quay', 'lat']];
      const mirror = i => (s[keys[i][3]] > 50 ? -1 : 1) * (i ? -1 : 1);
      /* Toạ độ phẳng của điểm p thuộc tam giác i. */
      const spot = (i, p) => {
        const [dx, dy, dq, df] = keys[i], f = s[df] / 100 * Math.PI, x = (i ? -1 : 1) * Math.cos(f) * (p[0] - mids[i][0]), y = p[1] - mids[i][1], a = s[dq] * RAD;
        return [home[i][0] + s[dx] + x * Math.cos(a) - y * Math.sin(a), home[i][1] + s[dy] + x * Math.sin(a) + y * Math.cos(a)];
      };
      const apart = n => Math.hypot(spot(0, tri[0][n])[0] - spot(1, tri[1][n])[0], spot(0, tri[0][n])[1] - spot(1, tri[1][n])[1]);
      const onAB = () => apart(0) < 0.05 && apart(1) < 0.05, over = () => onAB() && apart(2) < 0.05;
      const k = s.tay ? (onAB() ? 1 : 0) : s.chong / 100;
      /* Đang gấp tam giác i qua cạnh ge: mỗi điểm quay quanh đường thẳng chứa cạnh đó; gf chạy từ 0 đến 100 là quay đủ nửa vòng. */
      const placed = (i, p) => {
        const q = spot(i, p), rise = Math.abs(p[0] - mids[i][0]) * Math.sin(s[keys[i][3]] / 100 * Math.PI);
        if (s.gi !== i + 1) return [q[0], q[1], rise];
        const P = spot(i, tri[i][s.ge]), Q = spot(i, tri[i][(s.ge + 1) % 3]), L = Math.hypot(Q[0] - P[0], Q[1] - P[1]) || 1, ux = (Q[0] - P[0]) / L, uy = (Q[1] - P[1]) / L;
        const a = (q[0] - P[0]) * ux + (q[1] - P[1]) * uy, b = (q[1] - P[1]) * ux - (q[0] - P[0]) * uy, th = s.gf / 100 * Math.PI;
        return [P[0] + a * ux - b * Math.cos(th) * uy, P[1] + a * uy + b * Math.cos(th) * ux, Math.abs(b) * Math.sin(th)];
      };
      const draw = i => p => {
        if (s.tay) { const [x, y, h] = placed(i, p); return fl(x, y, (i ? 0.065 : 0.03) + h); }
        if (!i) return w(p);
        const q = rot(w(p), V(0, 0.03, 0), N(), (1 - k) * Math.PI); q.y = Math.max(q.y, 0.03) + 0.035; return q;
      };
      const T = (f, C, fill, op, m) => {
        const [A, B, Q] = [at(0), at(c), C].map(f), G = A.clone().add(B).add(Q).divideScalar(3); D.paper([A, B, Q], fill, op);
        const e = (p, q, on, col) => D.line(p, q, on ? col : 'ink', on ? 0.085 : 0.045), t = s.th; e(A, B, true, 'red'); e(A, Q, t !== 'gcg', 'teal'); e(B, Q, t === 'ccc', 'yellow'); D.tick(A, B, 1, Q); if (t !== 'gcg') D.tick(A, Q, 2, B); if (t === 'ccc') D.tick(B, Q, 3, A);
        if (t === 'cgc' || t === 'gcg') { D.wedge(A, B.clone().sub(A), Q.clone().sub(A), 0.55, 'yellow', 0.5); if (k < 0.9 || !m) D.deg(A, B.clone().sub(A), Q.clone().sub(A), 0.55, `${s.gA}°`); } if (t === 'gcg' || t === 'ccg') { D.wedge(B, A.clone().sub(B), Q.clone().sub(B), 0.55, t === 'gcg' && s.gA !== s.gB ? 'red' : 'yellow', 0.5); if (k < 0.9 || !m) D.deg(B, A.clone().sub(B), Q.clone().sub(B), 0.55, `${s.gB}°`); }
        [[A, 'A'], [B, 'B'], [Q, 'C']].forEach(([p, n]) => D.label(outward(p, G, m && k > 0.8 ? 1.25 : 0.55), n + m, 'pt')); return Q.distanceTo(B);
      };
      const b1 = T(draw(0), C1, 'paper', 1, ''), b2 = T(draw(1), C2, same ? 'teal' : 'red', 0.45, '′'), S = (x, C) => Math.abs(c * C[1]) / 2;
      const nm = { ccc: 'c.c.c', cgc: 'c.g.c', gcg: 'g.c.g' }[s.th], AC1 = Math.hypot(...C1);
      /* Bắt đầu kéo tay từ đúng chỗ hai tam giác đang đứng. */
      const take = () => {
        if (s.tay) return;
        const laid = s.chong >= 50;
        set({ tay: 1, gi: 0, gf: 0, ax: 0, ay: 0, aq: 0, alat: 0, quay: 0, lat: laid ? 100 : 0, tx: laid ? mids[1][0] + sh - home[1][0] : 0, ty: laid ? mids[1][1] + y0 - home[1][1] : 0 });
      };
      /* Thả gần khít thì tam giác vừa kéo tự nằm đúng lên tam giác kia (cùng mặt ngửa hay úp, góc xoay lệch ít). */
      const snap = i => {
        const j = 1 - i, [dx, dy, dq, df] = keys[i];
        if (!s.tay || mirror(i) !== mirror(j) || Math.abs(wrap(s[dq] - s[keys[j][2]])) >= 22) return;
        const centreOf = n => [home[n][0] + s[keys[n][0]], home[n][1] + s[keys[n][1]]], here = centreOf(i), there = centreOf(j);
        if (Math.hypot(here[0] - there[0], here[1] - there[1]) >= 1.2) return;
        set({ [dq]: s[keys[j][2]] });
        const want = spot(j, tri[j][0]), now = spot(i, tri[i][0]);
        set({ [dx]: s[dx] + want[0] - now[0], [dy]: s[dy] + want[1] - now[1] });
      };
      const flip = i => () => { if (s.gi) return; take(); glide(s, set, keys[i][3], s[keys[i][3]] >= 50 ? 0 : 100, 1, 700, () => snap(i)); };
      /* Chạm nút xoay: quay 30° theo chiều kim đồng hồ. */
      const turn30 = i => () => { if (s.gi) return; take(); glide(s, set, keys[i][2], s[keys[i][2]] - 30, 0.01, 350, () => snap(i)); };
      /* Gấp qua cạnh e. Xong thì ghi lại thành chỗ đứng, góc xoay, mặt ngửa hay úp mới (đúng bằng phép đối xứng qua cạnh đó). */
      const fold = (i, e) => {
        if (s.gi) return;
        take(); set({ gi: i + 1, ge: e, gf: 1 });
        glide(s, set, 'gf', 100, 1, 900, () => {
          if (s.gi !== i + 1 || !s.tay) return;
          const [dx, dy, dq, df] = keys[i], P = spot(i, tri[i][e]), Q = spot(i, tri[i][(e + 1) % 3]);
          const L2 = (Q[0] - P[0]) ** 2 + (Q[1] - P[1]) ** 2 || 1, hx = home[i][0] + s[dx] - P[0], hy = home[i][1] + s[dy] - P[1], t = (hx * (Q[0] - P[0]) + hy * (Q[1] - P[1])) / L2;
          const mx = P[0] + 2 * t * (Q[0] - P[0]) - hx, my = P[1] + 2 * t * (Q[1] - P[1]) - hy, line = Math.atan2(Q[1] - P[1], Q[0] - P[0]) / RAD;
          set({ gi: 0, gf: 0, [df]: s[df] > 50 ? 0 : 100, [dq]: +wrap(2 * line - s[dq] + 180).toFixed(2), [dx]: mx - home[i][0], [dy]: my - home[i][1] });
          snap(i); D.ondrop?.(true);
        });
      };
      [0, 1].forEach(i => {
        const [dx, dy, dq] = keys[i], piece = tri[i].map(draw(i)), heart = centre(piece.map(p => p.clone()));
        const e = i ? 2 : 1;
        D.grab(null, piece, g0 => {
          take(); const q0 = g0.floor(0.06), x0 = home[i][0] + s[dx], y1 = home[i][1] + s[dy];
          return {
            refit: false, keep: true, drop: () => snap(i),
            /* Chạm sát một cạnh thì gấp qua cạnh đó; chạm chỗ khác thì lật. */
            tap: g => {
              const pts = piece.map(p => D.screen(p));
              let near = -1, best = D.big ? 24 : 16;
              pts.forEach((a, k) => { const b = pts[(k + 1) % 3], vx = b.x - a.x, vy = b.y - a.y, u = Math.max(0, Math.min(1, ((g.x - a.x) * vx + (g.y - a.y) * vy) / (vx * vx + vy * vy || 1))), d = Math.hypot(g.x - a.x - u * vx, g.y - a.y - u * vy); if (d < best) { best = d; near = k; } });
              if (near >= 0) fold(i, near); else flip(i)();
            },
            move: g => { const q = g.floor(0.06); if (q0 && q) set({ [dx]: within(x0 + q.x - q0.x, -11, 11, 0.01) - home[i][0], [dy]: within(y1 + q.y - q0.y, -7, 7, 0.01) - home[i][1] }); }
          };
        });
        /* Nút của △ABC ở cạnh trái, của △A′B′C′ ở cạnh phải, không che hình. */
        D.dock(i ? 'right' : 'left', { title: i ? '△A′B′C′' : '△ABC', tone: i ? 'teal' : 'paper', items: [
          { icon: 'turn', label: 'Xoay', tap: turn30(i), drag: () => { take(); const r0 = s[dq]; return { move: (dx, dy) => set({ [dq]: Math.round(wrap(r0 - (dx + dy) * 0.6)) }), drop: () => snap(i) }; } },
          { icon: 'flip', label: 'Lật', tap: flip(i) },
          { icon: 'fold', label: 'Gấp', tap: () => fold(i, e) }] });
      });
      return { rows: [['AB và A′B′', cm(c), 'red'], ['AC và A′C′', cm(AC1), 'teal'], ['BC và B′C′', same ? cm(b1) : `${cm(b1)} ≠ ${cm(b2)}`, 'yellow'], ['Diện tích', same ? cm2(S(c, C1)) : `${cm2(S(c, C1))} ≠ ${cm2(S(c, C2))}`]],
        note: s.tay ? (over() ? 'Trùng khít! Hai tam giác bằng nhau.' : onAB() && !same ? 'AB trùng A′B′ nhưng đỉnh C′ lệch khỏi C: hai tam giác không bằng nhau.' : mirror(0) !== mirror(1) ? 'Hai hình đang một ngửa một úp: chạm vào một tam giác để lật, rồi kéo cho chồng lên nhau.' : 'Kéo tam giác này đặt lên tam giác kia; bấm nút Xoay để quay cho khớp.')
          : s.th !== 'ccg' ? `△ABC = △A′B′C′ (${nm}). ${k > 0.98 ? 'Hai hình trùng khít.' : 'Chạm một tam giác để lật, rồi kéo cho hai hình chồng lên nhau.'}` : same ? 'Với số đo này chỉ dựng được một tam giác. Giảm AC để thấy phản ví dụ.' : 'Hai cạnh và một góc không xen giữa bằng nhau, nhưng hai tam giác khác nhau. Góc phải xen giữa hai cạnh.' };
    },
    steps: ['Mỗi nhóm nhận ba số đo và vẽ tam giác trên giấy, rồi so sánh các bài.', 'Chọn từng trường hợp, lật và chồng hình để kiểm tra.', 'Chọn “Cạnh – cạnh – góc”: vì sao góc phải xen giữa hai cạnh?'],
    ask: ['Vì sao góc – góc – góc không phải trường hợp bằng nhau?', 'Cho em một bài chứng minh dùng trường hợp c.g.c'],
    quiz: [
      () => mcq('△ABC và △MNP có AB = MN, AC = MP, ^A = ^M. Hai tam giác bằng nhau theo trường hợp nào?', ['Cạnh – góc – cạnh', 'Cạnh – cạnh – cạnh', 'Góc – cạnh – góc', 'Chưa đủ điều kiện'], 'Góc A xen giữa hai cạnh AB và AC nên là c.g.c.', 'Góc A nằm ở vị trí nào so với hai cạnh?', { th: 'cgc', chong: 100 }),
      () => mcq('△ABC và △MNP có AB = MN, AC = MP, ^B = ^N. Có thể kết luận gì?', ['Chưa đủ điều kiện để kết luận', 'Bằng nhau theo c.g.c', 'Bằng nhau theo g.c.g', 'Bằng nhau theo c.c.c'], 'Góc B không xen giữa AB và AC nên chưa thể kết luận.', 'Góc B có xen giữa AB và AC không?', { th: 'ccg', AB: 6, AC: 4.5, gB: 40, chong: 100 }),
      () => { const a = ri(4, 9), b = ri(4, 9), c = ri(4, 7); return { q: `△ABC = △DEF, biết AB = ${a} cm, BC = ${b} cm, DF = ${c} cm. Tính chu vi △ABC (cm).`, ans: a + b + c, unit: 'cm', hint: 'DF tương ứng với cạnh nào của △ABC?', sol: `AC = DF = ${c} cm, chu vi = ${a} + ${b} + ${c} = ${a + b + c} cm.`, set: { th: 'ccc', chong: 0 } }; }]
  },
  {
    id: 'tam-giac-can', group: 'Tam giác', name: 'Tam giác cân', cam: [0, 1.569], flat: s => s.gap > 0 && s.gap < 100 ? null : 'top', tilt: [-0.45, 0.7], play: 'gap',
    lead: 'Gấp tam giác theo đường cao AH để nhận ra hai góc ở đáy bằng nhau.',
    keo: 'Chạm nút gấp hoặc kéo nửa bên phải để gấp; kéo đỉnh A, đỉnh B để đổi tam giác.',
    params: [P('bc', 'Cạnh đáy BC', 4, 10, 7, 0.5), P('h', 'Chiều cao AH', 3, 8, 5, 0.5), P('lech', 'Lệch đỉnh A', -1.5, 1.5, 0, 0.25), PC('gap', 'Gấp theo AH', 0)],
    draw(D, s, set) {
      const m = s.bc / 2, x = s.lech, h0 = -s.h / 2, y = 0.03, A = fl(x, h0 + s.h, y), H = fl(x, h0, y), B = fl(-m, h0, y), C0 = fl(m, h0, y), C = rot(C0, H, N(), -s.gap / 100 * Math.PI * 0.99);
      D.paper([A, B, H]); D.paper([A, H, C]); const c2 = x ? 'teal' : 'red'; D.line(A, B, 'red', 0.07); D.line(A, C, c2, 0.07); D.line(B, H); D.line(H, C); if (!x) { D.tick(A, B, 1, H); D.tick(A, C, 1, H); } D.dash(A, H); D.right(H, B.clone().sub(H), A.clone().sub(H));
      const AB = A.distanceTo(B), AC = A.distanceTo(C0), b = angAt(B, A, H), c = angAt(C0, A, H);
      D.wedge(B, A.clone().sub(B), H.clone().sub(B), 0.65, 'red', 0.35); D.wedge(C, A.clone().sub(C), H.clone().sub(C), 0.65, c2, 0.35); D.deg(B, A.clone().sub(B), H.clone().sub(B), 0.65, `${n1(b, 1)}°`); D.deg(C, A.clone().sub(C), H.clone().sub(C), 0.65, `${n1(c, 1)}°`);
      D.label(outward(A, H), 'A', 'pt'); D.label(outward(B, H), 'B', 'pt'); D.label(outward(C, H), 'C', 'pt'); D.label(outward(H, A), 'H', 'pt');
      foldGrab(D, s, set, [A, H, C], mid(A, H), X(), (m - x) / 3);
      if (s.gap < 2) {
        D.handle(A, 'floor', (px, py) => set({ lech: within(px, -1.5, 1.5, 0.25), h: within(2 * py, 3, 8, 0.5) }));
        D.handle(B, 'floor', px => set({ bc: within(-2 * px, 4, 10, 0.5) }));
      }
      return { rows: [['AB', cm(AB), 'red'], ['AC', cm(AC), c2], ['Góc B', n1(b, 1) + '°', 'red'], ['Góc C', n1(c, 1) + '°', c2], ['HB và HC', `${cm(m + x)} và ${cm(m - x)}`]], note: x ? 'AB ≠ AC nên hai nửa không trùng khít: tam giác không cân.' : Math.abs(AB - s.bc) < 0.06 ? 'AB = AC ≈ BC: tam giác gần như đều, mỗi góc khoảng 60°.' : 'AB = AC thì góc B = góc C. Hai nửa trùng khít khi gấp theo AH.' };
    },
    steps: ['Gấp hình theo AH: B trùng với điểm nào?', 'Lệch đỉnh A, gấp lại và so sánh hai góc đáy.', 'Giải thích bằng △AHB = △AHC, rồi nêu hai chiều của tính chất.'],
    ask: ['Chứng minh hai góc đáy của tam giác cân bằng nhau', 'Khi nào tam giác cân trở thành tam giác đều?'],
    quiz: [
      () => { const b = ri(25, 75); return { q: `Tam giác ABC cân tại A, ^B = ${b}°. Tính ^A (độ).`, ans: 180 - 2 * b, unit: '°', hint: 'Góc C bằng góc B.', sol: `^A = 180° − 2 · ${b}° = ${180 - 2 * b}°.`, set: {} }; },
      () => { const a = ri(10, 65) * 2; return { q: `Tam giác ABC cân tại A, ^A = ${a}°. Tính ^B (độ).`, ans: 90 - a / 2, unit: '°', hint: 'Hai góc đáy chia đều phần còn lại của 180°.', sol: `^B = (180° − ${a}°) : 2 = ${90 - a / 2}°.`, set: {} }; },
      () => mcq('Tam giác cân có một góc 60° là tam giác gì?', ['Tam giác đều', 'Tam giác vuông cân', 'Tam giác tù', 'Chưa xác định được'], 'Dù góc 60° ở đỉnh hay ở đáy, cả ba góc đều bằng 60°.', 'Thử lần lượt: góc 60° ở đỉnh, rồi ở đáy.', { bc: 7, h: 6, lech: 0 })]
  },
  {
    id: 'duong-xien', group: 'Tam giác', name: 'Đường vuông góc, đường xiên', cam: [0, 0], flat: 'front', play: null,
    lead: 'Từ đỉnh cột A căng dây xuống mặt đất: dây nào ngắn nhất?',
    keo: 'Kéo B, C dọc mặt đất; kéo đỉnh A để đổi chiều cao cột.',
    params: [P('h', 'Khoảng cách AH', 2, 8, 5, 0.5), P('hb', 'Hình chiếu HB', 0.5, 7, 3, 0.5), P('hc', 'Hình chiếu HC', 0.5, 7, 5.5, 0.5), CHK('compa', 'Vẽ đường tròn tâm A, bán kính AH', false)],
    draw(D, s, set) {
      const y = 0.03, A = V(0, s.h, 0), H = V(0, y, 0), B = V(-s.hb, y, 0), C = V(s.hc, y, 0), AB = Math.hypot(s.h, s.hb), AC = Math.hypot(s.h, s.hc);
      D.line(V(-8, y, 0), V(8, y, 0)); D.line(A, H, 'teal', 0.1); D.line(A, B, 'red', 0.07); D.line(A, C, 'yellow', 0.07); D.right(H, X(), Y()); D.dot(A); D.dot(H); if (s.compa) D.curve(A, s.h - y, X(), Y(), 'teal', 0.03);
      D.label(V(0, s.h + 0.5, 0), 'A', 'pt'); D.label(V(0, -0.5, 0.3), 'H', 'pt'); D.label(V(-s.hb, -0.5, 0.3), 'B', 'pt'); D.label(V(s.hc, -0.5, 0.3), 'C', 'pt'); D.label(V(8.4, 0, 0), 'd', 'pt');
      D.label(V(0, s.h * 0.45, 0), cm(s.h), 'dim'); D.label(mid(A, B).add(V(-0.8, 0.2, 0)), cm(AB), 'dim'); D.label(mid(A, C).add(V(0.8, 0.2, 0)), cm(AC), 'dim');
      const q = x => Math.max(0.5, Math.min(7, Math.round(x * 2) / 2)); D.handle(B, 'wall', x => set({ hb: q(-x) })); D.handle(C, 'wall', x => set({ hc: q(x) })); D.handle(A, 'wall', (x, h) => set({ h: within(h, 2, 8, 0.5) }));
      return { rows: [['Đường vuông góc AH', cm(s.h), 'teal'], ['Đường xiên AB', cm(AB), 'red'], ['Đường xiên AC', cm(AC), 'yellow'], ['Hình chiếu HB, HC', `${cm(s.hb)}, ${cm(s.hc)}`]], note: s.hb === s.hc ? 'HB = HC nên AB = AC. Đường vuông góc AH vẫn ngắn nhất.' : `AH < ${s.hb < s.hc ? 'AB < AC' : 'AC < AB'}. Đường vuông góc ngắn nhất trong mọi đường kẻ từ A đến d.` };
    },
    steps: ['Kéo B, C dọc mặt đất, tìm vị trí để dây ngắn nhất.', 'Bật đường tròn tâm A: vì sao B, C luôn nằm ngoài đường tròn?', 'Rút ra: đường vuông góc ngắn hơn mọi đường xiên.'],
    ask: ['Khoảng cách từ một điểm đến đường thẳng là gì?', 'Ví dụ thực tế về đường vuông góc ngắn nhất'],
    quiz: [
      () => { const h = ri(3, 8), k = ri(1, 4); return mcq(`Từ A kẻ AH vuông góc với d (H thuộc d), AH = ${h} cm. Điểm M thuộc d, M khác H. Độ dài nào AM không thể nhận?`, [`${h} cm`, `${h + k} cm`, `${h + k + 2} cm`, `${n1(h + 0.5)} cm`], `AM là đường xiên nên AM > AH = ${h} cm.`, 'So sánh đường xiên và đường vuông góc.', { h }); },
      () => mcq('Tam giác MNP vuông tại M. Cạnh nào lớn nhất?', ['NP', 'MN', 'MP', 'Chưa xác định được'], 'NP là cạnh huyền, đối diện góc vuông (góc lớn nhất).', 'Cạnh đối diện với góc lớn nhất là cạnh lớn nhất.', {})]
  },
  {
    id: 'trung-truc', group: 'Tam giác', name: 'Đường trung trực của đoạn thẳng', cam: [0, 1.569], flat: s => s.gap > 0 && s.gap < 100 ? null : 'top', tilt: [-0.45, 0.7], play: 'gap',
    lead: 'Điểm M trên đường trung trực luôn cách đều hai đầu đoạn thẳng.',
    keo: 'Kéo điểm M, điểm B; chạm nút gấp hoặc kéo tờ giấy bên phải để gấp.',
    params: [P('ab', 'Đoạn thẳng AB', 4, 12, 8, 0.5), P('y', 'Vị trí M dọc theo d', -4, 5, 3.5, 0.5), P('x', 'Độ lệch của M khỏi d', -3, 3, 0, 0.5), PC('gap', 'Gấp giấy theo d', 0)],
    draw(D, s, set) {
      const m = s.ab / 2, y = 0.03, O = fl(0, 0, y), F = p => rot(p, O, N(), -s.gap / 100 * Math.PI * 0.99), A = fl(-m, 0, y), B = F(fl(m, 0, y)), M = fl(s.x, s.y, y), w = Math.max(m, Math.abs(s.x)) + 0.9, y0 = Math.min(0, s.y) - 1.4, y1 = Math.max(0, s.y) + 1.1, on = !s.x;
      D.paper([[-w, y0], [0, y0], [0, y1], [-w, y1]].map(p => fl(...p, 0.01))); D.paper([[0, y0], [w, y0], [w, y1], [0, y1]].map(p => F(fl(...p, 0.01))));
      D.line(fl(0, y0 - 0.3, y), fl(0, y1 + 0.3, y), 'teal', 0.06); D.line(A, O); D.line(O, B); D.dot(A); D.dot(B); D.right(O, X().negate(), N()); D.tick(A, O, 1, A.clone().add(N())); D.tick(O, B, 1, F(fl(m, 1, y)));
      const MM = s.x > 0 ? F(M) : M; D.line(MM, A, 'red', 0.065); D.line(MM, B, on ? 'yellow' : 'ink', 0.065);
      if (A.distanceTo(B) < 0.3) D.label(outward(A, O), '$A \\equiv B$', 'pt'); else { D.label(outward(A, O), 'A', 'pt'); D.label(outward(B, O), 'B', 'pt'); } D.label(MM.clone().add(V(0.5, 0.3, -0.3)), 'M', 'pt'); D.label(fl(0, y1 + 0.8), 'd', 'pt'); D.label(fl(-0.5, -0.6), 'I', 'pt');
      if (s.gap < 2) D.handle(M, 'floor', (x, y2) => set({ x: Math.max(-3, Math.min(3, Math.round(x * 2) / 2)), y: Math.max(-4, Math.min(5, Math.round(y2 * 2) / 2)) })); else D.dot(MM, 'red', 0.16);
      const a = Math.hypot(s.x + m, s.y), b = Math.hypot(s.x - m, s.y);
      foldGrab(D, s, set, [[0, y0], [w, y0], [w, y1], [0, y1]].map(p => F(fl(...p, 0.01))), fl(0, (y0 + y1) / 2, y), X(), w * 0.62);
      if (s.gap < 2) D.handle(B, 'floor', px => set({ ab: within(2 * px, 4, 12, 0.5) }));
      return { rows: [['MA', cm(a), 'red'], ['MB', cm(b), 'yellow'], ['IA = IB', cm(m)]], note: on ? 'M thuộc đường trung trực của AB nên MA = MB.' : `MA ≠ MB nên M không thuộc đường trung trực. M gần ${a < b ? 'A' : 'B'} hơn.` };
    },
    steps: ['Đưa “Gấp giấy” về 0, kéo M ra khỏi d rồi so sánh MA, MB.', 'Đưa M về trên d và gấp giấy: MA có trùng MB không?', 'Phát biểu tính chất thuận và đảo của đường trung trực.'],
    ask: ['Cách dựng đường trung trực bằng thước và compa', 'Đặt trạm y tế cách đều hai xã ở đâu?'],
    quiz: [
      () => { const a = ri(4, 15); return { q: `M nằm trên đường trung trực của đoạn AB, MA = ${a} cm. Tính MB (cm).`, ans: a, unit: 'cm', hint: 'Điểm trên đường trung trực cách đều hai đầu đoạn thẳng.', sol: `MB = MA = ${a} cm.`, set: { x: 0, gap: 100 } }; },
      () => { const a = ri(2, 6); return { q: `Đường trung trực của AB cắt AB tại I, IA = ${a} cm. Tính AB (cm).`, ans: 2 * a, unit: 'cm', hint: 'I là trung điểm của AB.', sol: `AB = 2 · IA = ${2 * a} cm.`, set: { x: 0, ab: 2 * a, gap: 0 } }; }]
  },

  /* ================= QUAN HỆ, ĐỒNG QUY ================= */
  {
    id: 'bat-dang-thuc', group: 'Quan hệ trong tam giác', name: 'Bất đẳng thức tam giác', cam: [0, 0], flat: 'front', play: 'khep',
    lead: 'Ba thanh gỗ có khép lại thành tam giác được không? Hạ hai thanh bên để kiểm tra.',
    keo: 'Kéo đầu thanh đỏ và thanh vàng cho chạm nhau, hoặc dùng nút Xoay bên phải.',
    params: [P('a', 'Thanh BC', 2, 10, 7), P('b', 'Thanh CA', 1, 10, 5), P('c', 'Thanh AB', 1, 10, 4), PC('khep', 'Khép hai thanh lại', 55, { apply: s => { s.tay = 0; } }), TEMP('tay', 0, 0, 1), TEMP('e1', 0, 0, 180), TEMP('e2', 0, 0, 180)],
    draw(D, s, set) {
      const { a, b, c } = s, y = 0.12, B = V(-a / 2, y, 0), C = V(a / 2, y, 0), ok = a < b + c && b < a + c && c < a + b, flat = a === b + c || b === a + c || c === a + b, ac = x => Math.acos(Math.max(-1, Math.min(1, x)));
      const be = ac((a * a + c * c - b * b) / 2 / a / c), ga = ac((a * a + b * b - c * c) / 2 / a / b), t = s.khep / 100, st = 1.85, e1 = s.tay ? s.e1 * RAD : st + (be - st) * t, e2 = s.tay ? s.e2 * RAD : st + (ga - st) * t;
      const A1 = V(B.x + c * Math.cos(e1), y + c * Math.sin(e1), 0), A2 = V(C.x - b * Math.cos(e2), y + b * Math.sin(e2), 0);
      const gapEnds = A1.distanceTo(A2), closed = ok && (s.tay ? gapEnds < 0.02 : t > 0.98), z = ok && !(s.tay && !closed) ? 0 : 0.12;
      const up = ok ? 0 : 0.26 * t; if (z) { A1.z = z; A2.z = -z; A1.y += up; A2.y += up; }
      /* Nắm đầu thanh; bắt đầu từ đúng tư thế đang đứng. */
      const tayLen = () => { if (!s.tay) set({ tay: 1, e1: e1 / RAD, e2: e2 / RAD }); };
      /* Hai đầu thanh gần nhau thì khép khít lại. */
      const settle = () => {
        const p = { x: B.x + c * Math.cos(s.e1 * RAD), y: c * Math.sin(s.e1 * RAD) }, q = { x: C.x - b * Math.cos(s.e2 * RAD), y: b * Math.sin(s.e2 * RAD) };
        if (ok && Math.hypot(p.x - q.x, p.y - q.y) < 0.7) set({ e1: be / RAD, e2: ga / RAD });
      };
      const stick = (end, key, angle) => D.grab(end, null, () => {
        tayLen();
        return { refit: false, move: g => { const q = g.wall(end.z); if (q) set({ [key]: Math.max(0, Math.min(180, angle(q))) }); }, drop: settle };
      });
      /* Chạm: hạ thanh xuống 15°, hết cỡ thì dựng lại. Kéo: xoay từ từ. */
      const rod = (key, label) => ({ icon: 'turn', label, tap: () => { const now = s.tay ? s[key] : (key === 'e1' ? e1 : e2) / RAD; tayLen(); glide(s, set, key, now < 1 ? 105 : Math.max(0, now - 15), 0.01, 300); }, drag: () => { tayLen(); const v0 = s[key]; return { move: (dx, dy) => set({ [key]: Math.max(0, Math.min(180, v0 - (dx + dy) * 0.4)) }), drop: settle }; } });
      D.dock('right', { title: 'Xoay', items: [rod('e1', 'thanh AB'), rod('e2', 'thanh CA')] });
      stick(A1, 'e1', q => Math.atan2(q.y - y, q.x - B.x) / RAD); stick(A2, 'e2', q => Math.atan2(q.y - y, C.x - q.x) / RAD);
      D.line(B, C, 'ink', 0.11); D.line(V(B.x, y + up, z), A1, 'red', 0.11); D.line(V(C.x, y + up, -z), A2, 'yellow', 0.11); D.dot(B, 'ink', 0.18); D.dot(C, 'ink', 0.18);
      D.label(V(0, -0.35, 0.5), 'BC = ' + cm(a), 'dim'); D.label(mid(B, A1).add(V(-0.7, 0.25, 0)), cm(c), 'dim'); D.label(mid(C, A2).add(V(0.7, 0.25, 0)), cm(b), 'dim'); D.label(B.clone().add(V(-0.5, -0.2, 0.2)), 'B', 'pt'); D.label(C.clone().add(V(0.5, -0.2, 0.2)), 'C', 'pt');
      if (closed) { D.paper([B, C, A1], 'teal', 0.35); D.label(A1.clone().add(V(0, 0.5, 0)), 'A', 'pt'); }
      const [x, p, q] = [a, b, c].sort((m, n) => n - m), miss = x - p - q;
      return { rows: [['BC + CA > AB', `${a + b} ${a + b > c ? '>' : a + b === c ? '=' : '<'} ${c}  ${a + b > c ? 'đúng' : 'sai'}`], ['AB + BC > CA', `${a + c} ${a + c > b ? '>' : a + c === b ? '=' : '<'} ${b}  ${a + c > b ? 'đúng' : 'sai'}`], ['AB + CA > BC', `${b + c} ${b + c > a ? '>' : b + c === a ? '=' : '<'} ${a}  ${b + c > a ? 'đúng' : 'sai'}`], ['Kiểm tra nhanh', `cạnh lớn nhất ${x}, tổng hai cạnh kia ${p + q}`]],
        note: ok && s.tay && !closed ? `Hai đầu thanh còn cách nhau ${cm(gapEnds)}. Kéo tiếp cho chúng chạm nhau.` : ok ? 'Khép được: mỗi cạnh nhỏ hơn tổng hai cạnh còn lại.' : flat ? 'Ba điểm thẳng hàng: hai thanh nằm rạp lên thanh thứ ba, không tạo thành tam giác.' : `Không khép được: thiếu ${cm(miss)} để hai đầu thanh chạm nhau.` };
    },
    steps: ['Dự đoán: bộ 7, 5, 4 có tạo thành tam giác không? Bộ 9, 4, 3 thì sao?', 'Khép hai thanh để kiểm tra từng dự đoán, ghi vào bảng đúng/sai.', 'Tìm quy tắc kiểm tra nhanh chỉ cần một phép so sánh.'],
    ask: ['Biết hai cạnh 3 cm và 7 cm, cạnh thứ ba nằm trong khoảng nào?', 'Đặt mô hình thành bộ ba không tạo được tam giác và giải thích'],
    quiz: [
      () => { const a = ri(2, 7), b = ri(2, 7), ok = ri(0, 1), c = ok ? ri(Math.abs(a - b) + 1, Math.min(10, a + b - 1)) : Math.min(10, a + b + ri(0, 2)), real = c < a + b && c > Math.abs(a - b); return mcq(`Ba độ dài ${a} cm, ${b} cm, ${c} cm có là ba cạnh của một tam giác không?`, real ? ['Có', 'Không'] : ['Không', 'Có'], `So sánh cạnh lớn nhất ${Math.max(a, b, c)} với tổng hai cạnh kia ${a + b + c - Math.max(a, b, c)}.`, 'So sánh độ dài lớn nhất với tổng hai độ dài còn lại.', { a, b, c, khep: 100 }); },
      () => { const x = ri(1, 3), y = ri(2 * x + 1, 9); return { q: `Tam giác cân có hai cạnh dài ${x} cm và ${y} cm. Tính chu vi (cm).`, ans: 2 * y + x, unit: 'cm', hint: `Cạnh thứ ba là ${x} hay ${y}? Kiểm tra bất đẳng thức tam giác.`, sol: `${x} + ${x} < ${y} nên cạnh thứ ba phải là ${y} cm. Chu vi = ${y} + ${y} + ${x} = ${2 * y + x} cm.`, set: { a: Math.max(2, x), b: y, c: y, khep: 100 } }; }]
  },
  {
    id: 'dong-quy', group: 'Quan hệ trong tam giác', name: 'Các đường đồng quy', cam: [0, 1.569], flat: s => s.kim ? null : 'top', tilt: [-0.2, 0.85], play: null,
    lead: 'Trọng tâm, tâm nội tiếp, tâm ngoại tiếp, trực tâm: đặt thử tấm bìa lên mũi kim.',
    keo: 'Kéo các đỉnh; khi đặt lên mũi kim, kéo mũi kim để tìm điểm thăng bằng.',
    params: [SEL('loai', 'Loại đường', { tt: 'Ba đường trung tuyến', pg: 'Ba đường phân giác', tr: 'Ba đường trung trực', dc: 'Ba đường cao' }, 'tt', { apply: s => { s.ghim = 0; } }), ...triParams, CHK('kim', 'Đặt tấm bìa lên mũi kim', false, { look: [-0.3, 0.32], apply: s => { s.ghim = 0; } }), TEMP('ghim', 0, 0, 1), TEMP('px', 0, -20, 20), TEMP('py', 0, -20, 20)],
    draw(D, s, set) {
      const [A, B, C] = triPts(s, 0.03), a = B.distanceTo(C), b = C.distanceTo(A), c = A.distanceTo(B), k = s.loai, G = A.clone().add(B).add(C).divideScalar(3);
      const foot = (p, u, v) => { const d = v.clone().sub(u); return u.clone().addScaledVector(d, p.clone().sub(u).dot(d) / d.lengthSq()); }, w3 = (x, y, z) => A.clone().multiplyScalar(x).addScaledVector(B, y).addScaledVector(C, z).divideScalar(x + y + z);
      const cA = Math.cos(angAt(A, B, C) * RAD), cB = Math.cos(angAt(B, A, C) * RAD), cC = Math.cos(angAt(C, A, B) * RAD);
      const Q = { tt: G, pg: w3(a, b, c), tr: w3(a * cA, b * cB, c * cC) }; Q.dc = A.clone().add(B).add(C).addScaledVector(Q.tr, -2); const I = Q[k], nm = { tt: 'G', pg: 'I', tr: 'O', dc: 'H' }[k];
      /* Mũi kim đứng ở điểm đặc biệt đang chọn, trừ khi học sinh đã kéo nó đi chỗ khác. */
      const pin = s.kim && s.ghim ? fl(s.px, s.py, 0.03) : I;
      const off = G.clone().sub(pin), L = off.length(), tilt = s.kim ? Math.min(0.55, L * 0.22) : 0, ax = L > 1e-3 ? V(off.z, 0, -off.x).negate() : X(), up = s.kim ? 3 : 0;
      const T = p => { const q = tilt ? rot(p, pin, ax, -tilt) : p.clone(); q.y += up; return q; }; { const g = T(G); if (tilt && g.y > T(pin).y) ax.negate(); }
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
      if (s.kim) {
        D.line(V(pin.x, 0, pin.z), V(pin.x, 2.95, pin.z), 'ink', 0.07); D.dot(V(pin.x, 0.05, pin.z), 'ink', 0.3);
        D.grab(V(pin.x, 0.4, pin.z), null, () => ({ refit: false,
          move: g => { const q = g.floor(0.4); if (q) set({ ghim: 1, px: within(q.x, -9, 9, 0.01), py: within(q.y, -7, 7, 0.01) }); },
          drop: () => { if (Math.hypot(s.px - G.x, s.py + G.z) < 0.35) set({ px: G.x, py: -G.z }); } }));
      } else triHandles(D, s, set);
      const AM = A.distanceTo(mid(B, C)), mx = Math.max(...[cA, cB, cC].map(x => Math.acos(x) / RAD)), where = mx > 90.4 ? 'nằm ngoài tam giác (tam giác tù)' : mx > 89.6 ? (k === 'dc' ? 'trùng đỉnh góc vuông' : 'là trung điểm cạnh huyền') : 'nằm trong tam giác (tam giác nhọn)';
      const rows = { tt: [['Trung tuyến AM', cm(AM)], ['AG', cm(ds[0]), 'red'], ['Tỉ số AG : AM', `${n1(ds[0])} : ${n1(AM)} = 2/3`], ['BG, CG', `${cm(ds[1])}, ${cm(ds[2])}`]], pg: [['Khoảng cách từ I đến BC', cm(ds[0]), 'red'], ['Khoảng cách từ I đến CA', cm(ds[1]), 'yellow'], ['Khoảng cách từ I đến AB', cm(ds[2]), 'teal']], tr: [['OA', cm(ds[0])], ['OB', cm(ds[1])], ['OC', cm(ds[2])], ['Vị trí của O', where]], dc: [['Đường cao từ A', cm(ds[0]), 'red'], ['Đường cao từ B', cm(ds[1]), 'yellow'], ['Đường cao từ C', cm(ds[2]), 'teal'], ['Vị trí của H', where]] }[k];
      const base = { tt: 'Ba đường trung tuyến đồng quy tại trọng tâm G, AG = ⅔ AM.', pg: 'I cách đều ba cạnh: tâm đường tròn nội tiếp.', tr: 'O cách đều ba đỉnh: tâm đường tròn ngoại tiếp.', dc: `Ba đường cao đồng quy tại trực tâm H, ${where}.` }[k];
      return { rows, note: s.kim && s.ghim ? (L < 0.06 ? 'Thăng bằng rồi! Mũi kim đang đặt đúng trọng tâm.' : `Tấm bìa nghiêng: mũi kim cách trọng tâm ${cm(L)}. Kéo mũi kim để tìm điểm thăng bằng.`) : s.kim ? (L < 0.06 ? `Tấm bìa thăng bằng vì mũi kim đặt đúng trọng tâm.` : `Tấm bìa nghiêng: ${nm} cách trọng tâm ${cm(L)}. Chỉ trọng tâm mới giữ thăng bằng.`) : base };
    },
    steps: ['Chọn từng loại đường, kéo các đỉnh: ba đường có luôn gặp nhau không?', 'Đặt tấm bìa lên mũi kim ở từng điểm. Điểm nào giữ thăng bằng?', 'Thử tam giác tù, vuông, đều và ghi vị trí của bốn điểm vào bảng.'],
    ask: ['Khi nào bốn điểm đặc biệt trùng nhau?', 'Muốn đặt vòi phun nước cách đều ba lối đi thì dùng điểm nào?'],
    quiz: [
      () => { const m = ri(2, 8) * 3; return { q: `G là trọng tâm tam giác ABC, trung tuyến AM = ${m} cm. Tính AG (cm).`, ans: m * 2 / 3, unit: 'cm', hint: 'AG = 2/3 · AM.', sol: `AG = 2/3 · ${m} = ${m * 2 / 3} cm.`, set: { loai: 'tt', kim: false } }; },
      () => { const g = ri(2, 8); return { q: `G là trọng tâm tam giác ABC, AM là trung tuyến, GM = ${g} cm. Tính AG (cm).`, ans: 2 * g, unit: 'cm', hint: 'GM bằng một phần ba AM.', sol: `AG = 2 · GM = ${2 * g} cm.`, set: { loai: 'tt', kim: false } }; },
      () => mcq('Điểm nào cách đều ba cạnh của tam giác?', ['Giao điểm ba đường phân giác', 'Giao điểm ba đường trung trực', 'Trọng tâm', 'Trực tâm'], 'Giao điểm ba đường phân giác là tâm đường tròn nội tiếp, tiếp xúc cả ba cạnh.', 'Cách đều ba cạnh khác với cách đều ba đỉnh.', { loai: 'pg', kim: false }),
      () => mcq('Ba nhà ở ba đỉnh một tam giác muốn đào giếng cách đều cả ba. Giếng đặt ở đâu?', ['Giao điểm ba đường trung trực', 'Giao điểm ba đường phân giác', 'Trọng tâm', 'Trực tâm'], 'Giao điểm ba đường trung trực cách đều ba đỉnh.', 'Điểm cách đều hai đầu một đoạn thẳng nằm trên đường nào?', { loai: 'tr', kim: false })]
  }
];
