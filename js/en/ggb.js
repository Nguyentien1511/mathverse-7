/* Tệp sinh tự động bởi i18n/build.mjs từ js/ggb.js – đừng sửa trực tiếp. */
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
    { id: 'song-song', nhom: 'sgk', bai: 'c3-b10', ten: 'Two parallel lines', khung: [-6, 6, -3.5, 4],
      keo: 'Drag C, A or B. There is always exactly one line g through C parallel to AB, and the two alternate interior angles are always equal.',
      cach: ['Choose the Line tool and click two places to draw line AB.', 'Choose the Point tool and mark a point C off line AB.', 'Press More, choose Parallel Line, click point C and then line AB.'],
      cmd: ['A = (-3, -1.5)', 'B = (3, -1.5)', 'f = Line(A, B)', 'C = (-0.5, 2)', 'g = Line(C, f)', 'n = Segment(A, C)', 'D = C - (B - A)', 'α = Angle(B, A, C)', 'β = Angle(D, C, A)', { an: ['D'] }, { dut: ['n'] }, { ten: ['f', 'n'] }] },
    { id: 'phan-giac', nhom: 'sgk', bai: 'c3-b8', ten: 'Angle bisector ray', khung: [-5.5, 6, -3.5, 4],
      keo: 'Drag B or C to change angle BAC. The two angles on either side of ray AI are always equal.',
      cach: ['Press More, choose Ray: draw ray AB, then ray AC.', 'Choose the Angle Bisector tool.', 'Click B, A, C in turn. The part of the line going from A into the angle is the bisector ray.'],
      cmd: ['A = (-3, -2)', 'B = (3, -2)', 'C = (0, 2.5)', 'a = Ray(A, B)', 'b = Ray(A, C)', 'I = Intersect(AngleBisector(B, A, C), Segment(B, C))', 'p = Ray(A, I)', 'α = Angle(B, A, I)', 'β = Angle(I, A, C)', { mau: ['p', 214, 40, 57] }, { ten: ['a', 'b', 'p'] }] },
    { id: 'trung-truc', nhom: 'sgk', bai: 'c4-b16', ten: 'Perpendicular bisector of a segment', khung: [-6, 6, -3.5, 4],
      keo: 'Drag P along the perpendicular bisector: PA always equals PB. Drag A or B and the bisector follows.',
      cach: ['Choose the Segment tool and draw segment AB.', 'Press More, choose Midpoint or Center and click segment AB.', 'Choose Perpendicular Line, click the midpoint and then segment AB (or use the Perpendicular Bisector tool).'],
      cmd: ['A = (-3, -1)', 'B = (3, -1)', 's = Segment(A, B)', 'M = Midpoint(A, B)', 'd = PerpendicularBisector(A, B)', 'P = Point(d)', 'SetCoords(P, 0, 2.5)', 'u = Segment(P, A)', 'v = Segment(P, B)', { so: ['u', 'v'] }, { mau: ['d', 214, 40, 57] }, { ten: ['s'] }] },
    { id: 'ba-canh', nhom: 'sgk', bai: 'c4-b13', ten: 'Triangle from three sides', khung: [-6.5, 8, -6, 7.5],
      keo: 'Move the three sliders to change the side lengths. When the two circles do not meet, no triangle can be drawn.',
      cach: ['Press More, choose Segment with Given Length and draw AB = 4.', 'Choose Circle: Center & Radius: centre A radius 6, centre B radius 5.', 'Choose the Point tool, click where the two circles cross to get C, then use Polygon to join A, B, C.'],
      cmd: [...truot('c', 1, 8, 0.5, 4, 'AB = %v', 30), ...truot('a', 1, 8, 0.5, 5, 'BC = %v', 70), ...truot('b', 1, 8, 0.5, 6, 'CA = %v', 110),
        'A = (-2, 0)', 'B = A + (c, 0)', 'k = Circle(A, b)', 'm = Circle(B, a)', 'C = Intersect(k, m, 1)', 'D = Intersect(k, m, 2)', 't1 = Polygon(A, B, C)', 't2 = Polygon(A, B, D)', { dut: ['k', 'm'] }, { ten: ['k', 'm'] }] },
    { id: 'hai-canh', nhom: 'sgk', bai: 'c4-b14', ten: 'Triangle from two sides and the included angle', khung: [-7, 7, -4, 6.5],
      keo: 'Change AB, AC and angle A. Watch the three angles: when is the triangle acute?',
      cach: ['Press More, choose Segment with Given Length and draw AB = 6.', 'Choose Angle with Given Size: click B, click A, type 60°. GeoGebra adds a point on the new side of the angle.', 'Draw the ray from A through that point and the circle with centre A radius 5; take the crossing as C and join B to C.', 'Choose the Angle tool to measure the three angles.'],
      cmd: [...truot('c', 2, 8, 0.5, 6, 'AB = %v', 30), ...truot('b', 2, 8, 0.5, 5, 'AC = %v', 70), ...truot('θ', '10°', '160°', '1°', '60°', '∠A = %v', 110),
        'A = (-3, -2)', 'B = A + (c, 0)', 'C = Rotate(A + (b, 0), θ, A)', 't1 = Polygon(A, B, C)', ...GOC_TG] },
    { id: 'hai-goc', nhom: 'sgk', bai: 'c4-b14', ten: 'Triangle from one side and two angles', khung: [-7, 7, -4, 6.5],
      keo: 'Change side AB and angles A and B. When the two angles add to 180° or more, the two rays do not meet.',
      cach: ['Press More, choose Segment with Given Length and draw AB = 6.', 'Choose Angle with Given Size: make a 50° angle at A (counter-clockwise) and a 60° angle at B (clockwise).', 'Draw the two rays, choose the Point tool and click where they cross to get C.'],
      cmd: [...truot('c', 2, 8, 0.5, 6, 'AB = %v', 30), ...truot('p', '10°', '120°', '1°', '50°', '∠A = %v', 70), ...truot('q', '10°', '120°', '1°', '60°', '∠B = %v', 110),
        'A = (-3, -2)', 'B = A + (c, 0)', 'm = Ray(A, Rotate(B, p, A))', 'n = Ray(B, Rotate(A, -q, B))', 'C = Intersect(m, n)', 't1 = Polygon(A, B, C)', 'γ = Angle(A, C, B)', { dut: ['m', 'n'] }, { ten: ['m', 'n'] }] },
    { id: 'tam-giac-vuong', nhom: 'sgk', bai: 'c4-b15', so: '2', ten: 'Right triangle from a leg and the hypotenuse', khung: [-7, 8, -4.5, 7],
      keo: 'Change leg AB and hypotenuse BC, and read the length of AC.',
      cach: ['Press More, choose Segment with Given Length and draw AB = 4.', 'Choose Perpendicular Line: click A, then segment AB.', 'Draw the circle with centre B radius 6 and use the Point tool where it crosses the perpendicular to get C.'],
      cmd: [...truot('c', 1, 7, 0.5, 4, 'AB = %v', 30), ...truot('a', 2, 8, 0.5, 6, 'BC = %v', 70),
        'A = (-2, -2)', 'B = A + (c, 0)', 'd = Ray(A, A + (0, 1))', 'k = Circle(B, a)', 'C = Intersect(d, k)', 't1 = Polygon(A, B, C)', 'e = Segment(A, C)', 'α = Angle(B, A, C)', { so: ['e'] }, { dut: ['k', 'd'] }, { ten: ['k', 'd'] }] },

    { id: 'tong-goc', nhom: 'bai', bai: 'c4-b12', ten: 'Angle sum of a triangle', khung: [-6.5, 6.5, -3.5, 5],
      keo: 'Drag the vertices A, B, C anywhere. The angles change but their sum is always 180°.',
      cach: ['Choose the Polygon tool and draw triangle ABC.', 'Press More, choose Angle and click inside the triangle to measure all three angles.', 'Add the three measures, drag a vertex and add again.'],
      cmd: [...TG, ...GOC_TG, 'T = Text("∠A + ∠B + ∠C = " + (α + β + γ), (-6, 4.5))'] },
    { id: 'tam-giac-can', nhom: 'bai', bai: 'c4-b16', ten: 'Isosceles triangle', khung: [-6.5, 6.5, -3.5, 5],
      keo: 'Drag vertex A up and down (A lies on the perpendicular bisector of BC). AB = AC and angle B always equals angle C.',
      cach: ['Draw segment BC, then press More and choose Perpendicular Bisector.', 'Choose the Point tool, mark A on the bisector and use Polygon to join A, B, C.', 'Use Distance or Length for AB and AC, and Angle for angles B and C.'],
      cmd: ['B = (-3, -2)', 'C = (3, -2)', 'd = PerpendicularBisector(B, C)', 'A = Point(d)', 'SetCoords(A, 0, 3)', 't1 = Polygon(B, C, A)', 'u = Segment(A, B)', 'v = Segment(A, C)', 'β = Angle(C, B, A)', 'γ = Angle(A, C, B)', { so: ['u', 'v'] }, { dut: ['d'] }, { ten: ['d'] }] },
    { id: 'trung-tuyen', nhom: 'bai', bai: 'c9-b34', so: '2', ten: 'The three medians', khung: [-6.5, 6.5, -3.5, 5],
      keo: 'Drag the vertices. The three medians always pass through G, and AG : AM is always two thirds (≈ 0.67).',
      cach: ['Draw triangle ABC.', 'Press More and use Midpoint or Center on the three sides.', 'Use Segment to join each vertex to the midpoint of the opposite side, then place a Point where they cross to get G.'],
      cmd: [...TG, 'M = Midpoint(B, C)', 'N = Midpoint(C, A)', 'P = Midpoint(A, B)', 'm = Segment(A, M)', 'n = Segment(B, N)', 'p = Segment(C, P)', 'G = Intersect(m, n)', 'T = Text("AG : AM = " + (Distance(A, G) / Distance(A, M)), (-6, 4.5))', { mau: ['G', 214, 40, 57] }, { ten: ['m', 'n', 'p'] }] },
    { id: 'phan-giac-tg', nhom: 'bai', bai: 'c9-b34', ten: 'The three angle bisectors', khung: [-6.5, 6.5, -3.5, 5],
      keo: 'Drag the vertices. The three bisectors always meet at I, and I is equidistant from the three sides.',
      cach: ['Draw triangle ABC.', 'Press More, choose Angle Bisector and bisect two of the angles.', 'Place a Point at the crossing to get I, draw a Perpendicular Line from I to a side, then a Circle with Center through Point.'],
      cmd: [...TG, 'm = Segment(A, Intersect(AngleBisector(B, A, C), Segment(B, C)))', 'n = Segment(B, Intersect(AngleBisector(C, B, A), Segment(C, A)))', 'p = Segment(C, Intersect(AngleBisector(A, C, B), Segment(A, B)))', 'I = Intersect(m, n)', 'k = Incircle(A, B, C)', 'H = Intersect(PerpendicularLine(I, Line(B, C)), Line(B, C))', 'r = Segment(I, H)', 'δ = Angle(C, H, I)', { mau: ['r', 214, 40, 57] }, { mau: ['I', 214, 40, 57] }, { ten: ['m', 'n', 'p', 'k', 'r', 'δ'] }] },
    { id: 'trung-truc-tg', nhom: 'bai', bai: 'c9-b35', so: '2', ten: 'The three perpendicular bisectors', khung: [-6.5, 6.5, -5, 5],
      keo: 'Drag the vertices. The three perpendicular bisectors always meet at O and OA = OB = OC. Try making an obtuse angle.',
      cach: ['Draw triangle ABC.', 'Press More, use Perpendicular Bisector on two sides and place a Point at the crossing to get O.', 'Choose Circle with Center through Point: centre O, through A.'],
      cmd: [...TG, 'm = PerpendicularBisector(B, C)', 'n = PerpendicularBisector(C, A)', 'p = PerpendicularBisector(A, B)', 'O = Intersect(m, n)', 'k = Circle(O, A)', 'u = Segment(O, A)', 'v = Segment(O, B)', 'w = Segment(O, C)', { so: ['u', 'v', 'w'] }, { dut: ['m', 'n', 'p'] }, { mau: ['O', 214, 40, 57] }, { ten: ['m', 'n', 'p', 'k'] }] },
    { id: 'duong-cao', nhom: 'bai', bai: 'c9-b35', ten: 'The three altitudes', khung: [-6.5, 6.5, -5, 5],
      keo: 'Drag the vertices. The three altitudes meet at the orthocentre H. In an obtuse triangle H lies outside.',
      cach: ['Draw triangle ABC.', 'Press More, choose Perpendicular Line: click vertex A, then side BC.', 'Do the same from vertex B and place a Point at the crossing to get H.'],
      cmd: [...TG, 'm = PerpendicularLine(A, Line(B, C))', 'n = PerpendicularLine(B, Line(C, A))', 'p = PerpendicularLine(C, Line(A, B))', 'H = Intersect(m, n)', 'D = Intersect(m, Line(B, C))', 'E = Intersect(n, Line(C, A))', 'F = Intersect(p, Line(A, B))', 'u = Segment(A, D)', 'v = Segment(B, E)', 'w = Segment(C, F)', { dut: ['m', 'n', 'p'] }, { mau: ['H', 214, 40, 57] }, { ten: ['m', 'n', 'p', 'u', 'v', 'w'] }] },

    { id: 'tu-do', nhom: 'tu', bai: null, ten: 'Free drawing', khung: [-8, 8, -5, 5], keo: 'A blank canvas with all the tools. Draw any figure, or redo a practice task.',
      cach: ['Choose a tool next to the canvas; press More to show more tools.', 'Click on the canvas to place points as the tool asks.', 'Choose the Move tool and drag points to watch the figure change.'], cmd: [] }
  ];
  const NHOM = [['sgk', 'Textbook practice (pages 110–114)'], ['bai', 'Dynamic figures by lesson'], ['tu', 'Explore on your own']];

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
      s.onload = () => (window.GGBApplet ? ok() : hong(new Error('missing')));
      s.onerror = () => { s.remove(); tai = null; hong(new Error('network')); };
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

  const bao = (chu, nutLai) => { const b = $('gg-box'); if (b) b.innerHTML = `<p class="gg-tai" role="status">${chu}</p>${nutLai ? '<p class="gg-tai"><button type="button" id="gg-lai2">Try again</button></p>' : ''}`; };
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
    if (window.claude) return bao(`GeoGebra only runs on the teaching site. Open: <a href="${LINK_DAY}" target="_blank" rel="noopener">${LINK_DAY}</a>`);
    bao('Loading GeoGebra… (needs an internet connection)');
    try { await napThuVien(); }
    catch { if (so === lan) bao('GeoGebra could not be loaded. Check your network and try again.', true); return; }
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
      <header class="v-head"><h1>${Art.icon('pen')}GeoGebra – dynamic drawing</h1><p>Pick a figure, drag the points to explore, then press <b>Draw it</b> to rebuild it step by step.</p></header>
      ${VeHinh.chonCongCu('ggb')}
      <nav class="gg-pick" aria-label="Choose a figure">${NHOM.map(([nhom, ten]) => `<div><p>${ten}</p><div>${HINH.filter(x => x.nhom === nhom).map(x => `<button type="button" data-gg="${x.id}" aria-pressed="${x.id === h.id}">${x.ten}</button>`).join('')}</div></div>`).join('')}</nav>
      <section class="v-main gg-main">
        <div class="v-board">
          <div class="v-bar"><div role="group" aria-label="Mode">${h.nhom === 'tu' ? '' : `<button type="button" data-tu="0" aria-pressed="${!tu}">Ready figure</button><button type="button" data-tu="1" aria-pressed="${tu}">Draw it</button>`}</div>
            <button type="button" id="gg-lai">Reset</button><button type="button" id="gg-full">Full screen</button></div>
          <div id="gg-box" class="gg-box"></div>
        </div>
        <aside class="v-side"><h2>${h.ten}</h2><p class="gg-keo">${h.keo}</p>
          <h3>Draw it step by step</h3><ol class="gg-buoc">${h.cach.map(x => `<li>${x}</li>`).join('')}</ol>
          ${h.bai ? `<p><a class="go" href="#hoc-${h.bai}">Open the lesson</a></p>` : ''}</aside>
      </section>
      <p class="gg-nguon">Dynamic figures use <a href="https://www.geogebra.org" target="_blank" rel="noopener">GeoGebra®</a> © International GeoGebra Institute, for non-commercial use under the <a href="https://www.geogebra.org/license" target="_blank" rel="noopener">GeoGebra licence</a>.</p>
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
    m.classList.toggle('full', on); $('gg-full').textContent = on ? 'Exit full screen' : 'Full screen';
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
