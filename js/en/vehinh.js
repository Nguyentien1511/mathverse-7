/* Tệp sinh tự động bởi i18n/build.mjs từ js/vehinh.js – đừng sửa trực tiếp. */
/* Hướng dẫn vẽ hình từng bước bằng thước thẳng, êke, thước đo góc và compa.
   Mỗi cách vẽ là danh sách bước; bước nào cũng vẽ được ở một thời điểm p (0 đến 1) để chạy thành hoạt hình:
   ink là nét ở lại trên giấy, tool là dụng cụ chỉ hiện khi đang làm bước đó. */
const VeHinh = (() => {
  const $ = id => document.getElementById(id);
  const U = 40; // 1 cm trên hình
  const RAD_ = Math.PI / 180;

  /* ---------------- Hình học phẳng (trục y hướng xuống) ---------------- */
  const P = (x, y) => ({ x, y });
  const add = (a, b) => P(a.x + b.x, a.y + b.y), sub = (a, b) => P(a.x - b.x, a.y - b.y), mul = (a, k) => P(a.x * k, a.y * k);
  const dai = (a, b) => Math.hypot(b.x - a.x, b.y - a.y), giua = (a, b) => P((a.x + b.x) / 2, (a.y + b.y) / 2);
  const polar = (c, r, deg) => P(c.x + r * Math.cos(deg * RAD_), c.y + r * Math.sin(deg * RAD_));
  const huong = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) / RAD_;
  const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
  const kep = t => Math.max(0, Math.min(1, t));
  const muot = t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  /** Phần của bước: 0 trước a, 1 sau b. */
  const pha = (p, a, b) => muot(kep((p - a) / (b - a)));
  const chan = (p, u, v) => { const d = sub(v, u), t = ((p.x - u.x) * d.x + (p.y - u.y) * d.y) / (d.x * d.x + d.y * d.y); return add(u, mul(d, t)); };
  const giaoDuong = (a, b, c, d) => { const r = sub(b, a), s = sub(d, c), t = ((c.x - a.x) * s.y - (c.y - a.y) * s.x) / (r.x * s.y - r.y * s.x); return add(a, mul(r, t)); };
  const so = x => String(+x.toFixed(1));
  const f2 = x => +x.toFixed(2);

  /* ---------------- Nét vẽ ---------------- */
  const duong = (a, b, cls = 'net', f = 1) => { if (f <= 0) return ''; const c = lerp(a, b, f); return `<line class="${cls}" x1="${f2(a.x)}" y1="${f2(a.y)}" x2="${f2(c.x)}" y2="${f2(c.y)}"/>`; };
  const chu = (p, s, cls = 'ten') => `<text class="${cls}" x="${f2(p.x)}" y="${f2(p.y)}">${s}</text>`;
  const diem = (p, ten, dx = 0, dy = 0, cls = '') => `<circle class="cham ${cls}" cx="${f2(p.x)}" cy="${f2(p.y)}" r="5"/>${ten ? chu(P(p.x + dx, p.y + dy), ten) : ''}`;
  const cung = (c, r, a0, a1, cls = 'cung', f = 1) => {
    if (f <= 0) return '';
    const b = a0 + (a1 - a0) * f, p = polar(c, r, a0), q = polar(c, r, b);
    return `<path class="${cls}${cls === 'cung' ? ' tam' : ''}" d="M${f2(p.x)} ${f2(p.y)}A${r} ${r} 0 ${Math.abs(b - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${f2(q.x)} ${f2(q.y)}"/>`;
  };
  const gocVuong = (F, a, b, s = 16) => { const u = polar(F, s, a), v = polar(F, s, b), k = add(u, sub(v, F)); return `<path class="kh" d="M${f2(u.x)} ${f2(u.y)}L${f2(k.x)} ${f2(k.y)}L${f2(v.x)} ${f2(v.y)}"/>`; };
  /** Vạch đánh dấu hai đoạn bằng nhau. */
  const vach = (a, b, n = 1) => {
    const g = huong(a, b), m = giua(a, b); let s = '';
    for (let i = 0; i < n; i++) { const o = polar(m, (i - (n - 1) / 2) * 7, g); s += duong(polar(o, 9, g + 90), polar(o, 9, g - 90), 'kh'); }
    return s;
  };
  /** Cung đánh dấu góc, kèm số đo đặt theo đường phân giác. */
  const goc = (O, r, a0, a1, ghi, cls = 'goc') => cung(O, r, a0, a1, cls) + (ghi ? chu(polar(O, r + 22, (a0 + a1) / 2), ghi, 'do') : '');
  const ghiChu = (p, s) => chu(p, s, 'do');
  /** Yếu tố phụ: chỉ cần trong lúc dựng, bước cuối sẽ xoá đi. */
  const tam = s => s ? `<g class="tam">${s}</g>` : '';
  /** Kí hiệu hai góc bằng nhau: cùng một bán kính, mỗi cung một vạch. */
  const gocBang = (O, r, a0, a1, a2, ghi = '') => [[a0, a1], [a1, a2]].map(([x, y]) => goc(O, r, x, y, ghi, 'goc1') + duong(polar(O, r - 7, (x + y) / 2), polar(O, r + 7, (x + y) / 2), 'kh')).join('');

  /* ---------------- Dụng cụ ---------------- */
  /** Thước thẳng: vạch 0 đặt tại a, mép vẽ nằm trên đường ab; ben = 1 hoặc -1 là phía thân thước. */
  function thuoc(a, b, ben = 1, mo = 1) {
    const L = dai(a, b), cm = Math.ceil(L / U) + 1, W = cm * U, y0 = ben > 0 ? 0 : -46;
    let s = `<g class="thuoc" opacity="${f2(mo)}" transform="translate(${f2(a.x)} ${f2(a.y)}) rotate(${f2(huong(a, b))})"><rect x="-18" y="${y0}" width="${W + 36}" height="46" rx="6"/>`;
    for (let i = 0; i <= cm * 5; i++) s += `<line x1="${i * 8}" y1="0" x2="${i * 8}" y2="${ben * (i % 5 ? 7 : 14)}"/>`;
    for (let i = 0; i <= cm; i++) s += `<text x="${i * U}" y="${ben > 0 ? 30 : -20}">${i}</text>`;
    return s + '</g>';
  }
  /** Êke: đỉnh góc vuông tại F, hai cạnh góc vuông theo hướng h1, h2 với độ dài c1, c2. */
  function eke(F, h1, h2, c1 = 130, c2 = 200, mo = 1) {
    const A = polar(F, c1, h1), B = polar(F, c2, h2), trong = [0.24, 0.24];
    const g = P((F.x + A.x + B.x) / 3, (F.y + A.y + B.y) / 3), lo = [F, A, B].map(q => lerp(q, g, 0.5 + trong[0]));
    let s = `<g class="eke" opacity="${f2(mo)}"><path fill-rule="evenodd" d="M${[F, A, B].map(q => `${f2(q.x)} ${f2(q.y)}`).join('L')}ZM${lo.map(q => `${f2(q.x)} ${f2(q.y)}`).join('L')}Z"/>`;
    for (const [h, c, khac] of [[h1, c1, h2], [h2, c2, h1]]) for (let d = 16; d < c - 24; d += 8) { const q = polar(F, d, h); const r = polar(q, d % 40 ? 5 : 9, khac); s += `<line x1="${f2(q.x)}" y1="${f2(q.y)}" x2="${f2(r.x)}" y2="${f2(r.y)}"/>`; }
    return s + '</g>';
  }
  /** Thước đo góc: tâm O, vạch 0 theo hướng nen, số đo tăng theo chiều quay (1 hoặc -1). */
  function thuocDo(O, nen, chieu, mo = 1, to = null, R = 165) { // R nhỏ hơn khi đỉnh gần mép giấy
    const q = polar(O, R, nen), r = polar(O, R, nen + 180 * chieu);
    let s = `<g class="thuocdo" opacity="${f2(mo)}"><path d="M${f2(q.x)} ${f2(q.y)}A${R} ${R} 0 0 ${chieu > 0 ? 1 : 0} ${f2(r.x)} ${f2(r.y)}Z"/>`;
    for (let d = 0; d <= 180; d += 2) { const a = nen + chieu * d, u = polar(O, R, a), v = polar(O, R - (d % 10 ? 6 : 13), a); s += `<line x1="${f2(u.x)}" y1="${f2(u.y)}" x2="${f2(v.x)}" y2="${f2(v.y)}"/>`; }
    for (let d = 0; d <= 180; d += 10) { const t = polar(O, R - 25, nen + chieu * d); s += `<text x="${f2(t.x)}" y="${f2(t.y)}">${d}</text>`; }
    s += `<circle cx="${f2(O.x)}" cy="${f2(O.y)}" r="4"/>`;
    if (to !== null) { const a = nen + chieu * to; s += `<line class="doc" x1="${f2(polar(O, 34, a).x)}" y1="${f2(polar(O, 34, a).y)}" x2="${f2(polar(O, R, a).x)}" y2="${f2(polar(O, R, a).y)}"/>`; }
    return s + '</g>';
  }
  /** Compa: mũi nhọn tại C, đầu chì tại Q; khớp dựng phía trên tờ giấy như khi cầm trên tay. */
  function compa(C, Q, mo = 1) {
    const m = giua(C, Q), K = P(m.x, m.y - Math.max(120, 170 - dai(C, Q) / 5)), tay = P(K.x, K.y - 32);
    return `<g class="compa" opacity="${f2(mo)}">${duong(K, lerp(K, C, 0.9), 'chan')}${duong(lerp(K, C, 0.9), C, 'kim')}${duong(K, lerp(K, Q, 0.76), 'chan')}${duong(lerp(K, Q, 0.76), lerp(K, Q, 0.93), 'chi')}${duong(lerp(K, Q, 0.93), Q, 'kim')}${duong(K, tay, 'can')}<circle class="khop" cx="${f2(K.x)}" cy="${f2(K.y)}" r="10"/></g>`;
  }
  const but = (p, mo = 1) => `<g class="but" opacity="${f2(mo)}" transform="translate(${f2(p.x)} ${f2(p.y)}) rotate(-55)"><path class="dau" d="M0 0L14-6L14 6Z"/><path class="than" d="M14-6H84V6H14Z"/><path class="tay" d="M84-6H96V6H84Z"/></g>`;

  /* ---------------- Động tác dùng chung ---------------- */
  /** Kẻ đoạn từ a đến b bằng thước và bút. */
  const keThuoc = (a, b, p, ben = 1, tu = a, den = b) => {
    const den_ = pha(p, 0, 0.3), ve = pha(p, 0.4, 1), lech = polar(P(0, 0), (1 - den_) * 60 * ben, huong(a, b) + 90);
    return { ink: duong(tu, den, 'net', ve), tool: thuoc(add(a, lech), add(b, lech), ben, den_) + (p > 0.35 ? but(lerp(tu, den, ve)) : '') };
  };
  /** Quay compa tâm C bán kính r, lần lượt vẽ các cung [a0, a1]. */
  const quay = (C, r, ds, p) => {
    const den = pha(p, 0, 0.25), n = ds.length;
    let ink = '', q = polar(C, r, ds[0][0]);
    ds.forEach(([a0, a1], i) => {
      const t = pha(p, 0.3 + 0.7 * i / n, 0.3 + 0.7 * (i + 1) / n);
      ink += cung(C, r, a0, a1, 'cung', t);
      if (p >= 0.3 + 0.7 * i / n) q = polar(C, r, a0 + (a1 - a0) * t);
    });
    return { ink, tool: compa(C, q, den) };
  };
  /** Chấm một điểm bằng đầu bút. */
  const cham = (M, ten, dx, dy, p) => ({ ink: p > 0.7 ? diem(M, ten, dx, dy, 'do_') : '', tool: but(lerp(add(M, P(60, -90)), M, pha(p, 0, 0.7))) });
  const b = (t, draw) => ({ t, draw: p => ({ ink: '', tool: '', ...draw(p) }) });
  /** Bước cuối: các yếu tố phụ mờ dần rồi biến mất. */
  const xoaPhu = t => ({ ...b(t, () => ({})), xoa: true });

  /* ---------------- Sáu loại hình ---------------- */
  const TG = {
    nhon: { ten: 'Acute triangle', A: P(330, 100), B: P(140, 390), C: P(620, 390) },
    vuong: { ten: 'Right triangle', A: P(180, 110), B: P(180, 390), C: P(580, 390) },
    tu: { ten: 'Obtuse triangle', A: P(120, 120), B: P(240, 390), C: P(640, 390) }
  };
  const veTG = ({ A, B, C }) => duong(A, B) + duong(B, C) + duong(C, A) + chu(add(A, P(0, -16)), 'A') + chu(add(B, P(-18, 22)), 'B') + chu(add(C, P(18, 22)), 'C');
  const veAB = (A, B) => duong(A, B) + diem(A, 'A', -14, -22) + diem(B, 'B', 14, -22);

  /* Trung điểm và đường trung trực của đoạn thẳng AB, dùng compa. */
  /* giuDuong: đường trung trực là hình cần vẽ; nếu chỉ tìm trung điểm thì đường ấy cũng là nét phụ. */
  function compaTrungTruc(A, B, ketLuan, giuDuong, xoa) {
    const d = dai(A, B), r = Math.round(d * 0.64), M = giua(A, B), h = Math.sqrt(r * r - d * d / 4), C = P(M.x, M.y - h), D = P(M.x, M.y + h), a = Math.atan2(h, d / 2) / RAD_;
    return [
      b('Open the compass to a radius greater than half of segment $AB$.', p => ({ tool: compa(A, P(A.x + 30 + (r - 30) * pha(p, 0.15, 0.85), A.y), pha(p, 0, 0.15)), ink: p > 0.85 ? tam(ghiChu(P(A.x, 40), 'radius &gt; AB : 2')) : '' })),
      b('Put the needle at $A$ and swing one arc above and one arc below $AB$.', p => quay(A, r, [[-a - 16, -a + 16], [a - 16, a + 16]], p)),
      b('Keep the same radius, put the needle at $B$ and swing two arcs cutting the first two at $C$ and $D$.', p => { const q = quay(B, r, [[180 + a + 16, 180 + a - 16], [180 - a + 16, 180 - a - 16]], p); return { tool: q.tool, ink: q.ink + (p > 0.98 ? tam(diem(C, 'C', -18, -6) + diem(D, 'D', -18, 16)) : '') }; }),
      b('Place the ruler through $C$ and $D$, draw line $CD$; it cuts $AB$ at $M$.', p => { const tren = P(M.x, C.y - 40), duoi = P(M.x, D.y + 30), k = keThuoc(tren, duoi, p, -1); return { tool: k.tool, ink: (giuDuong ? k.ink : tam(k.ink)) + (p > 0.99 ? diem(M, 'M', -20, 24, 'do_') : '') }; }),
      b(ketLuan, () => ({ ink: vach(A, M) + vach(M, B) + (giuDuong ? gocVuong(M, 0, -90) + chu(P(M.x - 18, C.y - 32), 'd') : tam(gocVuong(M, 0, -90))) })),
      xoaPhu(xoa)
    ];
  }

  const HINH = [
    {
      id: 'trung-diem', ten: 'Midpoint of a segment', doi: 'Change the length', variants: [8, 9, 6],
      luu: 'The midpoint $M$ must lie on segment $AB$ and be equally far from both ends: $MA = MB = \\frac{AB}{2}$.',
      cach: [
        { ten: 'Straightedge', dc: 'Straightedge with centimetre marks, pencil',
          ve: L => { const A = P(380 - L * U / 2, 250), B = P(380 + L * U / 2, 250), M = giua(A, B);
            return { nen: veAB(A, B), buoc: [
              b('Lay the ruler along segment $AB$ with the $0$ mark on point $A$.', p => ({ tool: thuoc(add(A, P(0, (1 - pha(p, 0, 0.8)) * 120)), add(B, P(0, (1 - pha(p, 0, 0.8)) * 120)), 1, pha(p, 0, 0.5)) })),
              b(`Read the mark at point $B$: $AB = ${L}$ cm.`, p => ({ tool: thuoc(A, B) + (p > 0.3 ? `<circle class="nhan" cx="${B.x}" cy="${B.y + 30}" r="${f2(15 + 4 * Math.sin(p * 12))}"/>` : ''), ink: p > 0.6 ? tam(ghiChu(P(M.x, A.y - 46), `AB = ${L} cm`)) : '' })),
              b(`Take half: $${L} : 2 = ${so(L / 2).replace(',', '.')}$ (cm). Mark point $M$ on $AB$ at the $${so(L / 2).replace(',', '.')}$ cm.`, p => { const c = cham(M, 'M', 0, -18, p); return { ink: c.ink, tool: thuoc(A, B) + c.tool }; }),
              b(`Remove the ruler. $M$ is the midpoint of $AB$: $MA = MB = ${so(L / 2).replace(',', '.')}$ cm.`, () => ({ ink: vach(A, M) + vach(M, B) + ghiChu(P((A.x + M.x) / 2, A.y + 34), `${so(L / 2)} cm`) + ghiChu(P((B.x + M.x) / 2, A.y + 34), `${so(L / 2)} cm`) })),
              xoaPhu('Erase the measurement note. Only segment $AB$, its midpoint $M$ and the mark $MA = MB$ remain.')
            ] }; } },
        { ten: 'Compass and ruler', dc: 'Compass, straightedge, pencil',
          ve: L => { const A = P(380 - L * U / 2, 250), B = P(380 + L * U / 2, 250); return { nen: veAB(A, B), buoc: compaTrungTruc(A, B, '$M$ is the midpoint of $AB$: $MA = MB$. No measuring needed.', false, 'Erase the arcs, points $C$, $D$ and line $CD$. Only segment $AB$ and its midpoint $M$ remain.') }; } }
      ]
    },
    {
      id: 'tia-phan-giac', ten: 'Bisector ray of an angle', doi: 'Change the angle', variants: [70, 110, 50],
      luu: 'The bisector ray lies between the two sides and splits the angle into two equal angles.',
      cach: [
        { ten: 'Protractor', dc: 'Protractor, straightedge, pencil',
          ve: al => { const O = P(250, 420), X = P(690, 420), Y = polar(O, 390, -al), N = polar(O, 192, -al / 2), Z = polar(O, 390, -al / 2);
            const nen = duong(O, X) + duong(O, Y) + diem(O, 'O', -14, 24) + chu(add(X, P(16, 6)), 'x') + chu(polar(O, 410, -al), 'y');
            return { nen, buoc: [
              b('Put the centre of the protractor on vertex $O$, with the $0°$ line along side $Ox$.', p => ({ tool: thuocDo(add(O, P(0, (1 - pha(p, 0, 0.8)) * -90)), 0, -1, pha(p, 0, 0.5)) })),
              b(`Read the measure where side $Oy$ falls: $\\widehat{xOy} = ${al}°$.`, p => ({ tool: thuocDo(O, 0, -1, 1, p > 0.3 ? al : null), ink: p > 0.6 ? tam(goc(O, 40, 0, -al, '', 'goc') + ghiChu(P(O.x + 200, O.y + 34), `angle xOy = ${al}°`)) : '' })),
              b(`Take half: $${al}° : 2 = ${al / 2}°$. Mark point $N$ exactly at the $${al / 2}°$.`, p => { const c = cham(N, 'N', 18, -8, p); return { ink: tam(c.ink), tool: thuocDo(O, 0, -1, 1, al / 2) + c.tool }; }),
              b('Remove the protractor. Use the straightedge to draw ray $Oz$ through point $N$.', p => { const k = keThuoc(O, Z, p, 1); return { tool: k.tool, ink: k.ink + (p > 0.99 ? chu(polar(O, 412, -al / 2), 'z') : '') }; }),
              b(`$Oz$ is the bisector of $\\widehat{xOy}$: $\\widehat{xOz} = \\widehat{zOy} = ${al / 2}°$.`, () => ({ ink: gocBang(O, 70, 0, -al / 2, -al, `${al / 2}°`) })),
              xoaPhu('Erase point $N$ and the measurement notes. Only angle $xOy$, the bisector $Oz$ and the equal-angle marks remain.')
            ] }; } },
        { ten: 'Compass and ruler', dc: 'Compass, straightedge, pencil',
          ve: al => { const O = P(200, 420), X = P(690, 420), Y = polar(O, 390, -al), r = 190, A = polar(O, r, 0), B = polar(O, r, -al);
            const nua = r * Math.sin(al / 2 * RAD_), r2 = Math.round(Math.max(130, nua * 1.18)), oc = r * Math.cos(al / 2 * RAD_) + Math.sqrt(r2 * r2 - nua * nua), C = polar(O, oc, -al / 2), Z = polar(O, Math.max(400, oc + 60), -al / 2);
            const aC = huong(A, C), bC = huong(B, C);
            const nen = duong(O, X) + duong(O, Y) + diem(O, 'O', -14, 24) + chu(add(X, P(16, 6)), 'x') + chu(polar(O, 410, -al), 'y');
            return { nen, buoc: [
              b('Put the needle at $O$ and swing an arc cutting $Ox$ at $A$ and $Oy$ at $B$.', p => { const q = quay(O, r, [[10, -al - 10]], p); return { tool: q.tool, ink: q.ink + (p > 0.98 ? tam(diem(A, 'A', 6, 24) + diem(B, 'B', -20, -6)) : '') }; }),
              b('Put the needle at $A$ and swing an arc inside the angle.', p => quay(A, r2, [[aC + 18, aC - 18]], p)),
              b('Keep the same radius, put the needle at $B$ and swing an arc cutting the last one at $C$.', p => { const q = quay(B, r2, [[bC - 18, bC + 18]], p); return { tool: q.tool, ink: q.ink + (p > 0.98 ? tam(diem(C, 'C', 4, -18, 'do_')) : '') }; }),
              b('Use the straightedge to draw ray $OC$. Name it $Oz$.', p => { const k = keThuoc(O, Z, p, 1); return { tool: k.tool, ink: k.ink + (p > 0.99 ? chu(add(Z, P(16, -6)), 'z') : '') }; }),
              b('$Oz$ bisects angle $xOy$, because $ΔOAC = ΔOBC$ (side – side – side).', () => ({ ink: gocBang(O, 66, 0, -al / 2, -al) + tam(vach(O, A) + vach(O, B) + duong(A, C, 'phu') + duong(B, C, 'phu') + vach(A, C, 2) + vach(B, C, 2)) })),
              xoaPhu('Erase the arcs, points $A$, $B$, $C$ and the dashed lines. Only angle $xOy$ and the bisector $Oz$ remain.')
            ] }; } }
      ]
    },
    {
      id: 'trung-tuyen', ten: 'Median', doi: 'Change the triangle', variants: ['nhon', 'vuong', 'tu'],
      luu: 'A median joins a vertex to the midpoint of the opposite side. Every triangle has three medians.',
      cach: [
        { ten: 'Straightedge', dc: 'Straightedge with centimetre marks, pencil',
          ve: k => { const T = TG[k], { A, B, C } = T, M = giua(B, C), L = dai(B, C) / U, N = giua(C, A), Pt = giua(A, B), G = P((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3);
            return { nen: veTG(T), buoc: [
              b('Lay the ruler along side $BC$ with the $0$ mark on $B$, and measure $BC$.', p => ({ tool: thuoc(add(B, P(0, (1 - pha(p, 0, 0.7)) * 90)), add(C, P(0, (1 - pha(p, 0, 0.7)) * 90)), 1, pha(p, 0, 0.5)), ink: p > 0.75 ? tam(ghiChu(P(M.x + 90, B.y - 14), `BC = ${so(L)} cm`)) : '' })),
              b(`Mark the midpoint $M$ of $BC$ at the $${so(L / 2).replace(',', '.')}$ cm.`, p => { const c = cham(M, 'M', 0, 28, p); return { ink: c.ink, tool: thuoc(B, C) + c.tool }; }),
              b('Lay the ruler through $A$ and $M$ and draw segment $AM$.', p => keThuoc(A, M, p, -1)),
              b('$AM$ is the median to side $BC$. Mark $MB = MC$.', () => ({ ink: vach(B, M) + vach(M, C) })),
              b('Draw $BN$, $CP$ the same way: the three medians meet at the centroid $G$, and $AG = \\frac{2}{3}AM$.', p => ({ ink: duong(B, N, 'net2', pha(p, 0, 0.45)) + duong(C, Pt, 'net2', pha(p, 0.35, 0.8)) + (p > 0.45 ? diem(N, 'N', 18, -8) + vach(C, N, 2) + vach(N, A, 2) : '') + (p > 0.8 ? diem(Pt, 'P', -20, -4) + vach(A, Pt, 3) + vach(Pt, B, 3) + diem(G, 'G', 20, -8, 'do_') : '') })),
              xoaPhu('Erase the measurement note. Keep the medians, the centroid $G$ and the equal-segment marks.')
            ] }; } },
        { ten: 'Compass and ruler', dc: 'Compass, straightedge, pencil',
          ve: k => { /* nâng tam giác lên để hai cung phía dưới BC còn nằm trên giấy */ const nang = q => add(q, P(0, -55)), T = { A: nang(TG[k].A), B: nang(TG[k].B), C: nang(TG[k].C) }, { A, B, C } = T, M = giua(B, C), d = dai(B, C), r = Math.round(d * 0.56), h = Math.sqrt(r * r - d * d / 4), E = P(M.x, M.y - h), F = P(M.x, M.y + h), a = Math.atan2(h, d / 2) / RAD_;
            return { nen: veTG(T), buoc: [
              b('Open the compass to more than half of side $BC$. Put the needle at $B$ and swing one arc above and one below.', p => quay(B, r, [[-a - 9, -a + 9], [a - 9, a + 9]], p)),
              b('Keep the same radius, put the needle at $C$ and swing two arcs cutting the first two.', p => quay(C, r, [[180 + a + 9, 180 + a - 9], [180 - a + 9, 180 - a - 9]], p)),
              b('Lay the ruler through the two meeting points and draw a light line cutting $BC$ at the midpoint $M$.', p => { const tren = P(M.x, E.y - 24), duoi = P(M.x, F.y + 20), k_ = keThuoc(tren, duoi, p, 1); return { tool: k_.tool, ink: tam(duong(tren, duoi, 'phu', pha(p, 0.4, 1))) + (p > 0.99 ? diem(M, 'M', -18, 26, 'do_') : '') }; }),
              b('Draw segment $AM$.', p => keThuoc(A, M, p, -1)),
              b('$AM$ is the median to side $BC$: $MB = MC$.', () => ({ ink: vach(B, M) + vach(M, C) })),
              xoaPhu('Erase the arcs and the dashed line. Only triangle $ABC$, the midpoint $M$ and the median $AM$ remain.')
            ] }; } }
      ]
    },
    {
      id: 'trung-truc', ten: 'Perpendicular bisector', doi: 'Change the length', variants: [8, 10, 6],
      luu: 'The perpendicular bisector is perpendicular to a segment at its midpoint. Missing either condition is wrong.',
      cach: [
        { ten: 'Ruler and set square', dc: 'Straightedge, set square, pencil',
          ve: L => { const A = P(380 - L * U / 2, 260), B = P(380 + L * U / 2, 260), M = giua(A, B), tren = P(M.x, 60), duoi = P(M.x, 450);
            return { nen: veAB(A, B), buoc: [
              b(`Measure $AB = ${L}$ cm and mark the midpoint $M$ at the $${so(L / 2).replace(',', '.')}$ cm.`, p => { const c = cham(M, 'M', -18, 26, kep((p - 0.45) / 0.55)); return { ink: c.ink, tool: thuoc(A, B, 1, pha(p, 0, 0.3)) + (p > 0.45 ? c.tool : '') }; }),
              b('Place the set square: right-angle corner at $M$, one leg along $AB$.', p => ({ tool: eke(add(M, P((1 - pha(p, 0, 0.85)) * 150, 0)), 0, -90, 150, 180, pha(p, 0, 0.4)) })),
              b('Draw a segment along the other leg.', p => { const t = P(M.x, M.y - 170), ve = pha(p, 0.15, 1); return { ink: duong(M, t, 'net2', ve), tool: eke(M, 0, -90, 150, 180) + but(lerp(M, t, ve)) }; }),
              b('Remove the set square. Use the ruler to extend that segment both ways, giving line $d$.', p => { const k = keThuoc(tren, duoi, p, -1); return { tool: k.tool, ink: k.ink + (p > 0.99 ? chu(add(tren, P(-18, 8)), 'd') : '') }; }),
              b('$d ⊥ AB$ at the midpoint $M$, so $d$ is the perpendicular bisector of $AB$.', () => ({ ink: gocVuong(M, 0, -90) + vach(A, M) + vach(M, B) }))
            ] }; } },
        { ten: 'Compass and ruler', dc: 'Compass, straightedge, pencil',
          ve: L => { const A = P(380 - L * U / 2, 250), B = P(380 + L * U / 2, 250); return { nen: veAB(A, B), buoc: compaTrungTruc(A, B, 'Line $CD$ (call it $d$) is perpendicular to $AB$ at its midpoint $M$: $d$ is the perpendicular bisector of $AB$.', true, 'Erase the arcs and points $C$, $D$. Only segment $AB$ and the perpendicular bisector $d$ remain.') }; } }
      ]
    },
    {
      id: 'duong-cao', ten: 'Altitude', doi: 'Change the triangle', variants: ['nhon', 'tu', 'vuong'],
      luu: 'An altitude passes through a vertex and is perpendicular to the line containing the opposite side. In an obtuse triangle its foot can fall outside the side.',
      cach: [
        { ten: 'Set square', dc: 'Set square, straightedge, pencil',
          ve: k => { const T = TG[k], { A, B, C } = T, H = chan(A, B, C), ngoai = H.x < B.x - 1, h = A.y - H.y, c2 = Math.max(190, -h + 50), trung = dai(H, B) < 1;
            const buoc = [];
            if (ngoai) buoc.push(b('Angle $B$ is obtuse: use the ruler to extend side $CB$ beyond $B$ (a dashed line).', p => { const xa = P(H.x - 60, B.y), k_ = keThuoc(xa, B, p, 1, B, xa); return { tool: k_.tool, ink: duong(B, xa, 'dut', pha(p, 0.4, 1)) }; }));
            buoc.push(
              b('Put one leg of the set square along line $BC$.', p => ({ tool: eke(add(H, P(170, (1 - pha(p, 0, 0.8)) * 70)), 0, -90, 120, c2, pha(p, 0, 0.5)) })),
              b('Keeping that leg there, slide the set square along $BC$ until the other leg passes through vertex $A$.', p => ({ tool: eke(add(H, P(170 * (1 - pha(p, 0.05, 0.95)), 0)), 0, -90, 120, c2) + (p > 0.96 ? `<circle class="nhan" cx="${A.x}" cy="${A.y}" r="14"/>` : '') })),
              b('Draw from $A$ along the set square to line $BC$, giving the foot $H$ of the altitude.', p => { const ve = pha(p, 0.1, 0.9); return { ink: duong(A, H, 'net2', ve) + (p > 0.9 ? diem(H, trung ? '' : 'H', 0, 30, 'do_') + (trung ? chu(add(B, P(-52, 22)), 'H ≡') : '') : ''), tool: eke(H, 0, -90, 120, c2) + but(lerp(A, H, ve)) }; }),
              b(trung ? 'Right triangle at $B$: the altitude from $A$ is the leg $AB$ itself.' : '$AH ⊥ BC$, so $AH$ is the altitude to side $BC$. Mark the right angle at $H$.', () => ({ ink: gocVuong(H, 0, -90) })));
            return { nen: veTG(T), buoc }; } }
      ]
    },
    {
      id: 'duong-phan-giac', ten: 'Angle bisector of a triangle', doi: 'Change angle A', variants: [80, 100, 60],
      luu: 'In a triangle, the bisector of angle $A$ is the segment $AD$ with $D$ on side $BC$. It differs from the median: $D$ is usually not the midpoint of $BC$.',
      cach: [
        { ten: 'Protractor', dc: 'Protractor, straightedge, pencil',
          ve: al => { const T = tgGoc(al), { A, B, C } = T, aC = huong(A, C), D = giaoDuong(A, polar(A, 100, aC + al / 2), B, C), N = polar(A, 158, aC + al / 2), R = 132;
            return { nen: veTG(T), buoc: [
              b('Put the centre of the protractor on vertex $A$, with the $0°$ line along side $AC$.', p => ({ tool: thuocDo(add(A, P(0, (1 - pha(p, 0, 0.8)) * -40)), aC, 1, pha(p, 0, 0.5), null, R) })),
              b(`Read the measure where side $AB$ falls: $\\widehat{BAC} = ${al}°$.`, p => ({ tool: thuocDo(A, aC, 1, 1, p > 0.3 ? al : null, R), ink: p > 0.6 ? tam(ghiChu(P(A.x + 190, A.y + 10), `angle A = ${al}°`)) : '' })),
              b(`Take half: $${al}° : 2 = ${al / 2}°$. Mark a point at the $${al / 2}°$.`, p => { const c = cham(N, '', 0, 0, p); return { ink: tam(c.ink), tool: thuocDo(A, aC, 1, 1, al / 2, R) + c.tool }; }),
              b('Use the straightedge to draw from $A$ through that point, cutting side $BC$ at $D$.', p => { const k = keThuoc(A, D, p, 1); return { tool: k.tool, ink: k.ink + (p > 0.99 ? diem(D, 'D', 0, 30, 'do_') : '') }; }),
              b(`$AD$ is an angle bisector of triangle $ABC$: $\\widehat{BAD} = \\widehat{DAC} = ${al / 2}°$.`, () => ({ ink: gocBang(A, 48, aC, aC + al / 2, aC + al, `${al / 2}°`) })),
              xoaPhu('Erase the helper dot and the measurement note. Only triangle $ABC$, the angle bisector $AD$ and the equal-angle marks remain.')
            ] }; } },
        { ten: 'Compass and ruler', dc: 'Compass, straightedge, pencil',
          ve: al => { const T = tgGoc(al), { A, B, C } = T, aC = huong(A, C), aB = huong(A, B), r = 130, F = polar(A, r, aC), E = polar(A, r, aB);
            const nua = r * Math.sin(al / 2 * RAD_), r2 = Math.round(Math.max(95, nua * 1.18)), ak = r * Math.cos(al / 2 * RAD_) + Math.sqrt(r2 * r2 - nua * nua), K = polar(A, ak, aC + al / 2), D = giaoDuong(A, K, B, C);
            return { nen: veTG(T), buoc: [
              b('Put the needle at $A$ and swing an arc cutting side $AB$ at $E$ and side $AC$ at $F$.', p => { const q = quay(A, r, [[aC - 12, aB + 12]], p); return { tool: q.tool, ink: q.ink + (p > 0.98 ? tam(diem(E, 'E', -20, -2) + diem(F, 'F', 20, -2)) : '') }; }),
              b('Put the needle at $F$ and swing an arc inside the triangle.', p => { const h = huong(F, K); return quay(F, r2, [[h - 18, h + 18]], p); }),
              b('Keep the same radius, put the needle at $E$ and swing an arc cutting the last one at $K$.', p => { const h = huong(E, K), q = quay(E, r2, [[h + 18, h - 18]], p); return { tool: q.tool, ink: q.ink + (p > 0.98 ? tam(diem(K, 'K', 20, 4)) : '') }; }),
              b('Draw ray $AK$, cutting side $BC$ at $D$.', p => { const k = keThuoc(A, D, p, 1); return { tool: k.tool, ink: k.ink + (p > 0.99 ? diem(D, 'D', 0, 30, 'do_') : '') }; }),
              b('$AD$ is an angle bisector of triangle $ABC$: $\\widehat{BAD} = \\widehat{DAC}$.', () => ({ ink: gocBang(A, 44, aC, aC + al / 2, aC + al) })),
              xoaPhu('Erase the arcs and points $E$, $F$, $K$. Only triangle $ABC$ and the angle bisector $AD$ remain.')
            ] }; } }
      ]
    }
  ];
  /** Tam giác có góc A đúng bằng al độ, đáy BC nằm ngang, cân giữa tờ giấy. Hai cạnh AB, AC
      được cho lệch nhau một chút để chân đường phân giác không trùng trung điểm BC. */
  function tgGoc(al) {
    const h = al > 90 ? 230 : 280, yA = al > 90 ? 150 : 135, hb = 90 + al / 2 + (al > 90 ? 4 : 5), hc = hb - al;
    const xb = h / Math.tan(hb * RAD_), xc = h / Math.tan(hc * RAD_), x = 380 - (xb + xc) / 2;
    return { A: P(x, yA), B: P(x + xb, yA + h), C: P(x + xc, yA + h) };
  }

  /* ---------------- Trang ---------------- */
  const st = { id: 'trung-diem', cach: 0, v: 0, k: 0, p: 1 };
  let anim = 0, tuChay = false, hinh = null, ve = null;
  const esc = s => Auth.esc(s);

  function dung() { cancelAnimationFrame(anim); anim = 0; tuChay = false; nut(); }
  function lapHinh() {
    hinh = HINH.find(h => h.id === st.id) || HINH[0]; st.cach = Math.min(st.cach, hinh.cach.length - 1);
    ve = hinh.cach[st.cach].ve(hinh.variants[st.v % hinh.variants.length]);
  }
  /** Vẽ hình ở bước k (đã xong k bước), bước đang làm ở thời điểm p. */
  function paint() {
    const svg = $('v-svg'); if (!svg) return;
    let ink = ve.nen, tool = '';
    ve.buoc.forEach((s, i) => {
      if (i < st.k - 1) ink += s.draw(1).ink;
      else if (i === st.k - 1) { const d = s.draw(st.p); ink += d.ink; if (st.p < 1) tool = d.tool; }
    });
    /* Bước vừa xong vẫn giữ dụng cụ để học sinh nhìn cách đặt; bước cuối thì cất hết. */
    if (st.k > 0 && st.p >= 1 && st.k < ve.buoc.length) tool = ve.buoc[st.k - 1].draw(0.9999).tool;
    const dang = st.k > 0 && ve.buoc[st.k - 1].xoa;
    svg.style.setProperty('--tam', dang ? f2(1 - muot(st.p)) : 1);
    svg.innerHTML = `<g class="ink">${ink}</g><g class="tools">${tool}</g>`;
  }
  function nut() {
    const el = $('extra'); if (!el?.querySelector('.v-wrap')) return;
    const n = ve.buoc.length;
    el.querySelectorAll('.v-steps li').forEach((li, i) => { li.classList.toggle('done', i < st.k - 1); li.classList.toggle('now', i === st.k - 1); li.hidden = false; });
    $('v-prev').disabled = st.k === 0; $('v-next').disabled = st.k >= n && st.p >= 1;
    $('v-play').textContent = tuChay ? 'Pause' : 'Draw all';
    M.set($('v-now'), st.k ? `Step ${st.k}: ${ve.buoc[st.k - 1].t}` : 'Press “Next” to start drawing.');
  }
  /** Chạy bước thứ k. */
  function chay(k) {
    cancelAnimationFrame(anim);
    st.k = k; st.p = 0; nut();
    const ms = 2600 * (typeof Speed === 'undefined' ? 1 : Speed.ms() / 6000), t0 = performance.now();
    const tick = now => {
      st.p = Math.min(1, (now - t0) / ms); paint();
      if (st.p < 1) { anim = requestAnimationFrame(tick); return; }
      anim = 0;
      if (tuChay && st.k < ve.buoc.length) anim = requestAnimationFrame(() => { const cho = performance.now(); const doi = t => { if (t - cho < ms * 0.3) anim = requestAnimationFrame(doi); else chay(st.k + 1); }; anim = requestAnimationFrame(doi); });
      else { tuChay = false; paint(); }
      nut();
    };
    anim = requestAnimationFrame(tick);
  }
  function datBuoc(k) { dung(); st.k = Math.max(0, Math.min(ve.buoc.length, k)); st.p = 1; paint(); nut(); }

  function trang() {
    const el = $('extra'); lapHinh();
    const c = hinh.cach[st.cach];
    el.innerHTML = `<div class="p-wrap v-wrap">
      <header class="v-head"><h1>${Art.icon('pen')}How to draw figures</h1><p>Draw step by step with straightedge, set square, protractor and compass. Choose a figure and a tool, then press <b>Next</b>.</p></header>
      <div class="v-pick" role="group" aria-label="Choose a figure">${HINH.map((h, i) => `<button type="button" data-hinh="${h.id}" aria-pressed="${h.id === hinh.id}"><b>${i + 1}</b><span>${h.ten}</span></button>`).join('')}</div>
      <section class="v-main">
        <div class="v-board">
          <div class="v-bar"><div role="group" aria-label="Choose the tools">${hinh.cach.map((x, i) => `<button type="button" data-cach="${i}" aria-pressed="${i === st.cach}">${x.ten}</button>`).join('')}</div>
            <button type="button" id="v-doi">${hinh.doi}</button><button type="button" id="v-full">Full screen</button></div>
          <svg id="v-svg" viewBox="0 0 760 500" role="img" aria-label="${esc(`Drawing: ${hinh.ten}`)}"></svg>
          <p id="v-now" class="v-now" aria-live="polite"></p>
          <div class="v-ctl"><button type="button" id="v-prev">‹ Back</button><button type="button" id="v-next" class="main">Next ›</button><button type="button" id="v-play">Draw all</button><button type="button" id="v-reset">Redraw</button>${typeof Speed === 'undefined' ? '' : `<label class="v-speed">Speed <select id="v-speed">${[['ratcham', 'Very slow'], ['cham', 'Slow'], ['vua', 'Normal'], ['nhanh', 'Fast']].map(([v, n]) => `<option value="${v}"${Speed.get() === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`}</div>
        </div>
        <aside class="v-side"><h2>${hinh.ten}</h2><p class="v-dc"><b>Tools:</b> ${c.dc}</p>
          <ol class="v-steps">${ve.buoc.map((s, i) => `<li><button type="button" data-buoc="${i + 1}"><span>${M.html(s.t)}</span></button></li>`).join('')}</ol>
          <p class="v-luu"><b>Note:</b> ${M.html(hinh.luu)}</p></aside>
      </section></div>${Home.footer()}`;
    st.k = 0; st.p = 1; paint(); nut();
  }
  function bam(e) {
    const t = e.target.closest('.v-wrap button'); if (!t) return;
    if (t.dataset.hinh) { dung(); st.id = t.dataset.hinh; st.cach = 0; st.v = 0; trang(); try { history.replaceState(null, '', '#ve-' + st.id); } catch { /* khung nhúng chặn */ } }
    else if (t.dataset.cach !== undefined) { dung(); st.cach = +t.dataset.cach; trang(); }
    else if (t.id === 'v-doi') { dung(); st.v++; trang(); }
    else if (t.id === 'v-next') { tuChay = false; if (anim && st.p < 1) { cancelAnimationFrame(anim); anim = 0; st.p = 1; paint(); nut(); } else chay(st.k + 1); }
    else if (t.id === 'v-prev') datBuoc(st.k - 1);
    else if (t.id === 'v-reset') datBuoc(0);
    else if (t.id === 'v-play') { if (tuChay) dung(); else { tuChay = true; chay(st.k >= ve.buoc.length ? 1 : st.k + 1); } }
    else if (t.dataset.buoc) { dung(); chay(+t.dataset.buoc); }
    else if (t.id === 'v-full') { const m = $('extra').querySelector('.v-main'), on = !m.classList.contains('full'); m.classList.toggle('full', on); t.textContent = on ? 'Exit full screen' : 'Full screen';
      try { if (on) m.requestFullscreen?.().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen(); } catch { /* trình duyệt không cho */ } }
  }
  function open(id) {
    dung();
    if (id && HINH.some(h => h.id === id)) { if (id !== st.id) { st.cach = 0; st.v = 0; } st.id = id; }
    trang(); scrollTo(0, 0);
  }
  addEventListener('DOMContentLoaded', () => {
    $('extra').addEventListener('click', bam);
    $('extra').addEventListener('change', e => { if (e.target.id === 'v-speed') Speed.set(e.target.value); });
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) { const m = $('extra').querySelector('.v-main.full'); if (m) { m.classList.remove('full'); const t = $('v-full'); if (t) t.textContent = 'Full screen'; } } });
  });
  /* Bài học liên quan đến cách vẽ nào. */
  const THEO_BAI = { 'c3-b8': ['tia-phan-giac'], 'c4-b16': ['trung-diem', 'trung-truc'], 'c9-b34': ['trung-tuyen', 'duong-phan-giac'], 'c9-b35': ['trung-truc', 'duong-cao'] };
  const links = bai => (THEO_BAI[bai] || []).map(id => `<a class="go" href="#ve-${id}">How to draw: ${HINH.find(h => h.id === id).ten.toLowerCase()}</a>`).join('');
  return { open, stop: dung, links, HINH };
})();
