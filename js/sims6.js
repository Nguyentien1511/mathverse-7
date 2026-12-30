/* Bài 34 và Bài 35: mỗi tính chất đồng quy một mô phỏng, dựng từng bước bằng chuyển động
   để học sinh tự thấy: trung tuyến (trọng tâm chia 2 : 1), phân giác, trung trực, đường cao. */
{
  const GQ = 'Quan hệ trong tam giác';
  const cu = SIMS.find(m => m.id === 'dong-quy'), cauGieng = SIMS.find(m => m.id === 'dong-quy-cao').quiz[0]; // câu “đào giếng” có sẵn

  const kep = x => Math.max(0, Math.min(1, x));
  const chan = (p, u, v) => { const d = v.clone().sub(u); return u.clone().addScaledVector(d, p.clone().sub(u).dot(d) / d.lengthSq()); };
  const vuongGoc = d => V(-d.z, 0, d.x).normalize();
  const giua = pts => pts.reduce((m, p) => m.add(p), V(0, 0, 0)).divideScalar(pts.length);
  /** Đoạn thẳng đang được vẽ dần: phần f (0 đến 1) tính từ a. */
  const veDan = (D, a, b, f, c, w = 0.055) => { if (f > 0.001) D.line(a, a.clone().lerp(b, f), c, w); };

  /* ---- Các bước dựng: giá trị ẩn t chạy từ 0 đến 100 ---- */
  const BUOC = { k: 't', label: 'Bước dựng', v: 0, min: 0, max: 100, step: 0.25, hidden: true, unit: '' };
  const buoc = (s, N) => { const k = s.t / 100 * N, xong = Math.floor(k + 0.02); /* Đoạn dư do làm tròn coi như chưa bắt đầu hoặc đã xong. */
    return { k, xong, f: i => { const x = kep(k - (i - 1)); return x < 0.03 ? 0 : x > 0.97 ? 1 : x; } }; };
  const nutBuoc = (D, s, set, N) => {
    const k = s.t / 100 * N, toi = n => glide(s, set, 't', Math.max(0, Math.min(N, n)) * 100 / N, 0.25, 1100);
    D.dock('right', { title: `Bước ${Math.floor(k + 0.02)}`, items: [
      { icon: 'next', label: 'Tiếp', tap: () => toi(Math.floor(k + 0.02) + 1) },
      { icon: 'prev', label: 'Lùi', tap: () => toi(Math.ceil(k - 0.02) - 1) }] });
  };

  /* ---- Tam giác kéo được; bật lưới thì đỉnh nhảy đúng vào giao điểm ô ---- */
  const hinhLuoi = { ax: 0, ay: 5, bx: -4, by: -4, cx: 4, cy: -4 };
  const dangTG = (luoi) => SEL('dang', 'Dạng tam giác', { nhon: 'Nhọn', vuong: 'Vuông', tu: 'Tù', can: 'Cân', deu: 'Đều', ...(luoi ? { luoi: 'Trên lưới ô vuông (HĐ2)' } : {}), tuy: 'Tự kéo' }, 'nhon', {
    apply: s => { if (s.dang === 'luoi') Object.assign(s, hinhLuoi); else if (triShapes[s.dang]) Object.assign(s, triShapes[s.dang]); if (luoi && s.dang !== 'tuy') s.luoi = s.dang === 'luoi'; } });
  const toaDo = triParams.slice(1);
  const keoDinh = (D, s, set) => ['a', 'b', 'c'].forEach(k => D.handle(fl(s[k + 'x'], s[k + 'y'], 0.06), 'floor', (x, y) => {
    const q = s.luoi ? 1 : 4, n = { ...s, [k + 'x']: Math.max(-9, Math.min(9, Math.round(x * q) / q)), [k + 'y']: Math.max(-7, Math.min(7, Math.round(y * q) / q)) };
    if (Math.abs((n.bx - n.ax) * (n.cy - n.ay) - (n.cx - n.ax) * (n.by - n.ay)) > 8) set({ ...n, dang: 'tuy' });
  }));
  /** Vẽ tam giác, tên đỉnh và giữ khung nhìn không đổi giữa các bước. */
  const tamGiac = (D, tri, o = 1) => {
    D.paper(tri, 'paper', o);
    tri.forEach((p, i) => D.line(p, tri[(i + 1) % 3], 'ink', 0.065));
    const g = giua(tri);
    tri.forEach((p, i) => { D.label(outward(p, g, 0.65), 'ABC'[i], 'pt'); D.grow(outward(p, g, 1)); });
  };
  const veLuoi = (D, tri) => {
    const xs = tri.map(p => p.x), zs = tri.map(p => p.z);
    const x0 = Math.floor(Math.min(...xs)) - 1, x1 = Math.ceil(Math.max(...xs)) + 1, z0 = Math.floor(Math.min(...zs)) - 1, z1 = Math.ceil(Math.max(...zs)) + 1;
    for (let x = x0; x <= x1; x++) D.stroke(V(x, 0.045, z0), V(x, 0.045, z1), 'grid5', 0.022);
    for (let z = z0; z <= z1; z++) D.stroke(V(x0, 0.045, z), V(x1, 0.045, z), 'grid5', 0.022);
    D.grow(V(x0, 0, z0), V(x1, 0, z1));
  };

  /* ================= Ba đường trung tuyến ================= */
  const N_TT = 6;
  function veTrungTuyen(D, s, set) {
    const [A, B, C] = triPts(s, 0.03), tri = [A, B, C], G = giua(tri), { k, xong, f } = buoc(s, N_TT);
    const M = mid(B, C), Nc = mid(C, A), Pc = mid(A, B), chanTT = [M, Nc, Pc], mau = ['red', 'yellow', 'teal'], doi = [[B, C], [C, A], [A, B]];
    tamGiac(D, tri);
    if (s.luoi) veLuoi(D, tri);

    /* Sáu tam giác nhỏ có diện tích bằng nhau (phần mở rộng). */
    if (s.sau && k >= 3.98) {
      const vong = [A, Pc, B, M, C, Nc], S = Math.abs((s.bx - s.ax) * (s.cy - s.ay) - (s.cx - s.ax) * (s.by - s.ay)) / 2;
      vong.forEach((p, i) => { const q = vong[(i + 1) % 6], mau6 = [p, q, G].map(x => x.clone().setY(0.038));
        D.paper(mau6, i % 2 ? 'teal' : 'yellow', 0.3); D.label(giua([p, q, G]), n1(S / 6), 'dem'); });
      tri.forEach((p, i) => D.line(p, tri[(i + 1) % 3], 'ink', 0.065));
    }

    /* Bước 1: trung điểm ba cạnh. */
    chanTT.forEach((e, i) => {
      if (f(1) < (i + 1) / 4) return;
      const [u, v] = doi[i];
      D.tick(u, e, i + 1, tri[i]); D.tick(e, v, i + 1, tri[i]);
      D.dot(e, mau[i], 0.12); D.label(outward(e, tri[i], 0.55), 'MNP'[i], 'pt');
    });
    /* Bước 2, 3, 4: vẽ dần từng trung tuyến. */
    tri.forEach((p, i) => veDan(D, p, chanTT[i], f(i + 2), mau[i]));
    if (f(3) > 0.66) { D.dot(G, 'red', k < 4 ? 0.2 + 0.08 * Math.sin(k * 14) : 0.18); D.label(G.clone().add(V(0.5, 0, 0.42)), 'G', 'pt'); }

    /* Bước 5, 6: trọng tâm chia mỗi trung tuyến thành 2 phần và 1 phần. */
    const chiaBa = (p, e, ro, vach) => {
      const d = e.clone().sub(p).divideScalar(3), Q1 = p.clone().add(d), n = vuongGoc(d);
      const nang = q => q.clone().setY(0.07);
      D.line(nang(p), nang(G), 'red', 0.13 * ro); D.line(nang(G), nang(e), 'teal', 0.13 * ro);
      for (const q of vach ? [Q1, G] : [Q1]) D.line(nang(q).addScaledVector(n, -0.3), nang(q).addScaledVector(n, 0.3), 'ink', 0.06);
    };
    if (f(5) > 0) {
      const g = f(5), d = M.clone().sub(G), n = vuongGoc(d), lech = n.x > 0 ? n : n.clone().negate();
      chiaBa(A, M, 1, true);
      const o = lech.clone().multiplyScalar(0.6), xoay = kep(g / 0.45), day = kep((g - 0.55) / 0.45);
      const net = (a, b) => { const ho = b.clone().sub(a).normalize().multiplyScalar(0.11); D.line(a.clone().add(o).add(ho).setY(0.09), b.clone().add(o).sub(ho).setY(0.09), 'teal', 0.11); for (const q of [a, b]) D.line(q.clone().add(o).addScaledVector(lech, -0.2).setY(0.09), q.clone().add(o).addScaledVector(lech, 0.2).setY(0.09), 'ink', 0.05); };
      /* Đoạn GM gốc, rồi một bản sao lật quanh G, rồi một bản sao nữa đẩy tiếp đến A. */
      net(G, M);
      const dau = rot(M, G, Y(), Math.PI * xoay);
      if (g > 0.02) net(G, dau);
      if (day > 0) net(G.clone().addScaledVector(d, -day), G.clone().addScaledVector(d, -1 - day));
      /* Mỗi mảnh mang tên GM, để thấy có đúng hai mảnh như thế trên AG. */
      const ten = q => D.label(q.add(lech.clone().multiplyScalar(1.15)), 'GM', 'dem teal');
      ten(mid(G, M)); if (g >= 0.45) ten(G.clone().addScaledVector(d, -0.5)); if (g >= 0.99) ten(G.clone().addScaledVector(d, -1.5));
      if (g > 0.98 && k < 5.98) D.label(G.clone().addScaledVector(d, -1).add(lech.clone().multiplyScalar(2.9)), 'AG = 2 · GM', 'dim');
    }
    if (f(6) > 0) { const g = f(6); if (g > 0.3) chiaBa(B, Nc, 0.85); if (g > 0.65) chiaBa(C, Pc, 0.85); }
    /* Số đo ngay trên trung tuyến AM. */
    const AM = A.distanceTo(M), d3 = M.clone().sub(A), nAM = vuongGoc(d3), trai = nAM.x > 0 ? nAM.clone().negate() : nAM;
    if (k >= 4.98) {
      D.label(mid(A, G).addScaledVector(trai, 1.2), `AG = ${n1(AM * 2 / 3)}`, 'dim red');
      D.label(mid(G, M).addScaledVector(trai, 1.2), `GM = ${n1(AM / 3)}`, 'dim teal');
    }
    /* Đếm ô: khi AM nằm đúng theo hàng hoặc cột của lưới. */
    const thang = Math.abs(d3.x) < 0.01 || Math.abs(d3.z) < 0.01, oO = Math.round(AM), demDuoc = s.luoi && thang && Math.abs(AM - oO) < 0.01 && oO <= 16;
    if (demDuoc && k >= 4.98) for (let i = 1; i <= oO; i++) {
      const q = A.clone().lerp(M, (i - 0.5) / oO).addScaledVector(trai, 0.42);
      D.label(q, String(i), i - 0.5 < oO * 2 / 3 ? 'dem red' : 'dem teal');
    }
    keoDinh(D, s, set); nutBuoc(D, s, set, N_TT);

    const BN = B.distanceTo(Nc), CP = C.distanceTo(Pc), rows = [];
    if (k < 1.98) rows.push(['Trung điểm', 'M, N, P chia đôi ba cạnh']);
    else rows.push(['Trung tuyến AM', cm(AM)]);
    if (k >= 3.98) rows.push(['AG', cm(AM * 2 / 3), 'red'], ['GM', cm(AM / 3), 'teal']);
    if (k >= 4.98) rows.push(['AG : GM', '2 : 1'], ['AG : AM', '2 : 3']);
    if (k >= 5.98) rows.push(['BG, GN', `${cm(BN * 2 / 3)}, ${cm(BN / 3)}`], ['CG, GP', `${cm(CP * 2 / 3)}, ${cm(CP / 3)}`]);
    if (demDuoc && k >= 4.98) rows.push(['Đếm ô trên AM', `AG = ${n1(oO * 2 / 3)} ô, GM = ${n1(oO / 3)} ô`]);
    const note = k < 0.02 ? 'Tam giác ABC. Bấm “Tiếp” hoặc “Chạy mô phỏng” để dựng từng đường.'
      : xong < 1 ? 'Lấy trung điểm ba cạnh.'
      : xong === 1 ? (k > 1.02 ? 'Nối đỉnh A với trung điểm M của cạnh đối diện.' : 'M, N, P là trung điểm ba cạnh BC, CA, AB.')
      : xong === 2 ? (k > 2.02 ? 'Vẽ tiếp trung tuyến BN.' : 'AM nối đỉnh A với trung điểm M: đó là một đường trung tuyến.')
      : xong === 3 ? (k > 3.02 ? 'Trung tuyến CP có đi qua G không?' : 'AM và BN cắt nhau tại G. Đoán xem trung tuyến thứ ba có đi qua G không.')
      : xong === 4 ? (k > 4.02 ? 'Lật đoạn GM quanh G rồi đẩy tiếp: vừa đủ hai đoạn để phủ kín AG.' : 'CP cũng đi qua G: ba đường trung tuyến đồng quy tại trọng tâm G. Kéo một đỉnh để kiểm tra.')
      : xong === 5 ? 'AG dài đúng bằng hai đoạn GM: AG = 2 · GM, nên AG = ⅔ AM.'
      : 'Trọng tâm chia mỗi trung tuyến theo tỉ số 2 : 1 tính từ đỉnh: AG = ⅔ AM, BG = ⅔ BN, CG = ⅔ CP.';
    return { rows, note: s.sau && k >= 3.98 ? 'Ba trung tuyến chia tam giác thành sáu tam giác nhỏ có diện tích bằng nhau, nên G là điểm thăng bằng.' : note };
  }

  /* ================= Ba đường phân giác ================= */
  const N_PG = 5;
  function vePhanGiac(D, s, set) {
    const [A, B, C] = triPts(s, 0.03), tri = [A, B, C], { k, xong, f } = buoc(s, N_PG);
    const a = B.distanceTo(C), b = C.distanceTo(A), c = A.distanceTo(B), I = A.clone().multiplyScalar(a).addScaledVector(B, b).addScaledVector(C, c).divideScalar(a + b + c);
    const chanPG = [B.clone().lerp(C, c / (b + c)), C.clone().lerp(A, a / (c + a)), A.clone().lerp(B, b / (a + b))], mau = ['red', 'yellow', 'teal'];
    const r = I.distanceTo(chan(I, B, C));
    tamGiac(D, tri);
    /* Bước 1 đến 3: mỗi đường phân giác chia một góc thành hai góc bằng nhau. */
    tri.forEach((p, i) => {
      const g = f(i + 1); if (g <= 0) return;
      const u = tri[(i + 1) % 3], v = tri[(i + 2) % 3], e = chanPG[i], R = 1.05 + i * 0.12;
      for (const q of [u, v]) D.wedge(p.clone().setY(0.045), q.clone().sub(p), e.clone().sub(p), R, mau[i], 0.45);
      veDan(D, p, e, g, mau[i]);
      const nua = angAt(p, u, v) / 2;
      if (g > 0.95 && k < 3.98 && !s.thu) for (const q of [u, v]) D.deg(p, q.clone().sub(p), e.clone().sub(p), R, `${n1(nua, 1)}°`);
      if (g > 0.95) { D.dot(e, mau[i], 0.09); D.label(outward(e, p, 0.5), 'DEF'[i], 'pt'); }
    });
    if (f(2) > 0.66) { D.dot(I, 'red', k < 3 ? 0.2 + 0.08 * Math.sin(k * 14) : 0.18); D.label(I.clone().add(V(0.42, 0, -0.45)), 'I', 'pt'); }
    /* Bước 4: ba đoạn vuông góc từ I đến ba cạnh. */
    const canh = [[B, C], [C, A], [A, B]];
    if (f(4) > 0) canh.forEach(([u, v], i) => {
      const H = chan(I, u, v), g = f(4);
      veDan(D, I.clone().setY(0.08), H.clone().setY(0.08), g, 'ink', 0.075);
      if (g > 0.95) { D.right(H, I.clone().sub(H), u.clone().sub(H), 0.35); D.tick(I.clone().setY(0.08), H.clone().setY(0.08), 1, u); D.dot(H, 'ink', 0.1);
        if (k < 4.98) D.label(mid(I, H).addScaledVector(vuongGoc(H.clone().sub(I)), 0.6), n1(r), 'dim'); }
    });
    /* Bước 5: com pa quay một vòng quanh I, chạm đúng ba cạnh. */
    if (f(5) > 0) {
      const g = f(5), H = chan(I, B, C), dau = H.clone().sub(I), n = Math.max(1, Math.round(72 * g));
      let p = H.clone().setY(0.08);
      for (let i = 1; i <= n; i++) { const q = I.clone().add(dau.clone().applyAxisAngle(Y(), g * i / n * 2 * Math.PI)).setY(0.08); D.line(p, q, 'red', 0.05); p = q; }
      if (g < 0.999) { D.line(I.clone().setY(0.1), p.clone().setY(0.1), 'red', 0.08); D.dot(p, 'red', 0.13); }
    }
    for (let i = 0; i < 4; i++) D.grow(I.clone().add(V(Math.cos(i * Math.PI / 2) * r, 0, Math.sin(i * Math.PI / 2) * r)));
    /* Thử một điểm khác: ba khoảng cách có bằng nhau không? */
    let thu = null;
    if (s.thu) {
      const Q = fl(s.qx, s.qy, 0.09), ds = canh.map(([u, v]) => Q.distanceTo(chan(Q, u.clone().setY(0.09), v.clone().setY(0.09))));
      canh.forEach(([u, v], i) => { const H = chan(Q, u.clone().setY(0.09), v.clone().setY(0.09)); D.dash(Q, H, mau[i], 0.075); if (ds[i] > 0.5) D.right(H, Q.clone().sub(H), u.clone().setY(0.09).sub(H), 0.28); D.label(mid(Q, H), n1(ds[i]), 'dim'); });
      D.label(Q.clone().add(V(-0.5, 0, -0.35)), 'Q', 'pt');
      D.handle(Q, 'floor', (x, y) => { const q = fl(x, y); set(Math.hypot(q.x - I.x, q.z - I.z) < 0.35 ? { qx: I.x, qy: -I.z } : { qx: within(x, -9, 9, 0.05), qy: within(y, -7, 7, 0.05) }); });
      thu = { ds, tai: Math.hypot(Q.x - I.x, Q.z - I.z) < 0.02 };
    }
    keoDinh(D, s, set); nutBuoc(D, s, set, N_PG);
    const goc = i => angAt(tri[i], tri[(i + 1) % 3], tri[(i + 2) % 3]);
    const rows = thu ? [['Từ Q đến BC', cm(thu.ds[0]), 'red'], ['Từ Q đến CA', cm(thu.ds[1]), 'yellow'], ['Từ Q đến AB', cm(thu.ds[2]), 'teal']]
      : k >= 3.98 ? [['Khoảng cách từ I đến BC', cm(r)], ['Khoảng cách từ I đến CA', cm(r)], ['Khoảng cách từ I đến AB', cm(r)]]
      : [0, 1, 2].filter(i => k >= i + 0.98).map(i => [`Hai nửa góc ${'ABC'[i]}`, `${n1(goc(i) / 2, 1)}° và ${n1(goc(i) / 2, 1)}°`, mau[i]]);
    const note = thu ? (thu.tai ? 'Q trùng I: ba khoảng cách bằng nhau.' : 'Kéo Q: chỉ tại một điểm ba khoảng cách mới bằng nhau. Đó là điểm nào?')
      : k < 0.02 ? 'Tam giác ABC. Bấm “Tiếp” hoặc “Chạy mô phỏng” để dựng từng đường.'
      : xong < 2 ? 'AD chia góc A thành hai góc bằng nhau: đó là một đường phân giác.'
      : xong === 2 ? 'AD và BE cắt nhau tại I. Đường phân giác thứ ba có đi qua I không?'
      : xong === 3 ? 'CF cũng đi qua I: ba đường phân giác đồng quy tại I.'
      : xong === 4 ? 'I cách đều ba cạnh của tam giác.'
      : 'Đường tròn tâm I chạm đúng cả ba cạnh, vì I cách đều ba cạnh.';
    return { rows, note };
  }

  /* ================= Ba đường trung trực ================= */
  const N_TR = 5;
  const tamNgoai = (A, B, C) => {
    const d = 2 * (A.x * (B.z - C.z) + B.x * (C.z - A.z) + C.x * (A.z - B.z)), q = p => p.x * p.x + p.z * p.z;
    return V((q(A) * (B.z - C.z) + q(B) * (C.z - A.z) + q(C) * (A.z - B.z)) / d, A.y, (q(A) * (C.x - B.x) + q(B) * (A.x - C.x) + q(C) * (B.x - A.x)) / d);
  };
  const gocTu = tri => Math.max(...tri.map((p, i) => angAt(p, tri[(i + 1) % 3], tri[(i + 2) % 3])));
  function veTrungTruc(D, s, set) {
    const [A, B, C] = triPts(s, 0.03), tri = [A, B, C], { k, xong, f } = buoc(s, N_TR), O = tamNgoai(A, B, C), R = O.distanceTo(A), mau = ['red', 'yellow', 'teal'];
    const canh = [[B, C], [C, A], [A, B]], lon = gocTu(tri);
    tamGiac(D, tri);
    /* Bước 1 đến 3: đường vuông góc với mỗi cạnh tại trung điểm. */
    canh.forEach(([u, v], i) => {
      const g = f(i + 1); if (g <= 0) return;
      const M = mid(u, v); let n = vuongGoc(v.clone().sub(u)); if (n.dot(tri[i].clone().sub(M)) < 0) n.negate();
      const t = O.clone().sub(M).dot(n), dau = Math.min(t, 0) - 1.3, cuoi = Math.max(t, 0) + 1.3;
      const P0 = M.clone().addScaledVector(n, dau).setY(0.06), P1 = M.clone().addScaledVector(n, cuoi).setY(0.06);
      D.tick(u, M, i + 1, tri[i]); D.tick(M, v, i + 1, tri[i]); D.dot(M, mau[i], 0.11);
      veDan(D, P0, P1, g, mau[i]);
      if (g > 0.9) D.right(M, n, v.clone().sub(M), 0.38);
      D.grow(P0, P1);
    });
    if (f(2) > 0.66) { D.dot(O, 'red', k < 3 ? 0.2 + 0.08 * Math.sin(k * 14) : 0.18); D.label(O.clone().add(V(0.5, 0, -0.35)), 'O', 'pt'); }
    /* Bước 4: ba đoạn từ O đến ba đỉnh dài bằng nhau. */
    if (f(4) > 0) tri.forEach((p, i) => { const g = f(4); veDan(D, O.clone().setY(0.085), p.clone().setY(0.085), g, 'ink', 0.085);
      if (g > 0.95) { D.tick(O.clone().setY(0.085), p.clone().setY(0.085), 2, tri[(i + 1) % 3]); D.label(mid(O, p).addScaledVector(vuongGoc(p.clone().sub(O)), 0.65), n1(R), 'dim'); } });
    /* Bước 5: com pa quay một vòng quanh O, đi qua cả ba đỉnh. */
    if (f(5) > 0) {
      const g = f(5), dau = A.clone().sub(O), n = Math.max(1, Math.round(90 * g));
      let p = A.clone().setY(0.08);
      for (let i = 1; i <= n; i++) { const q = O.clone().add(dau.clone().applyAxisAngle(Y(), g * i / n * 2 * Math.PI)).setY(0.08); D.line(p, q, 'red', 0.045); p = q; }
      if (g < 0.999) { D.line(O.clone().setY(0.1), p.clone().setY(0.1), 'red', 0.08); D.dot(p, 'red', 0.13); }
    }
    for (let i = 0; i < 4; i++) D.grow(O.clone().add(V(Math.cos(i * Math.PI / 2) * R, 0, Math.sin(i * Math.PI / 2) * R)));
    /* Tìm chỗ khoan giếng cách đều ba ngôi nhà. */
    let thu = null;
    if (s.thu) {
      const Q = fl(s.qx, s.qy, 0.11), ds = tri.map(p => Math.hypot(p.x - Q.x, p.z - Q.z));
      tri.forEach((p, i) => { const q = p.clone().setY(0.11); D.dash(Q, q, mau[i], 0.075); D.label(mid(Q, q), n1(ds[i]), 'dim'); });
      D.label(Q.clone().add(V(-0.75, 0, -0.4)), 'Giếng', 'dim');
      D.handle(Q, 'floor', (x, y) => { const q = fl(x, y); set(Math.hypot(q.x - O.x, q.z - O.z) < 0.35 ? { qx: O.x, qy: -O.z } : { qx: within(x, -9, 9, 0.05), qy: within(y, -7, 7, 0.05) }); });
      thu = { ds, tai: Math.hypot(Q.x - O.x, Q.z - O.z) < 0.02 };
    }
    keoDinh(D, s, set); nutBuoc(D, s, set, N_TR);
    const o = lon > 90.4 ? 'nằm ngoài tam giác (tam giác tù)' : lon > 89.6 ? 'là trung điểm cạnh huyền (tam giác vuông)' : 'nằm trong tam giác (tam giác nhọn)';
    const rows = thu ? [['Giếng đến nhà A', cm(thu.ds[0]), 'red'], ['Giếng đến nhà B', cm(thu.ds[1]), 'yellow'], ['Giếng đến nhà C', cm(thu.ds[2]), 'teal']]
      : k >= 3.98 ? [['OA', cm(R)], ['OB', cm(R)], ['OC', cm(R)], ['Vị trí của O', o]]
      : k >= 1.98 ? [['Vị trí của O', o]] : [['Đường trung trực', 'vuông góc với cạnh tại trung điểm']];
    const note = thu ? (thu.tai ? 'Đúng chỗ: giếng cách đều ba ngôi nhà.' : 'Kéo giếng đến chỗ cách đều ba ngôi nhà A, B, C.')
      : k < 0.02 ? 'Tam giác ABC. Bấm “Tiếp” hoặc “Chạy mô phỏng” để dựng từng đường.'
      : xong < 2 ? 'Đường thẳng vuông góc với BC tại trung điểm là đường trung trực của BC.'
      : xong === 2 ? 'Hai đường trung trực cắt nhau tại O. Đường thứ ba có đi qua O không?'
      : xong === 3 ? 'Cả ba đường trung trực cùng đi qua O.'
      : xong === 4 ? 'OA = OB = OC: điểm O cách đều ba đỉnh.'
      : 'Đường tròn tâm O đi qua cả ba đỉnh A, B, C.';
    return { rows, note };
  }

  /* ================= Ba đường cao ================= */
  const N_DC = 4;
  function veDuongCao(D, s, set) {
    const [A, B, C] = triPts(s, 0.03), tri = [A, B, C], { k, xong, f } = buoc(s, N_DC), H = A.clone().add(B).add(C).addScaledVector(tamNgoai(A, B, C), -2), mau = ['red', 'yellow', 'teal'];
    const lon = gocTu(tri), g2 = giua(tri);
    tamGiac(D, tri);
    tri.forEach((p, i) => {
      const g = f(i + 1); if (g <= 0) return;
      const u = tri[(i + 1) % 3], v = tri[(i + 2) % 3], F = chan(p, u, v), doc = v.clone().sub(u).normalize();
      let len = p.distanceTo(F); const cao = len > 0.05 ? p.clone().sub(F).normalize() : (() => { const n = vuongGoc(doc); return n.dot(g2.clone().sub(F)) < 0 ? n.negate() : n; })();
      /* Kéo dài cạnh khi chân đường cao nằm ngoài cạnh. */
      if (F.distanceTo(u) + F.distanceTo(v) > u.distanceTo(v) + 0.01) D.dash(F.distanceTo(u) < F.distanceTo(v) ? u : v, F, 'ink', 0.045);
      /* Ê ke trượt dọc cạnh cho đến khi cạnh góc vuông kia đi qua đỉnh. */
      if (g < 0.999) {
        const truot = 1 - kep(g / 0.6), dinh = F.clone().addScaledVector(doc, truot * 3.5).setY(0.1);
        const eke = [dinh, dinh.clone().addScaledVector(doc, 2), dinh.clone().addScaledVector(cao, Math.max(2.4, len + 0.5))];
        D.paper(eke, 'teal', 0.28); eke.forEach((q, j) => D.line(q, eke[(j + 1) % 3], 'teal', 0.05));
        D.right(dinh, doc, cao, 0.4, 'teal');
      }
      const ve = kep((g - 0.6) / 0.4);
      veDan(D, p.clone().setY(0.08), F.clone().setY(0.08), ve, mau[i], 0.075);
      if (g > 0.999) { D.right(F, cao, doc, 0.38); D.dot(F, mau[i], 0.09); if (tri.every(q => q.distanceTo(F) > 0.35)) D.label(outward(F, p, 0.55), 'DEF'[i], 'pt'); }
    });
    /* Đường cao kéo dài đến trực tâm (tam giác tù). */
    if (f(3) > 0) tri.forEach((p, i) => {
      if (k < i + 0.98) return;
      const u = tri[(i + 1) % 3], v = tri[(i + 2) % 3], F = chan(p, u, v);
      if (H.distanceTo(p) + H.distanceTo(F) > p.distanceTo(F) + 0.01) veDan(D, (H.distanceTo(p) < H.distanceTo(F) ? p : F).clone().setY(0.07), H.clone().setY(0.07), i === 2 ? f(3) : 1, mau[i], 0.045);
    });
    D.grow(H);
    if (f(2) > 0.95) { D.dot(H, 'red', k < 3 ? 0.2 + 0.08 * Math.sin(k * 14) : k > 3.02 ? 0.24 : 0.18); if (!tri.some(p => p.distanceTo(H) < 0.3)) D.label(H.clone().add(V(0.5, 0, -0.35)), 'H', 'pt'); else D.label(H.clone().add(V(0.6, 0, 0.55)), 'H', 'pt'); }
    keoDinh(D, s, set); nutBuoc(D, s, set, N_DC);
    const o = lon > 90.4 ? 'nằm ngoài tam giác (tam giác tù)' : lon > 89.6 ? 'trùng đỉnh góc vuông (tam giác vuông)' : 'nằm trong tam giác (tam giác nhọn)';
    const rows = k >= 1.98 ? [['Trực tâm H', o], ...[0, 1, 2].filter(i => k >= i + 0.98).map(i => [`Đường cao từ ${'ABC'[i]}`, cm(tri[i].distanceTo(chan(tri[i], tri[(i + 1) % 3], tri[(i + 2) % 3]))), mau[i]])]
      : [['Đường cao', 'kẻ từ đỉnh, vuông góc với cạnh đối diện']];
    const note = k < 0.02 ? 'Tam giác ABC. Bấm “Tiếp” hoặc “Chạy mô phỏng” để dựng từng đường.'
      : xong < 2 ? 'Trượt ê ke dọc cạnh BC đến khi chạm đỉnh A rồi vẽ đường cao AD.'
      : xong === 2 ? 'Hai đường cao cắt nhau tại H. Đường cao thứ ba có đi qua H không?'
      : xong === 3 ? 'Ba đường cao cùng đi qua một điểm: trực tâm H.'
      : `Trực tâm H ${o}. Đổi dạng tam giác để xem H di chuyển.`;
    return { rows, note };
  }

  const chung = { group: GQ, cam: [0, 1.569], tilt: [-0.2, 0.85], play: 't', dai: 2.2 };
  const thuDiem = [TEMP('qx', 1, -9, 9), TEMP('qy', 0.5, -7, 7)];
  const xong = { t: 100 };
  const trungTuyen = {
    ...chung, id: 'dong-quy', name: 'Ba đường trung tuyến: trọng tâm', flat: s => s.kim ? null : 'top',
    lead: 'Dựng từng trung tuyến rồi xem trọng tâm G chia mỗi đường theo tỉ số 2 : 1.',
    keo: 'Kéo các đỉnh A, B, C; bấm “Tiếp” để xem từng bước.',
    params: [dangTG(true), ...toaDo, BUOC, CHK('luoi', 'Lưới ô vuông (đếm ô)', false), CHK('sau', 'Tô sáu tam giác nhỏ (mở rộng)', false),
      CHK('kim', 'Đặt tấm bìa lên mũi kim', false, { look: [-0.3, 0.32], apply: s => { s.ghim = 0; } }), TEMP('ghim', 0, 0, 1), TEMP('px', 0, -20, 20), TEMP('py', 0, -20, 20)],
    draw(D, s, set) { return s.kim ? cu.draw(D, { ...s, loai: 'tt' }, set) : veTrungTuyen(D, s, set); },
    steps: ['Bấm “Tiếp” từng lần: khi vẽ đến trung tuyến thứ ba, em đoán nó đi qua đâu?', 'Ở bước 5, đếm xem AG gồm mấy đoạn bằng GM.', 'Chọn “Trên lưới ô vuông (HĐ2)”, đếm ô để tính GA : MA.', 'Kéo các đỉnh: tỉ số 2 : 1 có thay đổi không?', 'Đặt tấm bìa lên mũi kim tại G và quan sát.'],
    ask: ['Tính chất trọng tâm của tam giác', 'Vì sao AG bằng hai phần ba AM?'],
    quiz: [
      () => { const m = ri(2, 8) * 3; return { q: `G là trọng tâm tam giác ABC, trung tuyến AM = ${m} cm. Tính AG (cm).`, ans: m * 2 / 3, unit: 'cm', hint: 'AG = 2/3 · AM.', sol: `AG = 2/3 · ${m} = ${m * 2 / 3} cm.`, set: xong }; },
      () => { const g = ri(2, 8); return { q: `G là trọng tâm tam giác ABC, AM là trung tuyến, GM = ${g} cm. Tính AG (cm).`, ans: 2 * g, unit: 'cm', hint: 'AG gồm hai đoạn bằng GM.', sol: `AG = 2 · GM = ${2 * g} cm.`, set: xong }; },
      () => { const g = ri(2, 6) * 2; return { q: `G là trọng tâm tam giác ABC, BN là trung tuyến, BG = ${g} cm. Tính GN (cm).`, ans: g / 2, unit: 'cm', hint: 'BG gấp đôi GN.', sol: `GN = BG : 2 = ${g / 2} cm.`, set: xong }; },
      () => mcq('Trọng tâm của tam giác là giao điểm của ba đường nào?', ['Ba đường trung tuyến', 'Ba đường phân giác', 'Ba đường trung trực', 'Ba đường cao'], 'Ba đường trung tuyến đồng quy tại trọng tâm.', 'Đường này nối đỉnh với trung điểm cạnh đối diện.', xong)]
  };
  const phanGiac = {
    ...chung, id: 'phan-giac-tam-giac', name: 'Ba đường phân giác: cách đều ba cạnh', flat: 'top',
    lead: 'Ba đường phân giác gặp nhau tại điểm I cách đều ba cạnh.',
    keo: 'Kéo các đỉnh A, B, C; bấm “Tiếp” để xem từng bước.',
    params: [dangTG(false), ...toaDo, BUOC, CHK('thu', 'Thử một điểm Q khác', false), ...thuDiem],
    draw: vePhanGiac,
    steps: ['Bấm “Tiếp” từng lần và so sánh hai nửa của mỗi góc.', 'Khi I đã hiện, đoán xem khoảng cách từ I đến ba cạnh thế nào.', 'Bật “Thử một điểm Q khác”, kéo Q tìm chỗ cách đều ba cạnh.'],
    ask: ['Vì sao giao điểm ba phân giác cách đều ba cạnh?', 'Cho em một bài tập về ba đường phân giác'],
    quiz: [
      () => mcq('Điểm nào cách đều ba cạnh của tam giác?', ['Giao điểm ba đường phân giác', 'Giao điểm ba đường trung trực', 'Trọng tâm', 'Trực tâm'], 'Giao điểm ba đường phân giác cách đều ba cạnh.', 'Cách đều ba cạnh khác với cách đều ba đỉnh.', xong),
      () => { const A = ri(5, 9) * 10, B = ri(3, 5) * 10, goc = 90 + A / 2; return { q: `Tam giác ABC có góc A bằng ${A}°. Hai đường phân giác của góc B và góc C cắt nhau tại I. Tính góc BIC (độ).`, ans: goc, unit: '°', hint: 'Tổng hai nửa góc B và C bằng nửa của 180° trừ góc A.', sol: `Góc BIC = 180° − (180° − ${A}°) : 2 = ${goc}°.`, set: xong }; },
      () => mcq('Tam giác ABC có hai đường phân giác AD, BE cắt nhau tại I. Đoạn CI là gì của góc C?', ['Đường phân giác', 'Đường trung tuyến', 'Đường cao', 'Đường trung trực'], 'Ba đường phân giác cùng đi qua một điểm nên CI là phân giác góc C.', 'Ba đường phân giác đồng quy.', xong)]
  };
  const trungTruc = {
    ...chung, id: 'dong-quy-cao', name: 'Ba đường trung trực: cách đều ba đỉnh', flat: 'top',
    lead: 'Ba đường trung trực gặp nhau tại điểm O cách đều ba đỉnh.',
    keo: 'Kéo các đỉnh A, B, C; bấm “Tiếp” để xem từng bước.',
    params: [dangTG(false), ...toaDo, BUOC, CHK('thu', 'Tìm chỗ khoan giếng', false), ...thuDiem],
    draw: veTrungTruc,
    steps: ['Bấm “Tiếp” từng lần: đường trung trực thứ ba đi qua đâu?', 'So sánh OA, OB, OC rồi xem đường tròn tâm O.', 'Đổi tam giác nhọn, vuông, tù: điểm O nằm ở đâu?', 'Bật “Tìm chỗ khoan giếng” và kéo giếng cách đều ba nhà.'],
    ask: ['Vì sao giao điểm ba trung trực cách đều ba đỉnh?', 'Muốn đặt giếng cách đều ba ngôi nhà thì làm thế nào?'],
    quiz: [cauGieng,
      () => { const d = ri(3, 9); return { q: `O là giao điểm ba đường trung trực của tam giác ABC, OA = ${d} cm. Tính OC (cm).`, ans: d, unit: 'cm', hint: 'O cách đều ba đỉnh.', sol: `OA = OB = OC nên OC = ${d} cm.`, set: xong }; },
      () => mcq('Tam giác vuông: giao điểm ba đường trung trực nằm ở đâu?', ['Trung điểm cạnh huyền', 'Đỉnh góc vuông', 'Trong tam giác, không nằm trên cạnh', 'Ngoài tam giác'], 'Ở tam giác vuông, điểm cách đều ba đỉnh là trung điểm cạnh huyền.', 'Chọn dạng tam giác vuông và quan sát.', { dang: 'vuong', t: 100 })]
  };
  const duongCao = {
    ...chung, id: 'duong-cao', name: 'Ba đường cao: trực tâm', flat: 'top',
    lead: 'Dùng ê ke vẽ ba đường cao và theo dõi trực tâm H.',
    keo: 'Kéo các đỉnh A, B, C; bấm “Tiếp” để xem từng bước.',
    params: [dangTG(false), ...toaDo, BUOC],
    draw: veDuongCao,
    steps: ['Bấm “Tiếp”, xem ê ke trượt trên cạnh để vẽ từng đường cao.', 'Đường cao thứ ba có đi qua giao điểm của hai đường kia không?', 'Đổi tam giác nhọn, vuông, tù: trực tâm H nằm ở đâu?'],
    ask: ['Trực tâm của tam giác vuông ở đâu?', 'Cách vẽ đường cao của tam giác tù'],
    quiz: [
      () => mcq('Trực tâm của tam giác vuông trùng với điểm nào?', ['Đỉnh góc vuông', 'Trung điểm cạnh huyền', 'Trọng tâm', 'Một đỉnh góc nhọn'], 'Hai cạnh góc vuông chính là hai đường cao, chúng gặp nhau tại đỉnh góc vuông.', 'Hai cạnh góc vuông vuông góc với nhau.', { dang: 'vuong', t: 100 }),
      () => mcq('Tam giác tù thì trực tâm nằm ở đâu?', ['Ngoài tam giác', 'Trong tam giác', 'Trên cạnh lớn nhất', 'Tại đỉnh góc tù'], 'Đường cao từ hai đỉnh góc nhọn có chân nằm ngoài cạnh, nên trực tâm ở ngoài tam giác.', 'Chọn dạng tam giác tù và quan sát.', { dang: 'tu', t: 100 }),
      () => mcq('Đường cao AD của tam giác ABC là đoạn thẳng thế nào?', ['Đi qua A và vuông góc với đường thẳng BC', 'Đi qua A và trung điểm của BC', 'Chia đôi góc A', 'Vuông góc với BC tại trung điểm'], 'Đường cao kẻ từ đỉnh, vuông góc với đường thẳng chứa cạnh đối diện.', 'Nhớ cách dùng ê ke.', xong)]
  };

  for (const m of [trungTuyen, trungTruc, phanGiac, duongCao]) { const i = SIMS.findIndex(x => x.id === m.id); if (i < 0) SIMS.push(m); else SIMS[i] = m; }
  /* Mục lục Lab: Bài 34 và Bài 35 mỗi bài hai mô phỏng. */
  for (const [, ds] of MUC_LUC) for (const muc of ds) {
    if (muc[0] === 34) muc[2] = ['dong-quy', 'phan-giac-tam-giac'];
    if (muc[0] === 35) muc[2] = ['dong-quy-cao', 'duong-cao'];
  }
}
