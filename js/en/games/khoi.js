/* Tệp sinh tự động bởi i18n/build.mjs từ js/games/khoi.js – đừng sửa trực tiếp. */
/* Hai trò về hình khối: gấp bìa thành hình lập phương và đóng hộp theo đơn hàng. */
{
  const { rnd, pick, shuffle, xy, line, text, svg, rich } = Games.u;

  /* ================= 9. Gấp bìa thành hộp ================= */
  const plus = (a, b) => a.map((v, i) => v + b[i]), minus = (a, b) => a.map((v, i) => v - b[i]);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const inner = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  /* Quay điểm p quanh trục đi qua o, phương u (đơn vị), góc t. */
  const spin = (p, o, u, t) => {
    const r = minus(p, o), k = cross(u, r), d = inner(u, r), c = Math.cos(t), s = Math.sin(t);
    return o.map((v, i) => v + r[i] * c + k[i] * s + u[i] * d * (1 - c));
  };
  /* Gấp tấm bìa (các ô vuông) một góc t tại mọi nếp; trả về 4 đỉnh của từng mặt. */
  const fold = (cells, t) => {
    const has = new Map(cells.map(([x, y], i) => [`${x},${y}`, i])), faces = [];
    const root = 0, move = { [root]: p => p }, queue = [root];
    while (queue.length) {
      const i = queue.shift(), [x, y] = cells[i];
      faces[i] = [[x, y, 0], [x + 1, y, 0], [x + 1, y + 1, 0], [x, y + 1, 0]].map(move[i]);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const j = has.get(`${x + dx},${y + dy}`);
        if (j === undefined || move[j]) continue;
        const o = [x + (dx === 1 ? 1 : 0), y + (dy === 1 ? 1 : 0), 0];
        let u = dx ? [0, 1, 0] : [1, 0, 0];
        if (cross(u, minus([x + dx + 0.5, y + dy + 0.5, 0], o))[2] < 0) u = u.map(v => -v);
        const parent = move[i];
        move[j] = p => parent(spin(p, o, u, t)); queue.push(j);
      }
    }
    return faces;
  };
  const center = f => [0, 1, 2].map(i => f.reduce((s, p) => s + p[i], 0) / f.length);
  const near = (a, b) => Math.hypot(...minus(a, b)) < 0.1;
  const isCube = cells => {
    const set = new Set(cells.map(String));
    if (cells.some(([x, y]) => set.has(`${x + 1},${y}`) && set.has(`${x},${y + 1}`) && set.has(`${x + 1},${y + 1}`))) return false;
    const c = fold(cells, Math.PI / 2).map(center);
    return c.every((a, i) => c.every((b, j) => i === j || !near(a, b)));
  };
  const net = valid => {
    for (;;) {
      const cells = [[0, 0]];
      while (cells.length < 6) {
        const [x, y] = pick(cells), [dx, dy] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
        if (!cells.some(c => c[0] === x + dx && c[1] === y + dy)) cells.push([x + dx, y + dy]);
      }
      const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]), w = Math.max(...xs) - Math.min(...xs) + 1, h = Math.max(...ys) - Math.min(...ys) + 1;
      if (w > 5 || h > 4) continue;
      const set = new Set(cells.map(String)), blocky = cells.some(([x, y]) => set.has(`${x + 1},${y}`) && set.has(`${x},${y + 1}`) && set.has(`${x + 1},${y + 1}`));
      if (!blocky && isCube(cells) === valid) return cells.map(([x, y]) => [x - Math.min(...xs), y - Math.min(...ys)]);
    }
  };
  /* Vẽ tấm bìa đang gấp: phép chiếu song song, mặt xa vẽ trước. */
  const paint = (el, cells, progress, labels, overlap) => {
    const t = progress * Math.PI / 2, faces = fold(cells, t), mids = faces.map(center);
    const all = faces.flat(), o = [0, 1, 2].map(i => (Math.min(...all.map(p => p[i])) + Math.max(...all.map(p => p[i]))) / 2);
    const yaw = progress * 0.62, el0 = (90 - progress * 55) * Math.PI / 180, zoom = 62 + progress * 60; // gấp xong thì phóng to
    const view = p => {
      const [x, y, z] = minus(p, o), a = x * Math.cos(yaw) - y * Math.sin(yaw), b = x * Math.sin(yaw) + y * Math.cos(yaw);
      return [240 + a * zoom, 165 - (b * Math.sin(el0) + z * Math.cos(el0)) * zoom, z * Math.sin(el0) - b * Math.cos(el0)];
    };
    const order = faces.map((f, i) => ({ i, pts: f.map(view), depth: view(mids[i])[2] })).sort((a, b) => a.depth - b.depth);
    const doubled = mids.map((m, i) => overlap && progress === 1 && mids.some((n, j) => j !== i && near(n, m))), open = doubled.some(Boolean);
    el.innerHTML = order.map(({ i, pts }) => {
      return `<path d="M${pts.map(xy).join('L')}Z" class="gnet n${i}${doubled[i] ? ' twice' : open ? ' see' : ''}" data-f="${i}"/>` + (labels ? text(view(mids[i]), labels[i], 'gbig') : '');
    }).join('');
  };
  Games.add({
    id: 'gap-hop', name: 'Fold the net', topic: 'Lesson 36', lesson: 'c10-b36',
    desc: 'Guess which net folds into a cube and which faces are opposite.',
    how: 'Imagine folding the net along its shared edges, then answer. Then watch the net fold itself to check. 10 questions.',
    icon: '<path d="M50 6h20v20H50zM50 26h20v20H50zM50 46h20v20H50zM30 26h20v20H30zM70 26h20v20H70zM90 26h20v20H90z" class="gface"/>',
    start(c) {
      const rounds = shuffle([true, true, true, false, false, false].map(v => ({ kind: 'yes', valid: v })).concat([0, 1, 2, 3].map(() => ({ kind: 'opp', valid: true }))));
      let i = 0, score = 0;
      const next = () => {
        const r = rounds[i], cells = net(r.valid);
        c.board.innerHTML = svg(480, 330, 'A net of 6 squares'); const el = c.board.firstChild;
        const hud = () => c.hud({ 'Question': `${i + 1}/${rounds.length}`, 'Score': score });
        hud(); c.say('');
        let labels = null, star = 0, answer = 0;
        if (r.kind === 'opp') {
          star = rnd(0, 5); let n = 0;
          labels = cells.map((_, j) => j === star ? '★' : ++n);
          const mids = fold(cells, Math.PI / 2).map(center), mean = center(mids), goal = mids[star].map((v, k) => 2 * mean[k] - v);
          answer = mids.findIndex(m => near(m, goal));
        }
        paint(el, cells, 0, labels, false);
        const reveal = (good, why) => {
          if (good) score += 10; hud(); let p = 0;
          const finish = () => {
            c.say(`${good ? 'Correct.' : 'Not correct.'} ${why}`, good ? 'good' : 'bad');
            const slider = `<label class="g-slide">Drag to fold or unfold <input type="range" min="0" max="100" value="100"></label>`;
            c.board.querySelector('.g-slide') || c.board.insertAdjacentHTML('beforeend', slider);
            c.board.querySelector('input').oninput = e => paint(el, cells, +e.target.value / 100, labels, true);
            c.acts([i < rounds.length - 1 ? 'Next question' : 'See results', () => { i++; if (i < rounds.length) next(); else c.end(score, 'Tip: in a straight strip of squares, two faces one square apart are opposite.'); }, true]);
          };
          c.acts();
          c.frames(dt => { p = Math.min(1, p + dt / (Speed.ms() * 0.4 / 1000)); paint(el, cells, p, labels, true); if (p < 1) return true; finish(); return false; });
        };
        if (r.kind === 'yes') {
          c.task('Can this net be folded into a cube?');
          const say = r.valid ? 'The net folds into a closed cube.' : 'It cannot: two faces overlap (red), leaving the box open.';
          c.acts(['Can fold', () => reveal(r.valid, say)], ['Cannot fold', () => reveal(!r.valid, say)]);
        } else {
          c.task('When folded into a cube, which face is opposite face ★?');
          c.acts(...labels.map((n, j) => [n, j]).filter(([, j]) => j !== star).map(([n, j]) => [`Face ${n}`, () => reveal(j === answer, `The face opposite ★ is face ${labels[answer]}.`)]));
        }
      };
      next();
    }
  });

  /* ================= 10. Xưởng đóng hộp ================= */
  const range = n => Array.from({ length: n }, (_, i) => i + 1);
  /* Giá trị nhỏ nhất của cost trên mọi bộ kích thước nguyên thoả mãn ok. */
  const lowest = (ok, cost) => { let m = Infinity; for (const a of range(12)) for (const b of range(12)) for (const h of range(12)) if (ok(a, b, h)) m = Math.min(m, cost(a, b, h)); return m; };
  const full = (a, b, h) => 2 * (a + b) * h + 2 * a * b, open = (a, b, h) => 2 * (a + b) * h + a * b;
  const iso = (el, a, b, h, tent) => {
    // a: chiều dài, b: chiều rộng, h: chiều cao
    const raw = (x, y, z) => [(x - y) * 0.866, (x + y) * 0.5 - z];
    const pts = [[0, 0, 0], [a, 0, 0], [0, b, 0], [a, b, 0], [0, 0, h], [a, 0, h], [0, b, h], [a, b, h]].map(p => raw(...p));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), s = Math.min(34, 380 / (Math.max(...xs) - Math.min(...xs)), 230 / (Math.max(...ys) - Math.min(...ys)));
    const ox = 240 - (Math.max(...xs) + Math.min(...xs)) / 2 * s, oy = 140 - (Math.max(...ys) + Math.min(...ys)) / 2 * s;
    const p = (x, y, z) => { const q = raw(x, y, z); return [ox + q[0] * s, oy + q[1] * s]; };
    const face = (list, cls) => `<path d="M${list.map(v => xy(p(...v))).join('L')}Z" class="${cls}"/>`;
    let o = '';
    if (tent) { // lăng trụ đứng đáy là tam giác vuông: cạnh góc vuông a (ngang), h (đứng), dài b
      o += face([[0, b, 0], [a, b, 0], [0, b, h]], 'gbx1') + face([[a, 0, 0], [a, b, 0], [0, b, h], [0, 0, h]], 'gbx2');
      o += line(p(0, 0, 0), p(a, 0, 0), 'gtick gdash') + line(p(0, 0, 0), p(0, b, 0), 'gtick gdash') + line(p(0, 0, 0), p(0, 0, h), 'gtick gdash');
    } else {
      o += face([[0, 0, h], [a, 0, h], [a, b, h], [0, b, h]], 'gbx0') + face([[a, 0, 0], [a, b, 0], [a, b, h], [a, 0, h]], 'gbx2') + face([[0, b, 0], [a, b, 0], [a, b, h], [0, b, h]], 'gbx1');
      for (const i of range(a - 1)) o += line(p(i, b, 0), p(i, b, h), 'ggrid') + line(p(i, 0, h), p(i, b, h), 'ggrid');
      for (const j of range(b - 1)) o += line(p(a, j, 0), p(a, j, h), 'ggrid') + line(p(0, j, h), p(a, j, h), 'ggrid');
      for (const k of range(h - 1)) o += line(p(0, b, k), p(a, b, k), 'ggrid') + line(p(a, 0, k), p(a, b, k), 'ggrid');
    }
    const lb = (u, v, dx, dy, s2) => { const m = [(u[0] + v[0]) / 2 + dx, (u[1] + v[1]) / 2 + dy]; return text(m, s2); };
    o += lb(p(0, b, 0), p(a, b, 0), -18, 18, `${a} cm`) + lb(p(a, 0, 0), p(a, b, 0), 24, 14, `${b} cm`);
    o += lb(p(0, b, 0), p(0, b, h), -30, 0, `${h} cm`);
    el.innerHTML = o;
  };
  const orders = () => {
    const v1 = pick([24, 30, 40, 42]), v3 = pick([36, 48, 64, 72]), s = rnd(6, 10), h2 = rnd(3, 5), v4 = pick([24, 30, 36, 48, 60]), v6 = pick([32, 36, 48]);
    const [p, q, r] = [rnd(2, 4), rnd(3, 6), rnd(2, 5)], area = full(p, q, r);
    return shuffle([
      { q: `Make a cuboid box of volume ${v1} cm³.`, ok: (a, b, h) => a * b * h === v1, show: (a, b, h) => `V = ${a} · ${b} · ${h} = ${a * b * h} (cm³)` },
      { q: `Make a box of height ${h2} cm with lateral area ${2 * s * h2} cm².`, fix: { h: h2 }, ok: (a, b, h) => 2 * (a + b) * h === 2 * s * h2, show: (a, b, h) => `lateral area = 2 · (${a} + ${b}) · ${h} = ${2 * (a + b) * h} (cm²)` },
      { q: `Make a closed box of volume ${v3} cm³ using as little card as possible.`, ok: (a, b, h) => a * b * h === v3, cost: full, show: (a, b, h) => `V = ${a * b * h} cm³, total area = ${full(a, b, h)} cm²` },
      { q: `Build a right-prism tent with a right-triangle base and volume ${v4} m³ (1 cm on the model is 1 m).`, tent: true, ok: (a, b, h) => a * h * b === 2 * v4, show: (a, b, h) => `V = (${a} · ${h} : 2) · ${b} = ${a * h * b / 2} (m³)` },
      { q: `Make a cuboid box with total area ${area} cm².`, ok: (a, b, h) => full(a, b, h) === area, show: (a, b, h) => `total area = 2 · (${a} + ${b}) · ${h} + 2 · ${a} · ${b} = ${full(a, b, h)} (cm²)` },
      { q: `Make an OPEN box of volume ${v6} cm³ using as little card as possible.`, ok: (a, b, h) => a * b * h === v6, cost: open, show: (a, b, h) => `V = ${a * b * h} cm³, card area = ${open(a, b, h)} cm²` }
    ]);
  };
  Games.add({
    id: 'xuong-hop', name: 'Box workshop', topic: 'Lessons 36 · 37', lesson: 'c10-b37',
    desc: 'Adjust dimensions to meet the order: volume, area, least card.',
    how: 'Press + and − to choose dimensions, work it out, then press “Deliver”. Each order allows 2 deliveries; first-try success scores most. 6 orders.',
    icon: '<path d="M40 24L80 6L120 24L80 42Z" class="gbx0"/><path d="M40 24V48L80 66V42Z" class="gbx1"/><path d="M120 24V48L80 66V42Z" class="gbx2"/>',
    start(c) {
      const rounds = orders(), each = 100 / rounds.length;
      let i = 0, score = 0;
      const next = () => {
        const r = rounds[i], size = { a: 3, b: 3, h: 3, ...r.fix }; let tries = 0, got = 0, done = false;
        const goal = r.cost ? lowest(r.ok, r.cost) : 0;
        const names = r.tent ? { a: 'Horizontal leg', b: 'Tent length', h: 'Vertical leg' } : { a: 'Length', b: 'Width', h: 'Height' };
        const hud = () => c.hud({ 'Order': `${i + 1}/${rounds.length}`, 'Score': Math.round(score) });
        hud(); c.task(r.q); c.say('');
        c.board.innerHTML = `${svg(480, 290, 'A box with the chosen dimensions')}<div class="g-steps"></div>`;
        const el = c.board.firstChild, box = c.board.lastChild;
        const draw = () => {
          iso(el, size.a, size.b, size.h, r.tent);
          box.replaceChildren(...['a', 'b', 'h'].map(k => {
            const d = document.createElement('div'), locked = done || r.fix?.[k] !== undefined;
            d.innerHTML = `<span>${names[k]}</span><button type="button" aria-label="Decrease ${names[k]}">−</button><b>${size[k]}</b><button type="button" aria-label="Increase ${names[k]}">+</button>`;
            const [less, more] = d.querySelectorAll('button');
            less.disabled = locked || size[k] <= 1; more.disabled = locked || size[k] >= 12;
            less.onclick = () => { size[k]--; draw(); box.querySelectorAll('div')[['a', 'b', 'h'].indexOf(k)].querySelector('button').focus(); };
            more.onclick = () => { size[k]++; draw(); box.querySelectorAll('div')[['a', 'b', 'h'].indexOf(k)].querySelectorAll('button')[1].focus(); };
            return d;
          }));
        };
        const onward = () => [i < rounds.length - 1 ? 'Next order' : 'See results', () => { score += got; i++; if (i < rounds.length) next(); else c.end(score, 'For the same volume, a box closer to a cube uses less card (closed box).'); }, true];
        const send = () => {
          const { a, b, h } = size, right = r.ok(a, b, h), top = right && (!r.cost || r.cost(a, b, h) === goal), second = tries > 0;
          tries++;
          got = Math.max(got, top ? each * (second ? (r.cost ? 0.75 : 0.5) : 1) : right ? each / 2 : 0);
          done = top || tries === 2;
          const work = r.show(a, b, h) + '.';
          if (top) c.say(`Delivered successfully! ${work}`, 'good');
          else if (right) c.say(`Requirement met: ${work} But there is a way using less card${done ? ` (at least ${goal} cm²)` : ''}.`, 'bad');
          else c.say(`Not right: ${work}`, 'bad');
          c.hud({ 'Order': `${i + 1}/${rounds.length}`, 'Score': Math.round(score + got) });
          draw();
          if (done) c.acts(onward()); else c.acts(['Deliver', send, true], ['Skip', () => onward()[1]()]);
        };
        draw(); c.acts(['Deliver', send, true]);
      };
      next();
    }
  });
}
