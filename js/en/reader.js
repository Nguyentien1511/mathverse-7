/* Tệp sinh tự động bởi i18n/build.mjs từ js/reader.js – đừng sửa trực tiếp. */
/* Sách bài học và bài tập (Toán 7, Kết nối tri thức). Dữ liệu nằm trong js/sgk/*.js. */
const BOOK = [];
/** Một bài tập: số bài, trang SGK, đề tóm tắt, lời giải (từng ý), hình, gợi ý. */
const E = (n, p, q, a, f, h) => ({ n, p, q, a: [].concat(a), f, h });

/* Trục số, bảng số liệu và biểu đồ của các chương Đại số, Thống kê, Xác suất: khai báo bằng đối tượng. */
const PALETTE = ['#4c8dff', '#ff8a5b', '#2fbf8f', '#ffc12e', '#a98bff', '#ff7aa5', '#3fc4e0', '#a4cf4a'];
function chart(c) {
  const h = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const so = v => String(v).replace('-', '−');
  const svg = (w, ht, body, label, cls = '') => `<svg class="fig chart ${cls}" viewBox="0 0 ${w} ${ht}" width="${w}" role="img" aria-label="${h(label)}">${body}</svg>`;
  const txt = (x, y, s, cls = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="${cls}">${h(s)}</text>`;
  const table = rows => `<div class="ftab"><table>${rows.map(r => `<tr>${r.map((v, j) => `<${j === 0 ? 'th' : 'td'}>${M.html(v)}</${j === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</table></div>`;
  const card = (title, body) => `<figure class="fchart"><figcaption>${h(title)}</figcaption>${body}</figure>`;
  if (c.tab) return table(c.tab);
  if (c.num) {
    const { lo, hi, parts, pts, marks } = c.num, W = 460, at = v => 22 + (v - lo) / (hi - lo) * (W - 52), n = Math.round((hi - lo) * parts);
    let b = `<path d="M8 40H${W - 8}M${W - 16} 35L${W - 8} 40L${W - 16} 45" class="s"/>`;
    for (let i = 0; i <= n; i++) b += `<path d="M${at(lo + i / parts).toFixed(1)} 36v8" class="s"/>`;
    for (const [v, s] of marks) b += `<path d="M${at(v).toFixed(1)} 33v14" class="s"/>` + txt(at(v), 60, String(s).replace('-', '−'));
    for (const [s, v] of pts) b += `<circle cx="${at(v).toFixed(1)}" cy="40" r="4" class="mk"/>` + txt(at(v), 20, s, 'pt');
    return svg(W, 72, b, 'Number line');
  }
  const legend = items => `<ul class="legend">${items.map(([s, i]) => `<li><i style="background:${PALETTE[i % PALETTE.length]}"></i>${h(s)}</li>`).join('')}</ul>`;
  const xy = (r, a, o = 100) => [o + r * Math.sin(a), o - r * Math.cos(a)];
  const sector = (a, b, fill) => { const [x1, y1] = xy(92, a), [x2, y2] = xy(92, b); return `<path d="M100 100L${x1.toFixed(2)} ${y1.toFixed(2)}A92 92 0 ${b - a > Math.PI ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}Z" class="slice" style="fill:${fill}"/>`; };
  if (c.pie) {
    let a = 0, b = '', lab = '';
    c.pie.d.forEach(([, v], i) => { const e = a + v / 100 * 2 * Math.PI; b += sector(a, e, PALETTE[i % PALETTE.length]); if (v >= 7) { const [x, y] = xy(62, (a + e) / 2); lab += txt(x, y, so(v) + '%', 'on'); } a = e; });
    return card(c.pie.t, svg(200, 200, b + lab, c.pie.t) + legend(c.pie.d.map(([s, v], i) => [`${s}: ${so(v)}%`, i])));
  }
  if (c.spin) {
    const n = c.spin.l.length, step = 2 * Math.PI / n;
    let b = c.spin.l.map((s, i) => sector(i * step, (i + 1) * step, PALETTE[i % PALETTE.length])).join('');
    b += c.spin.l.map((s, i) => { const [x, y] = xy(68, (i + .5) * step); return txt(x, y, s, 'on'); }).join('');
    return card(c.spin.t, svg(200, 200, b + '<circle cx="100" cy="100" r="9" class="hub"/><path d="M93 3h14l-7 17z" class="pin"/>', c.spin.t));
  }
  const { t: title, x, s, u } = c.line, all = s.flatMap(q => q[1]);
  const lo = c.line.lo ?? 0, hi = c.line.hi ?? Math.max(...all) * 1.15, W = 440, H = 232, L = 46, R = 16, T = 24, B = 28;
  const px = i => L + 14 + i * (W - L - R - 28) / Math.max(1, x.length - 1), py = v => H - B - (v - lo) / (hi - lo) * (H - T - B);
  let b = txt(L, 10, u, 'unit');
  for (let k = 0; k <= 4; k++) { const v = lo + (hi - lo) * k / 4; b += `<path d="M${L} ${py(v).toFixed(1)}H${W - R}" class="rule"/>` + txt(L - 6, py(v), so(+v.toFixed(2)), 'ax'); }
  b += `<path d="M${L} ${T - 8}V${H - B}H${W - R}" class="s"/>`;
  x.forEach((v, i) => { b += txt(px(i), H - 12, v); });
  s.forEach(([, vals], j) => {
    const col = PALETTE[j % PALETTE.length];
    b += `<polyline points="${vals.map((v, i) => px(i).toFixed(1) + ',' + py(v).toFixed(1)).join(' ')}" class="trend" style="stroke:${col}"/>`;
    vals.forEach((v, i) => { b += `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="3.6" style="fill:${col}"/>`; if (s.length === 1) b += txt(px(i), py(v) + (x.length > 8 && i % 2 ? 14 : -11), so(v), 'val'); });
  });
  const extra = s.length > 1 ? legend(s.map(([n], j) => [n, j])) + table([['', ...x], ...s.map(([n, vals]) => [n, ...vals.map(so)])]) : '';
  return card(title, svg(W, H, b, title, 'wide') + extra);
}

/* Hình vẽ: mỗi lệnh cách nhau bằng ";".
   A 10,20 [hướng nhãn]  điểm (tên bắt đầu bằng _ thì ẩn)     s A B C  nét liền     d A B  nét đứt
   a A O B 60°  cung góc (aa: cung kép)    r A O B  góc vuông    t A B n  vạch đánh dấu n
   p A  chấm    txt 10,20 chữ    grid x,y cột hàng ô  lưới ô vuông
   circ x,y r  đường tròn    cube i,j,k ...  chồng khối lập phương vẽ phối cảnh */
function figure(src) {
  if (typeof src === 'object') return chart(src);
  const P = {}, names = [], cmds = [];
  for (const c of src.split(';').map(s => s.trim()).filter(Boolean)) {
    const m = c.match(/^(\S+) (-?[\d.]+),(-?[\d.]+)(?: ([nsew]{1,2}))?$/);
    if (m && !['txt', 'grid', 'circ', 'cube'].includes(m[1])) { P[m[1]] = [+m[2], +m[3], m[4]]; names.push(m[1]); }
    else cmds.push(c.split(/\s+/));
  }
  const xs = [], ys = [], out = [], taken = [], see = (x, y) => { xs.push(x); ys.push(y); };
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const text = (x, y, s, cls) => { taken.push([x, y]); see(x - s.length * 3, y - 7); see(x + s.length * 3, y + 7); out.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="${cls}">${typeset(s, cls)}</text>`); };
  /* Chữ trên hình: biến (chữ cái đứng riêng) in nghiêng; từ, số, đơn vị và nhãn a), b) in đứng.
     Dấu phẩy trên và dấu độ đặt cao như trong công thức. */
  const raised = (ch, cls) => `<tspan class="${cls}" dy="-4.2" font-size="9">${ch}</tspan><tspan dy="4.2">\u200b</tspan>`;
  const typeset = (s, cls) => {
    let h = esc(s);
    if (cls === 'm' && !/^[a-d]\)$/.test(s)) h = h.replace(/(?<![\p{L}&])[A-Za-z](?![\p{L};])/gu, (c, i, all) => 'mgl'.includes(c) && /\d ?$/.test(all.slice(0, i)) ? c : `<tspan class="v">${c}</tspan>`).replace(/\+/g, '\u2009+\u2009');
    return h.replace(/['′’]/g, () => raised('′', 'pr')).replace(/°/g, () => raised('∘', 'pr'));
  };
  const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l, l]; };
  names.forEach(n => see(P[n][0], P[n][1]));
  /* Kí hiệu góc: góc bằng nhau chung một kí hiệu, khác nhau thì khác kí hiệu: một, hai, ba, bốn cung,
     rồi cung có một gạch. Góc cần tìm (?, x, y…) vẽ cung nét đứt, không gợi ý nó bằng góc nào.
     Bằng nhau: cùng số đo ghi trên hình, cùng dấu • ×, hoặc hình đo được lệch không quá 1,2 độ. */
  const KIEU = [[1, 0], [2, 0], [3, 0], [4, 0], [1, 1], [2, 1]]; // [số cung, số gạch]
  const BAN_KINH = { 1: [13], 2: [12.5, 16], 3: [11, 14.5, 18], 4: [10, 13, 16, 19] };
  const mauGoc = new Map(), daBiet = [], canTim = [];
  for (const c of cmds) {
    if (c[0] !== 'a' && c[0] !== 'aa') continue;
    const [A, O, B] = c.slice(1, 4).map(n => P[n]), u = unit(O, A), v = unit(O, B), nhan = c.slice(4).join(' ');
    const do_ = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) * 180 / Math.PI;
    const so = nhan.replace(',', '.').match(/^(\d+(?:\.\d+)?)\s*°$/), an = /^(\?|\d?[a-z]|>.*)$/.test(nhan), dau = /^[•×]$/.test(nhan);
    const moi = { nhan, so: so ? +so[1] : null, do_, dau }, ds = an ? canTim : daBiet;
    let i = ds.findIndex(k => an ? k.nhan === nhan && (nhan !== '?' || Math.abs(k.do_ - do_) <= 1.2)
      : dau || k.dau ? k.nhan === nhan : so && k.so !== null ? k.so === +so[1] : Math.abs(k.do_ - do_) <= 1.2);
    if (i < 0) i = ds.push(moi) - 1;
    mauGoc.set(c, { kieu: KIEU[i % KIEU.length], an });
  }
  for (const lenh of cmds) {
    const [k, ...a] = lenh;
    if (k === 's' || k === 'd') out.push(`<polyline points="${a.map(n => P[n][0] + ',' + P[n][1]).join(' ')}" class="${k}"/>`);
    else if (k === 'a' || k === 'aa') {
      const [A, O, B] = a.slice(0, 3).map(n => P[n]), u = unit(O, A), v = unit(O, B), label = a.slice(3).join(' ');
      const { kieu: [soCung, soGach], an } = mauGoc.get(lenh), lop = an ? 'arc an' : 'arc', bk = BAN_KINH[soCung];
      const arc = r => `<path d="M${O[0] + u[0] * r} ${O[1] + u[1] * r}A${r} ${r} 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${O[0] + v[0] * r} ${O[1] + v[1] * r}" class="${lop}"/>`;
      bk.forEach(r => out.push(arc(r)));
      if (soGach) { // gạch ngắn cắt ngang cung, đặt giữa góc
        let gx = u[0] + v[0], gy = u[1] + v[1]; if (Math.hypot(gx, gy) < 1e-6) { gx = -u[1]; gy = u[0]; }
        const giua = Math.atan2(gy, gx);
        for (let j = 0; j < soGach; j++) { const t = giua + (j - (soGach - 1) / 2) * 0.24, x = Math.cos(t), y = Math.sin(t), r0 = bk[0] - 3.5, r1 = bk.at(-1) + 3.5; out.push(`<path d="M${O[0] + x * r0} ${O[1] + y * r0}L${O[0] + x * r1} ${O[1] + y * r1}" class="arc"/>`); }
      }
      if (label) { let bx = u[0] + v[0], by = u[1] + v[1]; const l = Math.hypot(bx, by) || 1; const ang = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))); const r = Math.max(bk.at(-1) > 17 ? 28 : 24, Math.min(40, 11 / Math.sin(ang / 2 || 1))); text(O[0] + bx / l * r, O[1] + by / l * r, label, 'm'); }
    } else if (k === 'r') {
      const [A, O, B] = a.map(n => P[n]), u = unit(O, A), v = unit(O, B), s = 8;
      out.push(`<polyline points="${O[0] + u[0] * s},${O[1] + u[1] * s} ${O[0] + (u[0] + v[0]) * s},${O[1] + (u[1] + v[1]) * s} ${O[0] + v[0] * s},${O[1] + v[1] * s}" class="arc"/>`);
    } else if (k === 't') {
      const A = P[a[0]], B = P[a[1]], n = +a[2], u = unit(A, B);
      for (let i = 0; i < n; i++) { const d = u[2] / 2 + (i - (n - 1) / 2) * 3.5, x = A[0] + u[0] * d, y = A[1] + u[1] * d; out.push(`<path d="M${x - u[1] * 4.5 - u[0] * 1.2} ${y + u[0] * 4.5 - u[1] * 1.2}L${x + u[1] * 4.5 + u[0] * 1.2} ${y - u[0] * 4.5 + u[1] * 1.2}" class="arc"/>`); }
    } else if (k === 'p') a.forEach(n => out.push(`<circle cx="${P[n][0]}" cy="${P[n][1]}" r="2.6"/>`));
    else if (k === 'txt') { const [x, y] = a[0].split(',').map(Number); const s = a.slice(1).join(' '); text(x, y, s, /^[A-Z][′']?$/.test(s) ? 'pt' : 'm'); } // một chữ in hoa là tên điểm
    else if (k === 'circ') { const [x, y] = a[0].split(',').map(Number), r = +a[1]; see(x - r, y - r); see(x + r, y + r); out.push(`<circle cx="${x}" cy="${y}" r="${r}" class="arc"/>`); }
    else if (k === 'cube') { const z = 30, iso = (x, y, h) => { const q = [(x - y) * .866 * z, (x + y) * .5 * z - h * z]; see(...q); return q.map(v => v.toFixed(1)).join(','); };
      for (const [x, y, h] of a.map(t => t.split(',').map(Number)).sort((u, v) => u[0] + u[1] + u[2] - v[0] - v[1] - v[2])) for (const [cls, pts] of [['top', [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], ['left', [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]]], ['right', [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]]]) out.push(`<polygon points="${pts.map(([i, j, l]) => iso(x + i, y + j, h + l)).join(' ')}" class="${cls}"/>`); }
    else if (k === 'grid') { const [x, y] = a[0].split(',').map(Number), [c, r, z] = a.slice(1).map(Number); see(x, y); see(x + c * z, y + r * z); let d = ''; for (let i = 0; i <= c; i++) d += `M${x + i * z} ${y}v${r * z}`; for (let j = 0; j <= r; j++) d += `M${x} ${y + j * z}h${c * z}`; out.unshift(`<path d="${d}" class="grid"/>`); }
  }
  const real = names.filter(n => n[0] !== '_'), cx = names.reduce((s, n) => s + P[n][0], 0) / (names.length || 1), cy = names.reduce((s, n) => s + P[n][1], 0) / (names.length || 1);
  const dirs = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [.7, -.7], nw: [-.7, -.7], se: [.7, .7], sw: [-.7, .7] };
  /* Đặt tên điểm: giữ hướng đã chọn, chỉ xoay sang chỗ thoáng khi nhãn đè lên nét hoặc nhãn khác. */
  const segs = cmds.filter(c => c[0] === 's' || c[0] === 'd').flatMap(([, ...a]) => a.slice(1).map((n, i) => [P[a[i]], P[n]]));
  const gap = (x, y, [a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
  const clear = (x, y) => Math.min(99, ...segs.map(s => gap(x, y, s)), ...taken.map(q => Math.hypot(x - q[0], y - q[1]) - 4));
  for (const n of real) {
    const [x, y, d] = P[n], v = d ? dirs[d] : unit([cx, cy], [x, y]), base = Math.atan2(v[1], v[0]);
    let best = [x + v[0] * 10, y + v[1] * 10];
    if (clear(...best) < 6.5) {
      let top = -99;
      for (const r of [10, 11.5, 13]) for (let k = -7; k <= 8; k++) {
        const a = base + k * Math.PI / 8, q = [x + Math.cos(a) * r, y + Math.sin(a) * r], score = Math.min(clear(...q), 8) - Math.abs(k) * 0.25 - (r - 10) * 0.3;
        if (score > top) { top = score; best = q; }
      }
    }
    text(...best, n, 'pt');
  }
  const x0 = Math.min(...xs) - 6, y0 = Math.min(...ys) - 6, w = Math.max(...xs) + 6 - x0, h = Math.max(...ys) + 6 - y0;
  return `<svg class="fig" viewBox="${x0} ${y0} ${w} ${h}" width="${Math.round(w * 1.55)}" role="img" aria-label="Figure">${out.join('')}</svg>`;
}

{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  /* Kí hiệu toán dựng bằng KaTeX (js/math.js). */
  const rich = s => M.html(s);
  const load = k => { try { return JSON.parse(localStorage.getItem('hh7.' + k)) || {}; } catch { return {}; } };
  let done = load(Auth.key('done')), view = 'sim', cur = null, openAll = false;
  const all = () => BOOK.flatMap(c => c.sections.map(s => ({ ...s, ch: c })));
  const find = id => all().find(s => s.id === id);
  const nums = s => s.ex.map(e => e.n);
  const range = s => s.ex.length > 1 ? `exercises ${s.ex[0].n} to ${s.ex.at(-1).n}` : `exercises ${s.ex[0].n}`;
  const list = (items, tag = 'ul') => `<${tag}>${items.map(i => `<li>${rich(i)}</li>`).join('')}</${tag}>`;
  const reveal = (sum, body, cls = '') => `<details class="${cls}"><summary>${sum}</summary>${body}</details>`;
  /* Bài có nhiều ý a), b), c): mỗi ý một dòng cho dễ nhìn. Chỗ chỉ nhắc lại (“từ a)”, “Hình b)”, “a), c)”) để nguyên. */
  const tachY = s => {
    const t = String(s ?? ''), an = t.replace(/\$\$[^$]+\$\$|\$[^$\n]+\$/g, m => '§'.repeat(m.length)); // không tách trong công thức
    const cho = [...an.matchAll(/([.;:?!]|Chứng minh|vì sao|Prove|why)(\s*)[a-h]\)(?!\s*(?:[,.;]|$|và |and ))/g)].map(m => m.index + m[1].length + m[2].length);
    if (!cho.length) return rich(t);
    const doan = [t.slice(0, cho[0]), ...cho.map((i, k) => t.slice(i, cho[k + 1]))];
    const coDe = !/^\s*[a-h]\)/.test(doan[0]); // các ý đứng sau phần đề: cách xa đề, thụt vào một chút
    return doan.map((d, k) => k ? `<span class="ytach${coDe ? (k === 1 ? ' co-de sau-de' : ' co-de') : ''}">${rich(d.trim())}</span>` : rich(d.trim())).join('');
  };
  window.HH7_TACHY = tachY; // trang Kiểm tra thường xuyên dùng lại

  /* Một bài tập hoặc một mục trong bài. key dùng để lưu trạng thái đã làm. */
  const item = (e, title, tag, key, bl) => `<article class="ex"><header><${tag}>${esc(title)}</${tag}><span>${e.p ? `SGK trang ${e.p}` : 'Written for this site'}</span><label><input type="checkbox" data-done="${esc(key)}" ${tag === 'h2' ? `id="done-${key}"` : ''} ${done[key] ? 'checked' : ''}> I can do it</label></header>
    <p class="q">${tachY(e.q)}</p>${e.f ? [].concat(e.f).map(figure).join('') : ''}
    ${e.h ? reveal('Hint', `<p>${tachY(e.h)}</p>`) : ''}
    ${typeof BaiLam === 'undefined' ? '' : BaiLam.khung(bl, tag === 'h2', title)}
    ${reveal('Solution', `<ul>${e.a.map(i => `<li>${tachY(i)}</li>`).join('')}</ul>`, 'sol')}
    <button type="button" class="ask" data-ask="${esc(e.n)}" data-p="${e.p}">Ask AI about this ${/^\d/.test(e.n) ? 'exercise' : 'item'}</button> <button type="button" class="copy">Copy $ $ code</button></article>`;
  const allsol = () => `<button type="button" id="allsol" aria-pressed="${openAll}">${openAll ? 'Close all solutions' : 'Open all solutions'}</button>`;
  const copyall = '<button type="button" class="copy" data-all>Copy whole lesson ($ $ code)</button>';
  /* Chép nội dung với công thức ở dạng $…$ để dán vào Word rồi chuyển bằng MathType. */
  async function copy(btn) {
    const text = M.copyText(btn.dataset.all === undefined ? btn.closest('.ex') : $('page'));
    btn.parentElement.querySelector('.copybox')?.remove();
    try { await navigator.clipboard.writeText(text); const was = btn.textContent; btn.textContent = 'Copied'; setTimeout(() => btn.textContent = was, 1800); }
    catch { const box = Object.assign(document.createElement('textarea'), { className: 'copybox', rows: 8, value: text, readOnly: true, ariaLabel: 'Code to copy' }); btn.after(box); box.select(); }
  }

  const twice = (s, e) => s.inner.filter(x => x.n === e.n).length > 1;
  const inner = s => `<section id="inner"><h2>Solutions to in-lesson items</h2><p>Activities, Questions, Practice, Application, Tasks and puzzles, in lesson order. Prompts are summarised and figures redrawn; read the full prompt in the textbook, volume ${s.ch.tap}.</p>
    <nav class="jumps" aria-label="Items in this lesson">${s.inner.map((e, i) => `<button type="button" data-go="${i}">${esc(HH7_NAME(e.n))}${twice(s, e) ? ` (tr. ${e.p})` : ''}</button>`).join('')}</nav>
    <div class="btns">${allsol()}${copyall}</div>${s.inner.map(e => item(e, HH7_NAME(e.n), 'h3', `${s.id}:${e.n}${twice(s, e) ? ':' + e.p : ''}`, `m:${s.id}:${e.n}${twice(s, e) ? ':' + e.p : ''}`)).join('')}</section>`;

  function lesson(s) {
    return `<div class="banner"><img src="${Art.cover(Art.lessonNo(s.id))}" alt=""></div><p class="where">${esc(s.ch.name)}</p><h1>${esc(s.title)}</h1>
    <section><h2>After this lesson you can</h2>${list(s.goals)}${s.inner ? `<div class="btns"><button type="button" id="jump">Go to in-lesson solutions (${s.inner.length} items)</button></div>` : ''}</section>
    <section class="keep"><h2>Key knowledge</h2>${list(s.know)}${s.fig ? figure(s.fig) : ''}</section>
    <section><h2>Learn step by step</h2><ol class="steps">${s.steps.map(([q, a]) => `<li><p>${rich(q)}</p>${reveal('Check your answer', `<p>${rich(a)}</p>`)}</li>`).join('')}</ol></section>
    <section><h2>Worked example</h2><p><strong>${rich(s.example[0])}</strong></p>${list(s.example.slice(1), 'ol')}</section>
    ${s.inner ? inner(s) : ''}
    <section><h2>Common mistakes</h2>${list(s.mistakes)}</section>
    <section><h2>Self-check</h2>${s.check.map(([q, a]) => reveal(rich(q), `<p>${rich(a)}</p>`)).join('')}</section>
    <div class="btns">${(s.sims || []).map((m, i) => `<button type="button" data-sim="${s.id}:${i}">Open simulation: ${esc(m[2])}</button>`).join('')}${VeHinh.links(s.id)}${Ggb.links(s.id)}<a class="go" href="#bt-${s.id}">Do ${range(s)}</a><button type="button" data-kt="${Art.lessonNo(s.id)}">20-question quiz</button></div>`;
  }

  /* Sách đặt tên giống nhau cho các tiết luyện tập nên ghi thêm tiết đó đứng sau bài nào. */
  const sau = s => { if (!/-lt\d$/.test(s.id)) return ''; const l = all(), truoc = l.slice(0, l.findIndex(x => x.id === s.id)).reverse().find(x => x.goals); return truoc ? ` · after Lesson ${Art.lessonNo(truoc.id)}` : ''; };
  /* Hai bảng thuật ngữ cuối tập 1, lập từ thuật ngữ của các chương. */
  function thuatNgu(s) {
    const rows = NOIDUNG.chapters.flatMap(c => c.terms.map(t => ({ ...t, c }))).sort((a, b) => a.en.localeCompare(b.en));
    const bang = s.gloss === 'abc'
      ? `<div class="ftab"><table><tr><th>Term</th><th>Chapter</th></tr>${rows.map(t => `<tr><th>${esc(t.en)}</th><td>${t.c.roman}</td></tr>`).join('')}</table></div>`
      : NOIDUNG.chapters.map(c => `<h2>${esc(c.title)}</h2><dl class="tn">${c.terms.map(t => `<dt>${esc(t.en)}</dt><dd>${rich(t.defVi)}</dd>`).join('')}</dl>`).join('');
    return `<p class="where">${esc(s.ch.name)}</p><h1>${esc(s.title)}</h1><p>Compiled for this site from the chapter glossaries; see the textbook for page numbers.</p>${bang}${next(s)}`;
  }

  function exercises(s) {
    if (s.gloss) return thuatNgu(s);
    return `<p class="where">${esc(s.ch.name)}${sau(s)}</p><h1>${esc(s.title)}</h1>
    <p>Try it yourself first, then open the solution. Prompts are summarised; read the full prompt in the textbook, volume ${s.ch.tap}.</p>
    <div class="btns">${s.goals ? `<a class="go" href="#hoc-${s.id}">Back to the lesson</a>` : ''}${s.id === 'tn1-geogebra' ? '<a class="go" href="#geogebra">Open GeoGebra to practise</a>' : ''}${allsol()}${copyall}</div>
    ${s.sims && !s.goals ? `<div class="btns">${s.sims.map((m, i) => `<button type="button" data-sim="${s.id}:${i}">Open simulation: ${esc(m[2])}</button>`).join('')}</div>` : ''}
    ${s.ex.map(e => item(e, /^\d/.test(e.n) ? `Exercise ${e.n}` : HH7_NAME(e.n), 'h2', e.n, `${s.id}:${e.n}`)).join('')}
    ${next(s)}`;
  }
  const next = s => { const l = all(), n = l[l.findIndex(x => x.id === s.id) + 1]; return n ? `<div class="btns"><a class="go" href="#${n.goals ? 'hoc' : 'bt'}-${n.id}">Next: ${esc(n.title)}</a></div>` : ''; };

  function toc() {
    const mode = view === 'hoc' ? 'hoc' : 'bt';
    /* Mục lục đủ như trong sách: tiết luyện tập, hoạt động trải nghiệm, ôn tập đều có; những mục này mở trang bài tập. */
    const kieu = s => mode === 'hoc' && s.goals ? 'hoc' : 'bt';
    $('toc').innerHTML = BOOK.map((c, i) => (c.tap !== BOOK[i - 1]?.tap ? `<p class="tap">Grade 7 Maths – Volume ${c.tap}</p>` : '') + `<h2>${esc(c.name)}</h2>` + c.sections.map(s => {
      const k = nums(s).filter(n => done[n]).length;
      return `<a href="#${kieu(s)}-${s.id}" ${s.id === cur ? 'aria-current="page"' : ''}>${esc(s.title)}${mode === 'bt' && s.ex.length ? `<small>${k}/${s.ex.length} exercises done</small>` : ''}</a>`;
    }).join('')).join('');
    $('pickpage').innerHTML = BOOK.map(c => `<optgroup label="${esc(c.name)}">${c.sections.map(s => `<option value="${kieu(s)}-${s.id}" ${s.id === cur ? 'selected' : ''}>${esc(s.title)}</option>`).join('')}</optgroup>`).join('');
  }

  function show(v, id) {
    if (typeof BaiLam !== 'undefined') BaiLam.dong(); // lưu bài đang gõ, cất bàn phím toán
    if (v !== view) scrollTo(0, 0); // đổi khu thì bắt đầu từ đầu trang
    view = v; MayTinh.trang(v); document.querySelectorAll('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === (v === 'hoc' ? 'lib' : v)));
    const nav = $('modes'), on = nav.querySelector('[aria-pressed=true]'); if (on) nav.scrollLeft = on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2;
    const reading = v === 'hoc' || v === 'bt', extra = ['lib', 'stem', 'docs', 'exam', 've', 'kttx'].includes(v), plain = reading || extra || v === 'tk' || v === 'home' || v === 'ai';
    $('extra').hidden = !extra; $('fab').hidden = !(extra || v === 'home'); // trang đọc bài đã có mục lục ở góc trái
    if (plain && document.body.classList.contains('show')) $('present').click();
    $('homepage').hidden = v !== 'home'; $('app').hidden = v !== 'sim' && v !== 'ai'; $('book').hidden = !reading; $('games').hidden = v !== 'game'; $('report').hidden = v !== 'tk'; $('present').hidden = plain;
    document.body.classList.toggle('aiview', v === 'ai');
    /* Thống kê mục học sinh xem. Phòng Lab ghi theo từng mô hình; chưa rõ mô hình thì chờ địa chỉ đổi xong. */
    const moHinh = location.hash.slice(1);
    Auth.xem(v === 'tk' ? '' : v === 'sim' ? (SIMS.some(m => m.id === moHinh) ? `lab:${moHinh}` : '') : v === 've' ? (id?.startsWith('gg:') ? 'ggb' : 've') : v === 'lib' ? 'hoc' : v);
    if (v === 'game') return Games.open(id);
    Games.stop();
    VeHinh.stop();
    Ggb.stop();
    if (v === 'kttx') { window.speechSynthesis?.cancel(); return KiemTra.open(id); }
    if (typeof KiemTra !== 'undefined') KiemTra.stop();
    if (v === 've') { window.speechSynthesis?.cancel(); return id?.startsWith('gg:') ? Ggb.open(id.slice(3)) : VeHinh.open(id); }
    if (extra) return Pages.open(v);
    window.speechSynthesis?.cancel();
    if (v === 'tk') return Report.open();
    if (v === 'home') return Home.open();
    if (v === 'ai') { $('t-ai').click(); scrollTo(0, 0); return; }
    if (v === 'sim') return;
    let s = find(id) || find(cur) || all()[0]; if (v === 'hoc' && !s.goals) { const l = all(); s = l.slice(0, l.findIndex(x => x.id === s.id)).reverse().find(x => x.goals) || l[0]; }
    const fresh = cur !== s.id || $('page').dataset.view !== v; cur = s.id; if (fresh) openAll = false;
    $('page').dataset.view = v; $('page').innerHTML = v === 'hoc' ? lesson(s) : exercises(s); toc();
    if (typeof NopBai !== 'undefined') NopBai.gan($('page'));
    if (fresh) { $('reader').scrollTop = 0; scrollTo(0, 0); if (v === 'hoc') Auth.log('l', s.id); }
  }
  /* Địa chỉ của các trang riêng; không trùng mã phần tử nào để trình duyệt khỏi tự cuộn. */
  const PAGES = { '#ai': 'ai', '#tk': 'tk', '#thu-vien': 'lib', '#stem': 'stem', '#tu-lieu': 'docs', '#de-kt': 'exam', '#kttx': 'kttx' };
  function route() {
    const m = location.hash.match(/^#(hoc|bt)-([\w-]+)$/), g = location.hash.match(/^#game(?:-([\w-]+))?$/), ve = location.hash.match(/^#ve(?:-([\w-]+))?$/), gg = location.hash.match(/^#(?:geogebra|ggb-([\w-]+))$/), kt = location.hash.match(/^#kttx-([\w-]+)$/);
    if (m) show(m[1], m[2]); else if (kt) show('kttx', kt[1]); else if (g) show('game', g[1]); else if (ve) show('ve', ve[1]); else if (gg) show('ve', `gg:${gg[1] || ''}`); else if (PAGES[location.hash]) show(PAGES[location.hash]); else if (location.hash.length > 1 && location.hash !== '#home') show('sim'); else show('home');
  }
  const goto = h => { if (location.hash === '#' + h) return route(); location.hash = h; };

  $('modes').onclick = e => { const m = e.target.closest('[data-m]')?.dataset.m; if (!m) return; const hash = { home: 'home', ai: 'ai', lib: 'thu-vien', stem: 'stem', docs: 'tu-lieu', exam: 'de-kt', ve: 've-hinh', kttx: 'kttx' }[m]; if (hash) return goto(hash); if (m === 'sim') { show('sim'); const id = window.lab?.now().sim.id; if (id) try { history.replaceState(null, '', '#' + id); } catch { /* khung nhúng chặn */ } } else if (m === 'game' || m === 'tk') goto(m); else goto(`${m}-${cur || all()[0].id}`); };
  $('pickpage').onchange = e => goto(e.target.value);
  $('page').addEventListener('change', e => { const n = e.target.dataset.done; if (!n) return; if (e.target.checked) done[n] = 1; else delete done[n]; Auth.log('d', n, e.target.checked ? 1 : 0);
    try { localStorage.setItem('hh7.' + Auth.key('done'), JSON.stringify(done)); } catch { /* trình duyệt chặn lưu */ } toc(); });
  $('page').addEventListener('click', e => {
    const sum = e.target.closest('details.sol > summary');
    if (sum && !sum.parentElement.open) Auth.log('s', sum.closest('.ex').querySelector('[data-done]').dataset.done);
    const t = e.target.closest('button'); if (!t) return;
    if (t.classList.contains('copy')) copy(t);
    else if (t.id === 'allsol') { openAll = !openAll; if (openAll) $('page').querySelectorAll('.ex [data-done]').forEach(x => Auth.log('s', x.dataset.done)); $('page').querySelectorAll('details.sol').forEach(d => d.open = openAll); t.setAttribute('aria-pressed', openAll); t.textContent = openAll ? 'Close all solutions' : 'Open all solutions'; }
    else if (t.id === 'jump') $('inner').scrollIntoView();
    else if (t.dataset.go) $('page').querySelectorAll('#inner .ex')[+t.dataset.go].scrollIntoView();
    else if (t.dataset.kt) Pages.lesson(+t.dataset.kt);
    else if (t.dataset.sim) {
      const [id, i] = t.dataset.sim.split(':'), [sim, vals] = find(id).sims[+i]; if (!window.lab) return;
      show('sim'); lab.control(sim, vals || {}); try { history.replaceState(null, '', '#' + sim); } catch { /* khung nhúng chặn */ }
    } else if (t.dataset.ask) {
      const s = find(cur), x = [...s.ex, ...(s.inner || [])].find(q => q.n === t.dataset.ask && String(q.p) === t.dataset.p);
      show(s.sims ? 'sim' : 'ai'); if (s.sims && window.lab) lab.control(s.sims[0][0], s.sims[0][1] || {});
      if (typeof AI !== 'undefined') AI.book = x;
      $('t-ai').click(); $('aiq').value = `Help me with ${/^\d/.test(x.n) ? `exercises ${x.n}` : `item ${HH7_NAME(x.n)}${x.p ? ` page ${x.p}` : ''}`} (Grade 7 Math, Connecting Knowledge): ${x.q.replace(/\^(?=[A-Za-z])(?![^$]*\$(?:[^$]*\$[^$]*\$)*[^$]*$)/g, 'angle')}`; $('aiq').focus(); $('aiq').scrollIntoView({ block: 'center' });
    }
  });
  $('aiclear').addEventListener('click', () => { if (typeof AI !== 'undefined') AI.book = null; });
  // đổi người dùng: nạp lại tiến độ của người đó
  addEventListener('hh7:user', () => { done = load(Auth.key('done')); cur = null; openAll = false; if (view !== 'sim') route(); });
  addEventListener('hashchange', route);
  addEventListener('DOMContentLoaded', route);
}
