/* Lõi dựng hình 3D: camera, nét vẽ (nét khuất tự thành nét đứt), nhãn, kéo điểm. */
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
/** Điểm (x, y) của hình phẳng đặt trên mặt bàn, nâng lên cao h. */
const fl = (x, y, h = 0) => V(x, h, -y);
const RAD = Math.PI / 180;
const rot = (p, o, axis, ang) => p.clone().sub(o).applyAxisAngle(axis.clone().normalize(), ang).add(o);
const mid = (a, b) => a.clone().add(b).multiplyScalar(0.5);
const toward = (a, b, d) => a.clone().add(b.clone().sub(a).normalize().multiplyScalar(d));

const PALETTES = {
  light: { bg: '#e6f0ff', sheet: '#ffffff', grid: '#d8e6fb', grid5: '#b8cff5', margin: '#f0503a', ink: '#1b2a68', red: '#f2553d', yellow: '#ffc12e', teal: '#0a93a8', paper: '#fff3cf', blue: '#2f74f5', green: '#23a455', purple: '#8a52d6', pink: '#e8529f', white: '#ffffff' },
  dark: { bg: '#0b1126', sheet: '#18234a', grid: '#2a3866', grid5: '#40539a', margin: '#f2674f', ink: '#e9eeff', red: '#ff6d55', yellow: '#ffc93f', teal: '#3cc3d6', paper: '#4b3a7d', blue: '#5b97ff', green: '#4fce84', purple: '#b08bff', pink: '#ff7cc0', white: '#cfd8f5' }
};

