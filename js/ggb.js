/* GeoGebra trong mục Vẽ hình: hình mẫu kéo được, tự vẽ theo các bước, vẽ tự do.
   GeoGebra được tải từ geogebra.org khi mở trang này (dùng phi thương mại, ghi nguồn ở cuối trang). */
const Ggb = (() => {
  const NGUON = 'https://www.geogebra.org/apps/deployggb.js';
  const LINK_DAY = 'https://nguyentien1511.github.io/mathverse-7/#geogebra';
  const $ = id => document.getElementById(id);

  const TG = ['A = (-1, 3)', 'B = (-4, -2)', 'C = (4, -2)', 't1 = Polygon(B, C, A)'];
  const GOC_TG = ['α = Angle(B, A, C)', 'β = Angle(C, B, A)', 'γ = Angle(A, C, B)'];
  const truot = (ten, min, max, buoc, gt, chu, y) => [`${ten} = Slider(${min}, ${max}, ${buoc})`, `SetValue(${ten}, ${gt})`, { truot: ten, chu, y }];

  /* cmd: lệnh GeoGebra (luôn viết bằng tiếng Anh); phần tử dạng đối tượng là chỉnh cách hiển thị. */
  const HINH = [
    { id: 'song-song', nhom: 'sgk', bai: 'c3-b10', ten: 'Hai đường thẳng song song', khung: [-6, 6, -3.5, 4],
      keo: 'Kéo điểm C, A hoặc B. Qua C luôn chỉ có một đường thẳng g song song với AB, và hai góc so le trong luôn bằng nhau.',
      cach: ['Chọn công cụ Đường thẳng qua 2 điểm, bấm hai chỗ để vẽ đường thẳng AB.', 'Chọn công cụ Điểm mới, chấm điểm C ở ngoài đường thẳng AB.', 'Bấm More, chọn công cụ Đường song song, bấm điểm C rồi bấm đường thẳng AB.'],
      cmd: ['A = (-3, -1.5)', 'B = (3, -1.5)', 'f = Line(A, B)', 'C = (-0.5, 2)', 'g = Line(C, f)', 'n = Segment(A, C)', 'D = C - (B - A)', 'α = Angle(B, A, C)', 'β = Angle(D, C, A)', { an: ['D'] }, { dut: ['n'] }, { ten: ['f', 'n'] }] },
    { id: 'phan-giac', nhom: 'sgk', bai: 'c3-b8', ten: 'Tia phân giác của một góc', khung: [-5.5, 6, -3.5, 4],
      keo: 'Kéo điểm B hoặc C để đổi góc BAC. Hai góc ở hai bên tia AI luôn bằng nhau.',
      cach: ['Bấm More, chọn công cụ Tia đi qua 2 điểm: vẽ tia AB rồi tia AC.', 'Chọn công cụ Đường phân giác.', 'Bấm lần lượt ba điểm B, A, C. Phần đường thẳng đi từ A vào trong góc là tia phân giác.'],
      cmd: ['A = (-3, -2)', 'B = (3, -2)', 'C = (0, 2.5)', 'a = Ray(A, B)', 'b = Ray(A, C)', 'I = Intersect(AngleBisector(B, A, C), Segment(B, C))', 'p = Ray(A, I)', 'α = Angle(B, A, I)', 'β = Angle(I, A, C)', { mau: ['p', 214, 40, 57] }, { ten: ['a', 'b', 'p'] }] },
    { id: 'trung-truc', nhom: 'sgk', bai: 'c4-b16', ten: 'Đường trung trực của đoạn thẳng', khung: [-6, 6, -3.5, 4],
      keo: 'Kéo điểm P dọc theo đường trung trực: PA luôn bằng PB. Kéo A hoặc B thì đường trung trực đổi theo.',
      cach: ['Chọn công cụ Đoạn thẳng, vẽ đoạn thẳng AB.', 'Bấm More, chọn công cụ Trung điểm hoặc tâm, bấm vào đoạn thẳng AB.', 'Chọn công cụ Đường vuông góc, bấm trung điểm rồi bấm đoạn AB (hoặc dùng công cụ Đường trung trực).'],
      cmd: ['A = (-3, -1)', 'B = (3, -1)', 's = Segment(A, B)', 'M = Midpoint(A, B)', 'd = PerpendicularBisector(A, B)', 'P = Point(d)', 'SetCoords(P, 0, 2.5)', 'u = Segment(P, A)', 'v = Segment(P, B)', { so: ['u', 'v'] }, { mau: ['d', 214, 40, 57] }, { ten: ['s'] }] },
    { id: 'ba-canh', nhom: 'sgk', bai: 'c4-b13', ten: 'Tam giác biết ba cạnh', khung: [-6.5, 8, -6, 7.5],
      keo: 'Kéo ba thanh trượt đổi độ dài ba cạnh. Khi hai đường tròn không cắt nhau thì không vẽ được tam giác.',
      cach: ['Bấm More, chọn công cụ Đoạn thẳng với độ dài cố định, vẽ AB = 4.', 'Chọn công cụ Đường tròn khi biết tâm và bán kính: tâm A bán kính 6, tâm B bán kính 5.', 'Chọn công cụ Điểm mới, bấm vào chỗ hai đường tròn cắt nhau được điểm C, rồi dùng công cụ Đa giác nối A, B, C.'],
      cmd: [...truot('c', 1, 8, 0.5, 4, 'AB = %v', 30), ...truot('a', 1, 8, 0.5, 5, 'BC = %v', 70), ...truot('b', 1, 8, 0.5, 6, 'CA = %v', 110),
        'A = (-2, 0)', 'B = A + (c, 0)', 'k = Circle(A, b)', 'm = Circle(B, a)', 'C = Intersect(k, m, 1)', 'D = Intersect(k, m, 2)', 't1 = Polygon(A, B, C)', 't2 = Polygon(A, B, D)', { dut: ['k', 'm'] }, { ten: ['k', 'm'] }] },
    { id: 'hai-canh', nhom: 'sgk', bai: 'c4-b14', ten: 'Tam giác biết hai cạnh và góc xen giữa', khung: [-7, 7, -4, 6.5],
      keo: 'Đổi AB, AC và góc A. Quan sát ba góc: tam giác khi nào là tam giác nhọn?',
      cach: ['Bấm More, chọn công cụ Đoạn thẳng với độ dài cố định, vẽ AB = 6.', 'Chọn công cụ Góc với độ lớn cho trước: bấm B, bấm A, nhập 60°. GeoGebra tạo thêm một điểm trên cạnh mới của góc.', 'Vẽ tia từ A qua điểm vừa tạo và đường tròn tâm A bán kính 5, lấy chỗ cắt làm điểm C rồi nối B với C.', 'Chọn công cụ Góc để đo ba góc.'],
      cmd: [...truot('c', 2, 8, 0.5, 6, 'AB = %v', 30), ...truot('b', 2, 8, 0.5, 5, 'AC = %v', 70), ...truot('θ', '10°', '160°', '1°', '60°', '∠A = %v', 110),
        'A = (-3, -2)', 'B = A + (c, 0)', 'C = Rotate(A + (b, 0), θ, A)', 't1 = Polygon(A, B, C)', ...GOC_TG] },
    { id: 'hai-goc', nhom: 'sgk', bai: 'c4-b14', ten: 'Tam giác biết một cạnh và hai góc', khung: [-7, 7, -4, 6.5],
      keo: 'Đổi cạnh AB và hai góc A, B. Khi tổng hai góc từ 180° trở lên thì hai tia không cắt nhau.',
      cach: ['Bấm More, chọn công cụ Đoạn thẳng với độ dài cố định, vẽ AB = 6.', 'Chọn công cụ Góc với độ lớn cho trước: dựng góc 50° tại A (ngược chiều kim đồng hồ) và góc 60° tại B (cùng chiều kim đồng hồ).', 'Vẽ hai tia, chọn công cụ Điểm mới rồi bấm vào chỗ hai tia cắt nhau được điểm C.'],
      cmd: [...truot('c', 2, 8, 0.5, 6, 'AB = %v', 30), ...truot('p', '10°', '120°', '1°', '50°', '∠A = %v', 70), ...truot('q', '10°', '120°', '1°', '60°', '∠B = %v', 110),
        'A = (-3, -2)', 'B = A + (c, 0)', 'm = Ray(A, Rotate(B, p, A))', 'n = Ray(B, Rotate(A, -q, B))', 'C = Intersect(m, n)', 't1 = Polygon(A, B, C)', 'γ = Angle(A, C, B)', { dut: ['m', 'n'] }, { ten: ['m', 'n'] }] },
    { id: 'tam-giac-vuong', nhom: 'sgk', bai: 'c4-b15', so: '2', ten: 'Tam giác vuông biết cạnh góc vuông và cạnh huyền', khung: [-7, 8, -4.5, 7],
      keo: 'Đổi cạnh góc vuông AB và cạnh huyền BC, đọc độ dài cạnh AC.',
      cach: ['Bấm More, chọn công cụ Đoạn thẳng với độ dài cố định, vẽ AB = 4.', 'Chọn công cụ Đường vuông góc: bấm A rồi bấm đoạn AB.', 'Vẽ đường tròn tâm B bán kính 6, dùng công cụ Điểm mới bấm vào chỗ đường tròn cắt đường vuông góc được điểm C.'],
      cmd: [...truot('c', 1, 7, 0.5, 4, 'AB = %v', 30), ...truot('a', 2, 8, 0.5, 6, 'BC = %v', 70),
        'A = (-2, -2)', 'B = A + (c, 0)', 'd = Ray(A, A + (0, 1))', 'k = Circle(B, a)', 'C = Intersect(d, k)', 't1 = Polygon(A, B, C)', 'e = Segment(A, C)', 'α = Angle(B, A, C)', { so: ['e'] }, { dut: ['k', 'd'] }, { ten: ['k', 'd'] }] },

    { id: 'tong-goc', nhom: 'bai', bai: 'c4-b12', ten: 'Tổng ba góc của tam giác', khung: [-6.5, 6.5, -3.5, 5],
      keo: 'Kéo ba đỉnh A, B, C tuỳ ý. Ba góc thay đổi nhưng tổng luôn bằng 180°.',
      cach: ['Chọn công cụ Đa giác, vẽ tam giác ABC.', 'Bấm More, chọn công cụ Góc, bấm vào bên trong tam giác để đo cả ba góc.', 'Cộng ba số đo rồi kéo một đỉnh, cộng lại.'],
      cmd: [...TG, ...GOC_TG, 'T = Text("∠A + ∠B + ∠C = " + (α + β + γ), (-6, 4.5))'] },
    { id: 'tam-giac-can', nhom: 'bai', bai: 'c4-b16', ten: 'Tam giác cân', khung: [-6.5, 6.5, -3.5, 5],
      keo: 'Kéo đỉnh A lên, xuống (A nằm trên đường trung trực của BC). AB = AC và góc B luôn bằng góc C.',
      cach: ['Vẽ đoạn BC, rồi bấm More và chọn công cụ Đường trung trực.', 'Chọn công cụ Điểm mới, chấm A trên đường trung trực, dùng Đa giác nối A, B, C.', 'Dùng công cụ Khoảng cách đo AB, AC và công cụ Góc đo hai góc B, C.'],
      cmd: ['B = (-3, -2)', 'C = (3, -2)', 'd = PerpendicularBisector(B, C)', 'A = Point(d)', 'SetCoords(A, 0, 3)', 't1 = Polygon(B, C, A)', 'u = Segment(A, B)', 'v = Segment(A, C)', 'β = Angle(C, B, A)', 'γ = Angle(A, C, B)', { so: ['u', 'v'] }, { dut: ['d'] }, { ten: ['d'] }] },
    { id: 'trung-tuyen', nhom: 'bai', bai: 'c9-b34', so: '2', ten: 'Ba đường trung tuyến', khung: [-6.5, 6.5, -3.5, 5],
      keo: 'Kéo ba đỉnh. Ba trung tuyến luôn cùng đi qua G và AG : AM luôn bằng hai phần ba (≈ 0,67).',
      cach: ['Vẽ tam giác ABC.', 'Bấm More, chọn công cụ Trung điểm hoặc tâm cho ba cạnh.', 'Dùng Đoạn thẳng nối mỗi đỉnh với trung điểm cạnh đối diện, rồi đặt Điểm mới tại chỗ cắt được G.'],
      cmd: [...TG, 'M = Midpoint(B, C)', 'N = Midpoint(C, A)', 'P = Midpoint(A, B)', 'm = Segment(A, M)', 'n = Segment(B, N)', 'p = Segment(C, P)', 'G = Intersect(m, n)', 'T = Text("AG : AM = " + (Distance(A, G) / Distance(A, M)), (-6, 4.5))', { mau: ['G', 214, 40, 57] }, { ten: ['m', 'n', 'p'] }] },
    { id: 'phan-giac-tg', nhom: 'bai', bai: 'c9-b34', ten: 'Ba đường phân giác', khung: [-6.5, 6.5, -3.5, 5],
      keo: 'Kéo ba đỉnh. Ba đường phân giác luôn đồng quy tại I, và I cách đều ba cạnh.',
      cach: ['Vẽ tam giác ABC.', 'Bấm More, chọn công cụ Đường phân giác, vẽ phân giác hai góc.', 'Đặt Điểm mới tại chỗ cắt được I, kẻ Đường vuông góc từ I xuống một cạnh, rồi vẽ Đường tròn khi biết tâm và 1 điểm trên đường tròn.'],
      cmd: [...TG, 'm = Segment(A, Intersect(AngleBisector(B, A, C), Segment(B, C)))', 'n = Segment(B, Intersect(AngleBisector(C, B, A), Segment(C, A)))', 'p = Segment(C, Intersect(AngleBisector(A, C, B), Segment(A, B)))', 'I = Intersect(m, n)', 'k = Incircle(A, B, C)', 'H = Intersect(PerpendicularLine(I, Line(B, C)), Line(B, C))', 'r = Segment(I, H)', 'δ = Angle(C, H, I)', { mau: ['r', 214, 40, 57] }, { mau: ['I', 214, 40, 57] }, { ten: ['m', 'n', 'p', 'k', 'r', 'δ'] }] },
    { id: 'trung-truc-tg', nhom: 'bai', bai: 'c9-b35', so: '2', ten: 'Ba đường trung trực', khung: [-6.5, 6.5, -5, 5],
      keo: 'Kéo ba đỉnh. Ba đường trung trực luôn đồng quy tại O và OA = OB = OC. Thử làm tam giác có góc tù.',
      cach: ['Vẽ tam giác ABC.', 'Bấm More, chọn công cụ Đường trung trực cho hai cạnh, đặt Điểm mới tại chỗ cắt được O.', 'Chọn công cụ Đường tròn khi biết tâm và 1 điểm trên đường tròn: tâm O, đi qua A.'],
      cmd: [...TG, 'm = PerpendicularBisector(B, C)', 'n = PerpendicularBisector(C, A)', 'p = PerpendicularBisector(A, B)', 'O = Intersect(m, n)', 'k = Circle(O, A)', 'u = Segment(O, A)', 'v = Segment(O, B)', 'w = Segment(O, C)', { so: ['u', 'v', 'w'] }, { dut: ['m', 'n', 'p'] }, { mau: ['O', 214, 40, 57] }, { ten: ['m', 'n', 'p', 'k'] }] },
    { id: 'duong-cao', nhom: 'bai', bai: 'c9-b35', ten: 'Ba đường cao', khung: [-6.5, 6.5, -5, 5],
      keo: 'Kéo ba đỉnh. Ba đường cao đồng quy tại trực tâm H. Với tam giác tù, H nằm ngoài tam giác.',
      cach: ['Vẽ tam giác ABC.', 'Bấm More, chọn công cụ Đường vuông góc: bấm đỉnh A rồi bấm cạnh BC.', 'Làm tương tự với đỉnh B, đặt Điểm mới tại chỗ cắt được H.'],
      cmd: [...TG, 'm = PerpendicularLine(A, Line(B, C))', 'n = PerpendicularLine(B, Line(C, A))', 'p = PerpendicularLine(C, Line(A, B))', 'H = Intersect(m, n)', 'D = Intersect(m, Line(B, C))', 'E = Intersect(n, Line(C, A))', 'F = Intersect(p, Line(A, B))', 'u = Segment(A, D)', 'v = Segment(B, E)', 'w = Segment(C, F)', { dut: ['m', 'n', 'p'] }, { mau: ['H', 214, 40, 57] }, { ten: ['m', 'n', 'p', 'u', 'v', 'w'] }] },

    { id: 'tu-do', nhom: 'tu', bai: null, ten: 'Vẽ tự do', khung: [-8, 8, -5, 5], keo: 'Khung vẽ trống với đủ công cụ. Em vẽ bất kì hình nào, hoặc làm lại bài thực hành.',
      cach: ['Chọn công cụ ở bên cạnh khung vẽ; bấm More để hiện thêm công cụ.', 'Bấm lên khung để đặt điểm theo hướng dẫn của công cụ.', 'Chọn công cụ Di chuyển rồi kéo điểm để quan sát hình thay đổi.'], cmd: [] }
  ];
  const NHOM = [['sgk', 'Thực hành trong SGK (trang 110–114)'], ['bai', 'Hình động theo bài học'], ['tu', 'Tự khám phá']];

  const st = { id: 'song-song', tu: false };
  const loi = []; // lệnh GeoGebra không chạy được (để kiểm tra)
  let api = null, lan = 0, tai = null;

  const hinh = () => HINH.find(h => h.id === st.id) || HINH[0];
  const veTu = () => st.tu || hinh().nhom === 'tu';

  /* Tải GeoGebra một lần; hỏng thì lần sau thử lại. */
  function napThuVien() {
    tai ??= new Promise((ok, hong) => {
      if (window.GGBApplet) return ok();
      const s = document.createElement('script');
      s.src = NGUON; s.async = true;
      s.onload = () => (window.GGBApplet ? ok() : hong(new Error('thiếu')));
      s.onerror = () => { s.remove(); tai = null; hong(new Error('mạng')); };
      document.head.append(s);
    });
    return tai;
  }

  /* Đặt khung nhìn mà hai trục cùng tỉ lệ, để hình không bị méo. */
  function datKhung(a, khung) {
    let w = 0, h = 0;
    try { const v = JSON.parse(a.getViewProperties(1)); w = v.width; h = v.height; } catch { /* bản cũ không có hàm này */ }
    if (!(w > 0 && h > 0)) { const b = $('gg-box'); w = b?.clientWidth || 800; h = b?.clientHeight || 520; }
    const [x0, x1, y0, y1] = khung, tl = Math.min(w / (x1 - x0), h / (y1 - y0)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    a.setCoordSystem(cx - w / tl / 2, cx + w / tl / 2, cy - h / tl / 2, cy + h / tl / 2);
  }
  function chinh(a, o) {
    if (o.an) o.an.forEach(x => a.setVisible(x, false));
    if (o.dut) o.dut.forEach(x => { a.setLineStyle(x, 10); a.setLineThickness(x, 2); });
    if (o.so) o.so.forEach(x => { a.setLabelStyle(x, 2); a.setLabelVisible(x, true); });
    if (o.ten) o.ten.forEach(x => a.setLabelVisible(x, false));
    if (o.mau) { const [x, r, g, b] = o.mau; a.setColor(x, r, g, b); }
    if (o.truot) { a.setCaption(o.truot, o.chu); a.setLabelStyle(o.truot, 3); a.evalCommand(`SetCoords(${o.truot}, 30, ${o.y})`); }
  }
  /* Góc chỉ tính từ 0° đến 180°, để kéo đỉnh qua cạnh đối diện không thành góc lớn hơn 180°. */
  function gocTrong(a) {
    for (const ten of ['α', 'β', 'γ']) {
      if (!a.exists(ten) || a.getObjectType(ten) !== 'angle') continue;
      const cung = ten === 'β' ? 62 : 48;
      const xml = a.getXML(ten).replace(/<angleStyle val="\d"\/>/, '').replace(/<arcSize val="\d+"\/>/, '');
      a.evalXML(xml.replace('</element>', `<angleStyle val="1"/><arcSize val="${cung}"/></element>`));
    }
  }
  /* Góc bằng nhau thì cùng kí hiệu, khác nhau thì khác kí hiệu (một, hai, ba cung).
     Tính lại mỗi khi hình đổi, so theo số đo đang hiện trên hình. */
  let kieuCu = '', henGoc = 0;
  function kiHieuGoc(a) {
    const ten = ['α', 'β', 'γ'].filter(x => a.exists(x) && a.getObjectType(x) === 'angle' && a.isDefined(x)), gt = [];
    const kieu = ten.map(x => { const v = Math.round(a.getValue(x) * 1800 / Math.PI); const i = gt.indexOf(v); return i < 0 ? gt.push(v) - 1 : i; });
    const moi = ten.map((x, i) => x + kieu[i]).join();
    if (moi === kieuCu) return;
    kieuCu = moi;
    ten.forEach((x, i) => a.evalCommand(`SetDecoration(${x}, ${kieu[i]})`));
  }
  function dung(a) {
    const h = hinh();
    loi.length = 0;
    a.setRounding?.(h.so || '1');
    a.setAxesVisible(false, false); a.setGridVisible(veTu() && h.nhom === 'tu');
    datKhung(a, h.khung);
    if (veTu()) return;
    for (const c of h.cmd) {
      if (typeof c === 'string') { if (!a.evalCommand(c) && !c.startsWith('Set')) loi.push(c); }
      else chinh(a, c);
    }
    gocTrong(a);
    kieuCu = ''; kiHieuGoc(a);
    a.registerUpdateListener?.(() => { clearTimeout(henGoc); henGoc = setTimeout(() => { if (api === a) kiHieuGoc(a); }, 60); });
  }

  const bao = (chu, nutLai) => { const b = $('gg-box'); if (b) b.innerHTML = `<p class="gg-tai" role="status">${chu}</p>${nutLai ? '<p class="gg-tai"><button type="button" id="gg-lai2">Thử lại</button></p>' : ''}`; };
  function kich() {
    const b = $('gg-box'), full = !!b?.closest('.v-main.full');
    return { width: Math.max(280, b?.clientWidth || 800), height: full ? Math.max(360, innerHeight - 110) : Math.round(Math.min(620, Math.max(420, innerHeight * 0.68))) };
  }
  function xoa() {
    lan++;
    try { api?.remove(); } catch { /* đã gỡ */ }
    api = null;
  }
  async function veApplet() {
    xoa();
    const so = lan, h = hinh();
    if (window.claude) return bao(`GeoGebra chỉ chạy trên link dạy. Mở: <a href="${LINK_DAY}" target="_blank" rel="noopener">${LINK_DAY}</a>`);
    bao('Đang tải GeoGebra… (cần có mạng)');
    try { await napThuVien(); }
    catch { if (so === lan) bao('Chưa tải được GeoGebra. Kiểm tra mạng rồi thử lại.', true); return; }
    if (so !== lan || !$('gg-box')) return;
    const { width, height } = kich();
    $('gg-box').innerHTML = '<div id="gg-app"></div>';
    new window.GGBApplet({
      appName: 'geometry', width, height, language: window.HH7_LANG === 'en' ? 'en' : 'vi', borderColor: '#d8e0f5',
      showToolBar: veTu(), showAlgebraInput: false, showMenuBar: false, showResetIcon: false, showZoomButtons: true,
      showFullscreenButton: false, enableRightClick: false, enableShiftDragZoom: true, errorDialogsActive: false, preventFocus: true,
      appletOnLoad: a => {
        if (so !== lan) { try { a.remove(); } catch { /* đã gỡ */ } return; }
        api = a;
        const xong = () => { if (so !== lan) return; dung(a); $('gg-box')?.setAttribute('data-xong', h.id); };
        /* Hình mẫu chỉ cần khung vẽ: ẩn cột công cụ rồi mới đặt khung nhìn. Tự vẽ thì giữ cột công cụ có ghi tên. */
        if (veTu()) xong(); else { a.setPerspective('G'); setTimeout(xong, 500); }
      }
    }, true).inject('gg-app');
  }

  function trang() {
    const el = $('extra'), h = hinh(), tu = veTu();
    el.innerHTML = `<div class="p-wrap gg-wrap">
      <header class="v-head"><h1>${Art.icon('pen')}GeoGebra – vẽ hình động</h1><p>Chọn một hình, kéo các điểm để quan sát, rồi bấm <b>Tự vẽ</b> để làm lại theo các bước.</p></header>
      ${VeHinh.chonCongCu('ggb')}
      <nav class="gg-pick" aria-label="Chọn hình">${NHOM.map(([nhom, ten]) => `<div><p>${ten}</p><div>${HINH.filter(x => x.nhom === nhom).map(x => `<button type="button" data-gg="${x.id}" aria-pressed="${x.id === h.id}">${x.ten}</button>`).join('')}</div></div>`).join('')}</nav>
      <section class="v-main gg-main">
        <div class="v-board">
          <div class="v-bar"><div role="group" aria-label="Chế độ">${h.nhom === 'tu' ? '' : `<button type="button" data-tu="0" aria-pressed="${!tu}">Hình mẫu</button><button type="button" data-tu="1" aria-pressed="${tu}">Tự vẽ</button>`}</div>
            <button type="button" id="gg-lai">Làm lại</button><button type="button" id="gg-full">Toàn màn hình</button></div>
          <div id="gg-box" class="gg-box"></div>
        </div>
        <aside class="v-side"><h2>${h.ten}</h2><p class="gg-keo">${h.keo}</p>
          <h3>Tự vẽ theo các bước</h3><ol class="gg-buoc">${h.cach.map(x => `<li>${x}</li>`).join('')}</ol>
          ${h.bai ? `<p><a class="go" href="#hoc-${h.bai}">Mở bài học</a></p>` : ''}</aside>
      </section>
      <p class="gg-nguon">Hình động dùng <a href="https://www.geogebra.org" target="_blank" rel="noopener">GeoGebra®</a> © International GeoGebra Institute, cho mục đích phi thương mại theo <a href="https://www.geogebra.org/license" target="_blank" rel="noopener">giấy phép GeoGebra</a>.</p>
      </div>${Home.footer()}`;
    veApplet();
  }
  /* setSize chỉ đổi phần bên trong của GeoGebra; hai lớp bọc ngoài giữ cỡ cũ nên phải đổi theo. */
  function doiCo() {
    if (!api || !$('gg-box')) return;
    const k = kich(); api.setSize(k.width, k.height);
    for (const el of [$('gg-app'), $('gg-app')?.querySelector('.applet_scaler')]) if (el) { el.style.width = `${k.width}px`; el.style.height = `${k.height}px`; }
    if (!veTu()) setTimeout(() => { if (api) datKhung(api, hinh().khung); }, 300); // hình tự vẽ thì giữ khung nhìn của học sinh
  }
  const toanManHinh = on => {
    const m = $('extra')?.querySelector('.gg-main');
    if (!m || m.classList.contains('full') === on) return;
    m.classList.toggle('full', on); $('gg-full').textContent = on ? 'Thoát toàn màn hình' : 'Toàn màn hình';
    try { if (on) m.requestFullscreen?.().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen(); } catch { /* trình duyệt không cho */ }
    setTimeout(doiCo, 300);
  };
  function bam(e) {
    const t = e.target.closest('.gg-wrap button'); if (!t || t.closest('#gg-app')) return;
    if (t.dataset.gg) { st.id = t.dataset.gg; st.tu = false; trang(); try { history.replaceState(null, '', '#ggb-' + st.id); } catch { /* khung nhúng chặn */ } }
    else if (t.dataset.tu !== undefined) { st.tu = t.dataset.tu === '1'; trang(); }
    else if (t.id === 'gg-lai' || t.id === 'gg-lai2') veApplet();
    else if (t.id === 'gg-full') toanManHinh(!$('extra').querySelector('.gg-main').classList.contains('full'));
  }
  function open(id) {
    if (id && HINH.some(h => h.id === id)) { if (id !== st.id) st.tu = false; st.id = id; }
    trang(); scrollTo(0, 0);
  }
  addEventListener('DOMContentLoaded', () => {
    $('extra').addEventListener('click', bam);
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) toanManHinh(false); });
    let cho = 0;
    addEventListener('resize', () => { clearTimeout(cho); cho = setTimeout(doiCo, 300); });
  });
  const links = bai => HINH.filter(h => h.bai === bai).map(h => `<a class="go" href="#ggb-${h.id}">GeoGebra: ${h.ten}</a>`).join('');
  return { open, stop: xoa, links, HINH, loi, api: () => api };
})();