/* Hình trên các nút ở cạnh khung: xoay, lật, gấp, số đo. */
const ICONS = {
  paint: '<path d="M14 4l6 6-8.5 8.5a2.8 2.8 0 0 1-4 0l-2-2a2.8 2.8 0 0 1 0-4zM6 12h11M4 21c-.9 0-1.6-.7-1.6-1.6C2.4 18 4 16.4 4 16.4s1.6 1.6 1.6 3A1.6 1.6 0 0 1 4 21z"/>',
  turn: '<path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5M19 3.5v4h-4"/>',
  flip: '<path d="M12 3v3m0 4v4m0 4v3M9 12H3m0 0 3.5-3.5M3 12l3.5 3.5M15 12h6m0 0-3.5-3.5M21 12l-3.5 3.5"/>',
  fold: '<path d="M5 4h14v9l-6 7H5zM19 13h-6v7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>',
  ruler: '<path d="M3 16 16 3l5 5L8 21zM7 12l2.5 2.5M10 9l2.5 2.5M13 6l2.5 2.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  cheo: '<path d="M3 8h13v13H3zM3 8l5-5h13v13l-5 5M16 8l5-5M3 21 21 3"/>',
  cheomat: '<path d="M5 5h14v14H5zM5 19 19 5"/>'
};
class Engine {
  constructor(canvas, labelBox) {
    this.canvas = canvas; this.labelBox = labelBox;
    this.docks = { left: [], right: [] }; this.dockEl = {};
    for (const side of ['left', 'right']) { const e = document.createElement('div'); e.className = 'dock ' + side; canvas.parentElement.append(e); this.dockEl[side] = e; this.bindDock(e, side); }
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.r.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(32, 1, 0.1, 300);
    this.hemi = new THREE.HemisphereLight('#ffffff', '#cbbcf0', 2.3);
    const sun = new THREE.DirectionalLight('#ffffff', 1.5);
    sun.position.set(-9, 20, 11); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5;
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, far: 60 });
    this.scene.add(this.hemi, sun);
    this.root = new THREE.Group(); this.scene.add(this.root);
    this.cyl = new THREE.CylinderGeometry(1, 1, 1, 10); this.ball = new THREE.SphereGeometry(1, 20, 14);
    this.box = new THREE.BoxGeometry(1, 1, 1);
    this.view = { az: -0.55, el: 0.45, zoom: 1, r: 8, c: V(0, 0, 0) };
    this.goal = { az: -0.55, el: 0.45, zoom: 1, r: 8, c: V(0, 0, 0) };
    this.labels = []; this.handles = []; this.grabs = []; this.mats = {}; this.segs = []; this.spots = []; this.sizes = {}; this.memo = {};
    this.plane = null; // 'top' | 'front': hình phẳng, vẽ như trong sách giáo khoa
    this.setTheme('light');
    this.bindPointer();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas.parentElement);
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.fonts?.addEventListener('loadingdone', () => { this.sizes = {}; this.dirty = true; });
    const loop = () => { requestAnimationFrame(loop); this.frame(); };
    this.dirty = true; loop();
  }

  setTheme(name) {
    this.pal = PALETTES[name];
    this.scene.background = new THREE.Color(this.pal.bg);
    this.mats = {};
    this.hemi.intensity = name === 'dark' ? 1.9 : 2.3;
    if (this.sheet) this.scene.remove(this.sheet);
    // Tờ giấy ô li: mỗi ô nhỏ là 1 cm.
    const W = 24, H = 18, g = new THREE.Group();
    const page = new THREE.Mesh(new THREE.BoxGeometry(W, 0.12, H), new THREE.MeshLambertMaterial({ color: this.pal.sheet }));
    page.position.y = -0.1; page.receiveShadow = true; g.add(page);
    const lines = (test, color) => {
      const pts = [];
      for (let x = -W / 2 + 1; x < W / 2; x++) if (test(x)) pts.push(V(x, 0, -H / 2), V(x, 0, H / 2));
      for (let z = -H / 2 + 1; z < H / 2; z++) if (test(z)) pts.push(V(-W / 2, 0, z), V(W / 2, 0, z));
      const m = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color }));
      m.position.y = -0.03; g.add(m);
    };
    lines(x => x % 5 !== 0, this.pal.grid); lines(x => x % 5 === 0, this.pal.grid5);
    this.sheet = g; this.scene.add(g);
    this.dirty = true;
  }

  col(c) { return this.pal[c] || c; }
  mat(key, make) { return this.mats[key] || (this.mats[key] = make()); }

  /* ---- Bắt đầu / kết thúc một lượt vẽ ---- */
  begin() {
    this.root.traverse(o => { if (o.userData.own) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); });
    this.root.clear();
    this.inst = {}; this.labels = []; this.handles = []; this.grabs = []; this.bounds = new THREE.Box3(); this.segs = []; this.spots = []; this.docks = { left: [], right: [] }; this.net = false; this.kinds = [];
  }
  end(refit) {
    for (const { geo, mat, order, list, cast } of Object.values(this.inst)) {
      const m = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((x, i) => m.setMatrixAt(i, x));
      m.frustumCulled = false; m.renderOrder = order; m.castShadow = !!cast; this.root.add(m);
    }
    while (this.labelBox.children.length < this.labels.length) this.labelBox.append(document.createElement('span'));
    [...this.labelBox.children].forEach((el, i) => {
      const l = this.labels[i]; el.hidden = !l; if (!l) return;
      if (el.dataset.raw !== l.text) { el.dataset.raw = l.text; M.set(el, l.text); }
      el.className = l.cls;
    });
    this.renderDocks();
    /* Hình đang khai triển thì khung đi theo hình từng bước, kể cả khi không yêu cầu chỉnh lại. */
    if ((refit || this.net) && !this.bounds.isEmpty()) {
      const s = this.bounds.getBoundingSphere(new THREE.Sphere());
      this.goal.r = Math.max(3, s.radius); this.goal.c = s.center;
      // Khung cho hình phẳng: gồm cả chỗ đặt nhãn.
      this.fit = this.bounds.clone(); this.labels.forEach(l => this.fit.expandByPoint(l.p));
    }
    this.dirty = true;
  }
  /* ---- Nút đặt ở hai cạnh khung để không che hình. group: { title, tone, items: [{ icon, label, pressed, tap, drag, refit }] } ---- */
  dock(side, group) { this.docks[side].push(group); }
  renderDocks() {
    for (const [side, box] of Object.entries(this.dockEl)) {
      const groups = this.docks[side], shape = groups.map(g => g.items.map(o => o.head ? 'h' : 'i').join('')).join();
      /* Chỉ dựng lại khi số nút đổi, để nút đang được giữ không bị thay mất. */
      if (box.dataset.shape !== shape) {
        box.dataset.shape = shape;
        box.replaceChildren(...groups.map((g, i) => {
          const wrap = document.createElement('div'); wrap.append(document.createElement('b'));
          g.items.forEach((o, j) => { if (o.head) wrap.append(document.createElement('em')); const b = document.createElement('button'); b.type = 'button'; b.dataset.at = `${i}.${j}`; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"></svg><span></span>'; wrap.append(b); });
          return wrap;
        }));
      }
      groups.forEach((g, i) => {
        const wrap = box.children[i], head = wrap.firstChild;
        head.hidden = !g.title; head.className = g.tone || ''; wrap.classList.toggle('cols', !!g.cols);
        if (head.dataset.raw !== (g.title || '')) { head.dataset.raw = g.title || ''; M.set(head, g.title || ''); }
        const buttons = wrap.querySelectorAll('button'), heads = wrap.querySelectorAll('em'); let k = 0;
        g.items.forEach((o, j) => {
          const b = buttons[j], text = b.lastChild;
          if (o.head) { const em = heads[k++]; if (em.dataset.raw !== o.head) { em.dataset.raw = o.head; M.set(em, o.head); } }
          if (o.aria) b.setAttribute('aria-label', o.aria); else b.removeAttribute('aria-label');
          if (b.dataset.icon !== o.icon) { b.dataset.icon = o.icon; b.firstChild.innerHTML = ICONS[o.icon]; }
          if (text.dataset.raw !== o.label) { text.dataset.raw = o.label; M.set(text, o.label); }
          if (o.pressed === undefined) b.removeAttribute('aria-pressed'); else b.setAttribute('aria-pressed', !!o.pressed);
        });
      });
    }
  }
  /* Chạm là làm ngay (tap), giữ rồi kéo là chỉnh từ từ (drag). Mỗi ngón tay một phiên riêng. */
  bindDock(box, side) {
    const held = new Map(), item = b => { const [i, j] = b.dataset.at.split('.'); return this.docks[side][i]?.items[j]; };
    box.addEventListener('pointerdown', e => {
      const b = e.target.closest('button'); if (!b) return;
      delete b.dataset.dragged; try { b.setPointerCapture(e.pointerId); } catch { /* con trỏ đã nhả */ }
      held.set(e.pointerId, { b, o: item(b), x: e.clientX, y: e.clientY, ctl: null });
    });
    box.addEventListener('pointermove', e => {
      const h = held.get(e.pointerId); if (!h?.o?.drag) return;
      const dx = e.clientX - h.x, dy = e.clientY - h.y;
      if (!h.ctl) { if (Math.hypot(dx, dy) < (e.pointerType === 'mouse' ? 6 : 10)) return; this.dragging = true; this.ongrab?.(); h.ctl = h.o.drag(); h.b.dataset.dragged = 1; }
      h.ctl.move(dx, dy);
    });
    const up = e => { const h = held.get(e.pointerId); if (!h) return; held.delete(e.pointerId); if (!h.ctl) return; this.dragging = held.size > 0; h.ctl.drop?.(); this.ondrop?.(!held.size && !!h.o.refit); };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.dragged) { delete b.dataset.dragged; return; }
      const o = item(b); if (o?.tap) { this.ongrab?.(); o.tap(); }
    });
  }
  put(key, geo, mat, order, m, cast) { (this.inst[key] || (this.inst[key] = { geo, mat, order, list: [], cast })).list.push(m); }
  grow(...pts) { pts.forEach(p => this.bounds.expandByPoint(p)); }
  /** Nét mảnh cho kí hiệu (cung góc, vạch bằng nhau): không làm đổi khung nhìn. */
  stroke(a, b, c = 'ink', w = 0.03) {
    const mat = this.mat('L' + c, () => new THREE.MeshBasicMaterial({ color: this.col(c), transparent: true }));
    this.put('L' + c, this.cyl, mat, 10, this.bar(a, b, this.thin(w))); this.segs.push([a.clone(), b.clone()]);
  }
  /* Hình phẳng dùng nét mảnh như nét vẽ trong sách. */
  thin(w) { return this.plane ? w * 0.72 : w; }
  /** Vạch đánh dấu các đoạn bằng nhau; q là một điểm cùng mặt phẳng, nằm ngoài đoạn ab. */
  tick(a, b, n, q, c = 'ink') {
    const u = b.clone().sub(a).normalize(), d = q.clone().sub(a), v = d.addScaledVector(u, -d.dot(u)).normalize().multiplyScalar(0.24), m = mid(a, b);
    for (let i = 0; i < n; i++) { const p = m.clone().addScaledVector(u, (i - (n - 1) / 2) * 0.2); this.stroke(p.clone().sub(v), p.add(v), c, 0.035); }
  }

  /* ---- Các nét vẽ cơ bản ---- */
  bar(a, b, w) {
    const d = b.clone().sub(a), L = d.length();
    return new THREE.Matrix4().compose(mid(a, b), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), L ? d.divideScalar(L) : V(0, 1, 0)), V(w, L, w));
  }
  line(a, b, c = 'ink', w = 0.045) {
    this.grow(a, b); this.segs.push([a.clone(), b.clone()]); w = this.thin(w);
    const mat = this.mat('L' + c, () => new THREE.MeshBasicMaterial({ color: this.col(c), transparent: true }));
    this.put('L' + c, this.cyl, mat, 10, this.bar(a, b, w));
    this.put('J' + c, this.ball, mat, 10, new THREE.Matrix4().makeScale(w, w, w).setPosition(a));
    this.put('J' + c, this.ball, mat, 10, new THREE.Matrix4().makeScale(w, w, w).setPosition(b));
  }
  dash(a, b, c = 'ink', w = 0.035, hidden = false) {
    this.grow(a, b);
    if (!hidden) this.segs.push([a.clone(), b.clone()]); w = this.thin(w);
    const key = (hidden ? 'H' : 'D') + c, L = a.distanceTo(b), n = Math.max(1, Math.round(L / 0.42));
    const mat = this.mat(key, () => new THREE.MeshBasicMaterial({ color: this.col(c), transparent: true, depthWrite: !hidden, depthFunc: hidden ? THREE.GreaterDepth : THREE.LessEqualDepth }));
    for (let i = 0; i < n; i++) this.put(key, this.cyl, mat, 9, this.bar(a.clone().lerp(b, (i + 0.2) / n), a.clone().lerp(b, (i + 0.75) / n), w));
  }
  /** Cạnh của hình khối: phần bị che tự chuyển thành nét đứt. */
  edge(a, b, see = true) { this.line(a, b); if (see) this.dash(a, b, 'ink', 0.03, true); }
  dot(p, c = 'ink', r = 0.11) {
    this.grow(p); this.spots.push(p.clone()); if (this.plane) r *= 0.8;
    this.put('L' + c + 'dot', this.ball, this.mat('L' + c, () => new THREE.MeshBasicMaterial({ color: this.col(c), transparent: true })), 11, new THREE.Matrix4().makeScale(r, r, r).setPosition(p));
  }
  cube(p, c) {
    this.put('C' + c, this.box, this.mat('C' + c, () => new THREE.MeshLambertMaterial({ color: this.col(c) })), 1, new THREE.Matrix4().makeScale(0.93, 0.93, 0.93).setPosition(p), true);
  }
  geo(pts) {
    const a = []; for (let i = 1; i < pts.length - 1; i++) for (const p of [pts[0], pts[i], pts[i + 1]]) a.push(p.x, p.y, p.z);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.computeVertexNormals(); return g;
  }
  mesh(g, m, order, cast) { const o = new THREE.Mesh(g, m); o.renderOrder = order; o.castShadow = !!cast; o.userData.own = true; this.root.add(o); return o; }
  /** Mặt của hình khối (đa giác lồi). see: nhìn xuyên được. */
  face(pts, c, see) {
    this.grow(...pts); const g = this.geo(pts), tam = pts.reduce((m, p) => m.add(p), V(0, 0, 0)).divideScalar(pts.length);
    g.translate(-tam.x, -tam.y, -tam.z);
    this.mesh(g, this.mat('pre', () => new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 4 })), 5, true).position.copy(tam);
    this.mesh(g, this.mat('F' + c + see, () => new THREE.MeshLambertMaterial({ color: this.col(c), side: THREE.DoubleSide, transparent: true, opacity: see ? see : 1, depthWrite: false, depthFunc: see ? THREE.AlwaysDepth : THREE.LessEqualDepth, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 4 })), 6).position.copy(tam);
  }
  /** Khối đặc (nước) với đáy là đa giác lồi. */
  solid(bottom, h, c) {
    const top = bottom.map(p => p.clone().setY(p.y + h)), m = this.mat('S' + c, () => new THREE.MeshLambertMaterial({ color: this.col(c), side: THREE.DoubleSide }));
    this.mesh(this.geo(top), m, 1); bottom.forEach((p, i) => { const j = (i + 1) % bottom.length; this.mesh(this.geo([p, bottom[j], top[j], top[i]]), m, 1); });
  }
  /** Mảnh giấy phẳng. */
  paper(pts, c = 'paper', opacity = 1) {
    this.grow(...pts);
    this.mesh(this.geo(pts), this.mat('P' + c + opacity, () => new THREE.MeshLambertMaterial({ color: this.col(c), side: THREE.DoubleSide, transparent: opacity < 1, opacity, depthWrite: opacity === 1 })), 2, opacity === 1);
  }
  /** Hình quạt đánh dấu góc giữa hai hướng u, w. Trả về điểm đặt nhãn. */
  wedge(o, u, w, r, c, opacity = 0.3, arc = true) {
    u = u.clone().normalize(); w = w.clone().normalize();
    const ang = u.angleTo(w), n = w.clone().sub(u.clone().multiplyScalar(u.dot(w))).normalize();
    const at = (t, k) => o.clone().addScaledVector(u, k * Math.cos(t)).addScaledVector(n, k * Math.sin(t));
    const N = Math.max(3, Math.ceil(ang / 0.09)), pts = [o.clone()];
    for (let i = 0; i <= N; i++) pts.push(at(ang * i / N, r));
    this.mesh(this.geo(pts), this.mat('W' + c + opacity, () => new THREE.MeshBasicMaterial({ color: this.col(c), side: THREE.DoubleSide, transparent: true, opacity, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })), 7);
    if (arc) { for (let i = 1; i < pts.length - 1; i++) this.stroke(pts[i], pts[i + 1], c, 0.035); this.kiHieu(at, ang, r, c); }
    return at(ang / 2, r + 0.6);
  }
  /** Cung tròn từ hướng u đến hướng w (đánh dấu góc bằng nhau). */
  arc(o, u, w, r, c = 'ink') {
    u = u.clone().normalize(); w = w.clone().normalize();
    const ang = u.angleTo(w), n = w.addScaledVector(u, -u.dot(w)).normalize(), at = t => o.clone().addScaledVector(u, r * Math.cos(t)).addScaledVector(n, r * Math.sin(t));
    for (let i = 0; i < 14; i++) this.stroke(at(ang * i / 14), at(ang * (i + 1) / 14), c, 0.035);
    this.kiHieu((t, k) => o.clone().addScaledVector(u, k * Math.cos(t)).addScaledVector(n, k * Math.sin(t)), ang, r, c);
  }
  /** Góc bằng nhau cùng kí hiệu, khác nhau thì khác: một, hai, ba, bốn cung, rồi cung có gạch.
      Cung ngoài cùng đã vẽ ở nơi gọi; ở đây thêm các cung bên trong và gạch. Loại góc theo thứ tự vẽ trong mỗi lần dựng. */
  kiHieu(at, ang, r, c) {
    const do_ = ang * 180 / Math.PI;
    let i = (this.kinds ||= []).findIndex(k => Math.abs(k - do_) < 0.5);
    if (i < 0) i = this.kinds.push(do_) - 1;
    const [soCung, soGach] = [[1, 0], [2, 0], [3, 0], [4, 0], [1, 1], [2, 1]][i % 6], buoc = Math.min(0.11, r / 6), N = Math.max(8, Math.ceil(ang / 0.12));
    for (let j = 1; j < soCung; j++) for (let q = 0; q < N; q++) this.stroke(at(ang * q / N, r - j * buoc), at(ang * (q + 1) / N, r - j * buoc), c, 0.03);
    if (soGach) this.stroke(at(ang / 2, r - (soCung - 1) * buoc - 0.13), at(ang / 2, r + 0.13), c, 0.035);
  }
  right(o, u, w, s = 0.45, c = 'ink') {
    const a = toward(o, o.clone().add(u), s), b = toward(o, o.clone().add(w), s), k = a.clone().add(b).sub(o);
    this.line(a, k, c, 0.03); this.line(k, b, c, 0.03);
  }
  curve(o, r, u, w, c = 'teal', width = 0.04) {
    let p = o.clone().addScaledVector(u, r);
    for (let i = 1; i <= 72; i++) { const t = i / 36 * Math.PI, q = o.clone().addScaledVector(u, r * Math.cos(t)).addScaledVector(w, r * Math.sin(t)); this.line(p, q, c, width); p = q; }
  }
  label(p, text, cls = '') { this.labels.push({ p: p.clone(), text, cls }); }
  /** Số đo góc đặt ngay tại đỉnh o, trong góc giữa hai hướng u, w, sát cung bán kính r. */
  deg(o, u, w, r, text) {
    u = u.clone().normalize(); w = w.clone().normalize();
    const n = w.clone().addScaledVector(u, -u.dot(w)).normalize(), half = u.angleTo(w) / 2;
    const p = o.clone().addScaledVector(u, r * Math.cos(half)).addScaledVector(n, r * Math.sin(half));
    this.labels.push({ p, text, cls: 'ang', corner: { o: o.clone(), a: o.clone().add(u), b: o.clone().add(w) } });
  }
  /** Điểm kéo được. plane: 'floor' hoặc 'wall'. move(x, y) nhận toạ độ phẳng. */
  handle(p, plane, move, hidden) { this.pin(p, hidden); this.handles.push({ p: p.clone(), plane, move }); }
  /** Chấm nắm: luôn vẽ đè lên hình để dễ thấy. Màn hình cảm ứng và trình chiếu (big) thì chấm to hơn. */
  pin(p, hidden) {
    this.grow(p); if (hidden) return;
    this.spots.push(p.clone());
    const r = (this.plane ? 0.15 : 0.18) * (this.big ? (this.w < 600 ? 1.2 : 1.6) : 1), ball = (k, q) => new THREE.Matrix4().makeScale(q, q, q).setPosition(p);
    const red = (key, opacity) => this.mat(key, () => new THREE.MeshBasicMaterial({ color: this.col('red'), transparent: true, opacity, depthTest: false }));
    this.put('halo', this.ball, red('halo', 0.25), 20, ball('halo', r * 1.9));
    this.put('grip', this.ball, red('grip', 1), 21, ball('grip', r));
  }
  /** Mũi tên chỉ hướng kéo, cũng vẽ đè lên hình. */
  over(a, b) { this.put('over', this.cyl, this.mat('over', () => new THREE.MeshBasicMaterial({ color: this.col('red'), transparent: true, depthTest: false })), 19, this.bar(a, b, this.big ? 0.06 : 0.04)); }

  /* ---- Nắm – kéo – thả ----
     start(g) chạy khi bắt đầu nắm, trả về { move(g), drop(g), tap(), refit }.
     g: vị trí con trỏ (x, y), độ dời (dx, dy), và điểm tương ứng trên mặt bàn g.floor(h), trên mặt đứng g.wall(z). */
  /** Vật nắm được: chấm đỏ tại at (có thể bỏ), và/hoặc cả đa giác poly. */
  grab(at, poly, start) {
    if (at) this.pin(at);
    this.grabs.push({ at: at && at.clone(), poly: poly && poly.map(p => p.clone()), start });
  }
  /** Chấm đỏ kéo dọc theo hướng u (đổi một kích thước). start() trả về giá trị ban đầu; set nhận độ dài đã kéo. */
  knob(at, u, set) {
    u = u.clone().normalize();
    const side = Math.abs(u.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
    for (const k of [-1, 1]) {
      const tip = at.clone().addScaledVector(u, (this.big ? 0.9 : 0.66) * k);
      this.over(at, tip);
      for (const s of [-1, 1]) this.over(tip, tip.clone().addScaledVector(u, -0.22 * k).addScaledVector(side, 0.15 * s));
    }
    this.grab(at, null, g => {
      /* Đổi chuyển động trên màn hình thành độ dài dọc trục, tính một lần lúc bắt đầu nắm. */
      const a = this.screen(at), b = this.screen(at.clone().add(u));
      let vx = b.x - a.x, vy = b.y - a.y;
      if (Math.hypot(vx, vy) < 8) { vx = 0; vy = -40; }
      const move = set();
      return { move: g2 => move((g2.dx * vx + g2.dy * vy) / (vx * vx + vy * vy)) };
    });
  }
  /* keep: hình rời kéo tự do thì chỉ đi trong phần khung nhìn thấy (không lọt dưới hàng nút, ghi chú hay ra ngoài), để còn nắm lại được. */
  pointerAt(p, p0, keep) {
    const pad = this.pad || { top: 0, bottom: 0 };
    const x = keep ? Math.max(Math.min((pad.left || 0) + 20, p0.x), Math.min(Math.max(this.w - (pad.right || 0) - 20, p0.x), p.x)) : p.x, y = keep ? Math.max(Math.min(pad.top, p0.y), Math.min(Math.max(this.h - pad.bottom, p0.y), p.y)) : p.y;
    const hit = plane => {
      const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(x / this.w * 2 - 1, 1 - y / this.h * 2), this.cam);
      return ray.ray.intersectPlane(plane, V(0, 0, 0));
    };
    return {
      x: p.x, y: p.y, dx: p.x - p0.x, dy: p.y - p0.y,
      floor: (h = 0) => { const q = hit(new THREE.Plane(V(0, 1, 0), -h)); return q && { x: q.x, y: -q.z }; },
      wall: (z = 0) => { const q = hit(new THREE.Plane(V(0, 0, 1), -z)); return q && { x: q.x, y: q.y }; }
    };
  }
  /** Khoảng cách từ mắt đến mặt phẳng chứa đa giác, theo tia qua điểm p trên khung. */
  depthAt(poly, p) {
    const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(p.x / this.w * 2 - 1, 1 - p.y / this.h * 2), this.cam);
    return ray.ray.distanceToPlane(new THREE.Plane().setFromCoplanarPoints(poly[0], poly[1], poly[2])) ?? Infinity;
  }
  /* Vật nằm dưới con trỏ: ưu tiên chấm gần nhất, sau đó là mảnh nhỏ nhất chứa con trỏ. */
  under(p, reach = 28) {
    const gap = q => { const s = this.screen(q); return Math.hypot(s.x - p.x, s.y - p.y); };
    const dots = [...this.handles.map((h, i) => ({ i, d: gap(h.p) })), ...this.grabs.filter(g => g.at).map(g => ({ g, d: gap(g.at) }))].filter(o => o.d < reach).sort((a, b) => a.d - b.d);
    if (dots.length) return dots[0];
    const hits = [];
    for (const g of this.grabs) {
      if (!g.poly) continue;
      const s = g.poly.map(q => this.screen(q));
      let inside = false, area = 0;
      for (let i = 0, j = s.length - 1; i < s.length; j = i++) {
        if ((s[i].y > p.y) !== (s[j].y > p.y) && p.x < (s[j].x - s[i].x) * (p.y - s[i].y) / (s[j].y - s[i].y) + s[i].x) inside = !inside;
        area += s[j].x * s[i].y - s[i].x * s[j].y;
      }
      if (inside) hits.push({ g, area: Math.abs(area), xa: g.gan ? this.depthAt(g.poly, p) : 0 });
    }
    return hits.sort((a, b) => a.xa - b.xa || a.area - b.area)[0];
  }

  /* ---- Camera ---- */
  turn(deg) { this.goal.az += deg * RAD; this.dirty = true; }
  look(az, el) { const g = this.goal; this.view.az = az + Math.atan2(Math.sin(this.view.az - az), Math.cos(this.view.az - az)); /* quay về theo đường ngắn nhất */ g.az = az; g.el = el; g.zoom = 1; g.manual = false; this.dirty = true; }
  snap() { const { c, ...g } = this.goal; Object.assign(this.view, g); this.view.d = 0; this.dirty = true; }
  /** Đang nhìn thẳng vào hình phẳng (theo đích của camera). */
  /* Nhìn từ trên thì xoay quanh trục đứng chỉ là xoay tờ giấy, hình vẫn phẳng. */
  isFlat() { const g = this.goal; return this.plane && (this.plane === 'top' ? g.el > 1.45 : Math.abs(Math.sin(g.az / 2)) < 0.05 && g.el < 0.12) ? this.plane : null; }
  /* Phần khung bị hàng nút (trên) và ghi chú (dưới) che, để hình nằm trọn ở giữa. */
  measure() {
    const stage = this.canvas.parentElement, views = stage.querySelector('.views'), foot = stage.querySelector('.foot'), gap = document.body.classList.contains('show') ? 24 : 18;
    const top = (views ? views.offsetTop + views.offsetHeight : 0) + gap, bottom = (foot ? this.h - foot.offsetTop : 0) + gap, side = e => e.firstChild ? e.offsetWidth + 14 : 0;
    for (const [side, e] of Object.entries(this.dockEl)) {
      e.style.top = top - gap + 6 + 'px'; e.style.bottom = bottom - gap + 6 + 'px';
      /* Khung thấp mà cột nút dài (lăng trụ có nhiều kích thước): thu cả cột lại cho vừa, không đè lên ô ghi chú. */
      e.style.transform = '';
      const co = e.clientHeight, can = e.scrollHeight;
      if (co > 0 && can > co + 1) { e.style.transformOrigin = `${side} top`; e.style.transform = `scale(${Math.max(0.68, co / can)})`; }
    }
    this.pad = { top, bottom, left: side(this.dockEl.left), right: side(this.dockEl.right) };
  }
  target(flat) {
    const g = this.goal, tan = Math.tan(this.cam.fov * RAD / 2);
    if (flat && this.fit && !this.fit.isEmpty()) {
      const size = this.fit.getSize(V(0, 0, 0)), c = this.fit.getCenter(V(0, 0, 0)), { top, bottom, left, right } = this.pad;
      const a = Math.abs(Math.cos(g.az)), b = Math.abs(Math.sin(g.az)), wide = flat === 'top' ? size.x * a + size.z * b : size.x, tall = flat === 'top' ? size.x * b + size.z * a : size.y;
      const ppu = Math.max(4, Math.min((this.w - Math.max(56, left + right + 24)) / Math.max(2, wide), Math.max(60, this.h - top - bottom) / Math.max(2, tall)));
      const shift = (top - bottom) / 2 / ppu; if (flat === 'top') { c.x -= Math.sin(g.az) * shift; c.z -= Math.cos(g.az) * shift; } else c.y += shift;
      const across = (left - right) / 2 / ppu; if (flat === 'top') { c.x -= Math.cos(g.az) * across; c.z += Math.sin(g.az) * across; } else c.x -= across;
      return { dist: this.h / (2 * tan * ppu) / g.zoom, c };
    }
    const free = this.h - this.pad.top - this.pad.bottom + 36;
    const wide = this.w - this.pad.left - this.pad.right;
    const dist = g.r * 1.18 / (tan * Math.min(0.9, wide / this.h, Math.max(0.5, 1.12 * free / this.h)));
    if (this.net && this.fit && !this.fit.isEmpty()) {
      /* Hình khai triển giữ nguyên cỡ như lúc hộp đóng; chỉ thu lại vừa đủ khi không lọt khung. */
      const size = this.fit.getSize(V(0, 0, 0)), need = Math.max(size.x / Math.max(80, wide - 12), size.y / Math.max(80, free - 20)) * this.h / (2 * tan) + size.z / 2;
      return { dist: Math.max(this.boxDist || 0, need) / g.zoom, c: this.fit.getCenter(V(0, 0, 0)) };
    }
    if (!flat) this.boxDist = dist;
    return { dist: dist / g.zoom, c: g.c };
  }
  resize() {
    const b = this.canvas.parentElement; this.w = b.clientWidth; this.h = b.clientHeight; if (!this.w || !this.h) return;
    b.classList.toggle('tight', this.h < 500 || this.w < 520);
    this.r.setSize(this.w, this.h, false); this.cam.aspect = this.w / this.h; this.cam.updateProjectionMatrix(); this.dirty = true;
  }
  frame() {
    const now = performance.now(), dt = Math.min(0.05, (now - (this.then || now)) / 1000); this.then = now;
    if (this.spin && !this.dragging && this.w) { this.goal.az += dt * 0.5; this.view.az += dt * 0.5; this.dirty = true; }
    if (!this.dirty || !this.w) return;
    const v = this.view, g = this.goal, k = this.calm ? 1 : 0.16; let d = 0;
    for (const key of ['az', 'el']) { const e = g[key] - v[key]; v[key] += e * k; d += Math.abs(e); }
    if (!this.dragging || !this.pad) this.measure();
    const flat = this.isFlat(), t = this.target(flat);
    /* Hình khối: dời tâm chiếu lên giữa phần khung còn trống. */
    const lift = flat ? 0 : this.net ? (this.pad.bottom - this.pad.top) / 2 : Math.max(0, Math.min((this.pad.bottom - this.pad.top) / 2, this.h * (this.big ? 0.18 : 0.1)));
    const aside = flat ? 0 : (this.pad.right - this.pad.left) / 2;
    if (Math.abs(lift) > 0.5 || aside) this.cam.setViewOffset(this.w, this.h, aside, lift, this.w, this.h); else this.cam.clearViewOffset();
    if (!v.d) { v.d = t.dist; v.c.copy(t.c); }
    d += Math.abs(t.dist - v.d) / t.dist + v.c.distanceTo(t.c); v.d += (t.dist - v.d) * k; v.c.lerp(t.c, k);
    const dist = v.d;
    this.sheet.visible = !flat; this.scene.background.set(flat ? this.pal.sheet : this.pal.bg);
    this.cam.position.set(Math.sin(v.az) * Math.cos(v.el), Math.sin(v.el), Math.cos(v.az) * Math.cos(v.el)).multiplyScalar(dist).add(v.c);
    this.cam.up.set(0, 1, 0); this.cam.lookAt(v.c); this.cam.updateMatrixWorld();
    this.r.render(this.scene, this.cam);
    this.layout();
    this.dirty = d > 0.002;
  }
  /* ---- Đặt nhãn: cỡ chữ co theo hình; nhãn né nhau, né nét vẽ và điểm. ---- */
  layout() {
    const box = this.labelBox, ppu = this.h / (2 * Math.tan(this.cam.fov * RAD / 2) * this.view.d);
    const fs = Math.round(Math.max(13, Math.min(document.body.classList.contains('show') ? 26 : 18, ppu * 0.52)));
    if (box.dataset.fs != fs) { box.dataset.fs = fs; box.style.fontSize = fs + 'px'; }
    const segs = this.segs.map(([a, b]) => [this.screen(a), this.screen(b)]), spots = this.spots.map(p => this.screen(p)), placed = [], twins = [];
    const rank = c => c === 'ang' ? 0 : c === 'pt' ? 1 : c === 'dim' ? 3 : 2;
    /* Độ dài phần đoạn thẳng nằm trong khung chữ (Liang–Barsky). */
    const inside = ([p, q], r) => {
      let t0 = 0, t1 = 1; const dx = q.x - p.x, dy = q.y - p.y;
      for (const [m, n] of [[-dx, p.x - r.x0], [dx, r.x1 - p.x], [-dy, p.y - r.y0], [dy, r.y1 - p.y]]) {
        if (!m) { if (n < 0) return 0; } else { const t = n / m; if (m < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); }
      }
      return t1 > t0 ? (t1 - t0) * Math.hypot(dx, dy) : 0;
    };
    const edgeL = this.pad?.left || 0, edgeR = this.w - (this.pad?.right || 0);
    const items = this.labels.map((l, i) => ({ l, i, el: box.children[i] })).sort((a, b) => rank(a.l.cls) - rank(b.l.cls));
    for (const { l, i, el } of items) {
      const key = l.text + '|' + l.cls + '|' + fs, [w, h] = this.sizes[key] || (this.sizes[key] = [el.offsetWidth, el.offsetHeight]);
      const at = this.screen(l.p), hw = w / 2 - 1, hh = h * 0.34;
      const twin = l.corner && twins.some(t => t.text === l.text && Math.hypot(t.x - at.x, t.y - at.y) < 8);
      el.style.visibility = twin ? 'hidden' : '';
      if (twin) continue;
      if (l.corner) twins.push({ text: l.text, x: at.x, y: at.y });
      const cost = (dx, dy) => {
        const x = at.x + dx, y = at.y + dy, r = { x0: x - hw, x1: x + hw, y0: y - hh, y1: y + hh };
        let c = Math.hypot(dx, dy) * 3;
        for (const q of placed) c += 10 * Math.max(0, Math.min(r.x1, q.x1) - Math.max(r.x0, q.x0)) * Math.max(0, Math.min(r.y1, q.y1) - Math.max(r.y0, q.y0));
        if (l.cls !== 'dim') for (const s of segs) c += 7 * inside(s, r);
        for (const p of spots) if (p.x > r.x0 - 3 && p.x < r.x1 + 3 && p.y > r.y0 - 3 && p.y < r.y1 + 3) c += 90;
        if (r.x0 < edgeL || r.x1 > edgeR || r.y0 < 0 || r.y1 > this.h) c += 400;
        return c;
      };
      /* Giữ vị trí cũ nếu vẫn tốt, để nhãn không nhảy khi hình chuyển động. */
      const memo = this.memo[i + '|' + l.cls];
      let best, top;
      if (l.corner) {
        /* Số đo góc: tính từ đỉnh, đi dọc phân giác, vừa qua khỏi cung; chỉ lệch nhẹ khi vướng. */
        const v = this.screen(l.corner.o), dir = q => { const s = this.screen(q), m = Math.hypot(s.x - v.x, s.y - v.y) || 1; return [(s.x - v.x) / m, (s.y - v.y) / m]; };
        const a = dir(l.corner.a), b = dir(l.corner.b), base = Math.atan2(a[1] + b[1], a[0] + b[0]);
        const half = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))) / 2, R = Math.hypot(at.x - v.x, at.y - v.y);
        top = Infinity;
        /* Góc quá hẹp thì được phép ghi số ngay bên ngoài cạnh góc. */
        const turns = [0, -0.3, 0.3, -0.6, 0.6].map(k => k * half);
        if (half < 0.14) turns.push(-0.2, 0.2, -0.36, 0.36);
        for (const extra of [0, 3, 7, 12, 18, 26, 36, 48]) for (const turn of turns) {
          const t = base + turn, cx = Math.cos(t), cy = Math.sin(t), d = R + Math.abs(cx) * hw + Math.abs(cy) * hh + 1 + extra;
          const x = v.x + cx * d, y = v.y + cy * d, rc = { x0: x - hw, x1: x + hw, y0: y - hh, y1: y + hh };
          let c = extra * 9 + Math.abs(turn) / Math.max(half, 0.1) * 40;
          for (const o of placed) c += 10 * Math.max(0, Math.min(rc.x1, o.x1) - Math.max(rc.x0, o.x0)) * Math.max(0, Math.min(rc.y1, o.y1) - Math.max(rc.y0, o.y0));
          for (const s of segs) c += 7 * inside(s, rc);
          if (rc.x0 < edgeL || rc.x1 > edgeR) c += 400;
          if (c < top) { top = c; best = [x - at.x, y - at.y]; }
        }
      } else {
        best = memo || [0, 0]; top = cost(...best) - (memo ? 12 : 0);
        for (const r of [0, 6, 11, 16, 22, 29, 37, 46]) for (let a = 0; a < (r ? 16 : 1); a++) {
          const q = [Math.cos(a * Math.PI / 8) * r, Math.sin(a * Math.PI / 8) * r], c = cost(...q);
          if (c < top) { top = c; best = q; }
        }
      }
      this.memo[i + '|' + l.cls] = best;
      const x = at.x + best[0], y = at.y + best[1];
      placed.push({ x0: x - hw, x1: x + hw, y0: y - hh, y1: y + hh });
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
    }
  }
  screen(p) { const q = p.clone().project(this.cam); return { x: (q.x + 1) / 2 * this.w, y: (1 - q.y) / 2 * this.h }; }

  bindPointer() {
    /* held: các ngón (hay chuột) đang nắm một vật, mỗi ngón một phiên riêng để nhiều em cùng kéo trên tivi.
       free: ngón chạm vào chỗ trống, dùng để xoay (một ngón) hoặc phóng to (hai ngón). */
    const el = this.canvas, free = new Map(), held = new Map(); let pinch = 0;
    const pos = e => { const b = el.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const clampEl = x => Math.max(0.06, Math.min(1.569, x));
    el.addEventListener('contextmenu', e => e.preventDefault()); // giữ tay lâu trên màn hình cảm ứng không bật bảng chọn
    el.addEventListener('pointerdown', e => {
      try { el.setPointerCapture(e.pointerId); } catch { /* con trỏ đã nhả */ }
      const p = pos(e), o = this.under(p, e.pointerType === 'mouse' ? 28 : 44);
      if (!o) { free.set(e.pointerId, p); pinch = 0; this.onfree?.(); return; }
      const grab = { i: o.i, p0: p, moved: false };
      held.set(e.pointerId, grab); this.dragging = true; this.ongrab?.();
      if (o.g) grab.ctl = o.g.start(this.pointerAt(p, p)) || {};
      el.style.cursor = 'grabbing';
    });
    el.addEventListener('pointermove', e => {
      const p = pos(e), grab = held.get(e.pointerId), was = free.get(e.pointerId), g = this.goal;
      if (grab) {
        /* Chạm nhẹ tay không tính là kéo. */
        if (!grab.moved && Math.hypot(p.x - grab.p0.x, p.y - grab.p0.y) < (e.pointerType === 'mouse' ? 5 : 10)) return;
        grab.moved = true;
        if (grab.ctl) grab.ctl.move?.(this.pointerAt(p, grab.p0, grab.ctl.keep));
        else {
          const h = this.handles[grab.i]; if (!h) return;
          const at = this.pointerAt(p, grab.p0), q = h.plane === 'floor' ? at.floor(h.p.y) : at.wall(h.p.z);
          if (q) h.move(q.x, q.y);
        }
      } else if (was) {
        free.set(e.pointerId, p);
        if (free.size === 2) {
          const [a, b] = [...free.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (pinch) this.zoom(d / pinch); pinch = d;
        } else if (free.size === 1) { g.az -= (p.x - was.x) * 0.008; g.el = clampEl(g.el + (p.y - was.y) * 0.008); }
      } else { if (e.pointerType === 'mouse') el.style.cursor = this.under(p) ? 'move' : ''; return; }
      this.dirty = true;
    });
    const up = e => {
      free.delete(e.pointerId); pinch = 0;
      const was = held.get(e.pointerId); if (!was) return;
      held.delete(e.pointerId); this.dragging = held.size > 0; el.style.cursor = '';
      if (was.ctl && e.type === 'pointerup') (was.moved ? was.ctl.drop?.(this.pointerAt(pos(e), was.p0)) : was.ctl.tap?.(this.pointerAt(pos(e), was.p0)));
      /* Còn em khác đang kéo thì chưa chỉnh lại khung nhìn. */
      if (was.moved || was.ctl) this.ondrop?.(!held.size && was.ctl?.refit !== false);
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', e => { e.preventDefault(); this.zoom(Math.exp(-e.deltaY * 0.0012)); }, { passive: false });
    el.addEventListener('keydown', e => {
      const g = this.goal, m = { ArrowLeft: () => g.az -= 0.15, ArrowRight: () => g.az += 0.15, ArrowUp: () => g.el = clampEl(g.el + 0.12), ArrowDown: () => g.el = clampEl(g.el - 0.12), '+': () => this.zoom(1.15), '=': () => this.zoom(1.15), '-': () => this.zoom(1 / 1.15) }[e.key];
      if (m) { e.preventDefault(); m(); this.dirty = true; }
    });
  }
  zoom(k) { this.goal.zoom = Math.max(0.45, Math.min(3.5, this.goal.zoom * k)); this.dirty = true; }
}
