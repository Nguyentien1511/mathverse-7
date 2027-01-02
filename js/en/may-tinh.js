/* Tệp sinh tự động bởi i18n/build.mjs từ js/may-tinh.js – đừng sửa trực tiếp. */
/* Máy tính cầm tay kiểu fx-580VN X, hiện cạnh bài tập để học sinh vừa làm vừa bấm.
   Bản mô phỏng tự viết cho việc học; không phải sản phẩm của Casio. */
const MayTinh = (() => {
  const LOI_TOAN = 'Math ERROR', LOI_CU = 'Syntax ERROR';
  const toan = () => { throw new Error(LOI_TOAN); };
  const cu = () => { throw new Error(LOI_CU); };

  /* ---- Số: đúng (phân số, căn bậc hai) khi được, gần đúng khi không ---- */
  const am = x => x < 0n ? -x : x;
  const ucln = (a, b) => { a = am(a); b = am(b); while (b) [a, b] = [b, a % b]; return a; };
  const q = (n, d = 1n) => { if (d === 0n) toan(); if (d < 0n) { n = -n; d = -d; } const g = ucln(n, d) || 1n; return [n / g, d / g]; };
  const LON = 10n ** 60n;
  const gan = x => { if (!Number.isFinite(x) || Math.abs(x) >= 1e100) toan(); return { f: x }; };
  const so = v => 'f' in v ? v.f : [...v.t].reduce((s, [r, [n, d]]) => s + Number(n) / Number(d) * Math.sqrt(Number(r)), 0);
  /* t: số dưới căn → hệ số phân số; căn 1 là phần hữu tỉ. */
  function dung(t) {
    for (const [r, [n, d]] of t) { if (n === 0n) t.delete(r); else if (am(n) > LON || d > LON) return gan(so({ t })); }
    return t.size > 3 ? gan(so({ t })) : { t };
  }
  const huuTi = (n, d = 1n) => dung(new Map([[1n, q(n, d)]]));
  const laHuuTi = v => 't' in v && [...v.t.keys()].every(r => r === 1n);
  const phan = v => v.t.get(1n) || [0n, 1n];
  const laNguyen = v => laHuuTi(v) && phan(v)[1] === 1n;
  const nguyen = v => phan(v)[0];
  const khong = v => 'f' in v ? v.f === 0 : v.t.size === 0;
  function cong(a, b) {
    if ('f' in a || 'f' in b) { const x = so(a), y = so(b), s = x + y; return gan(Math.abs(s) < 1e-13 * Math.max(Math.abs(x), Math.abs(y)) ? 0 : s); }
    const t = new Map(a.t);
    for (const [r, [n, d]] of b.t) { const [n0, d0] = t.get(r) || [0n, 1n]; t.set(r, q(n0 * d + n * d0, d0 * d)); }
    return dung(t);
  }
  const doi = a => 'f' in a ? { f: -a.f } : { t: new Map([...a.t].map(([r, [n, d]]) => [r, [-n, d]])) };
  const tru = (a, b) => cong(a, doi(b));
  function nhan(a, b) {
    if ('f' in a || 'f' in b) return gan(so(a) * so(b));
    const t = new Map();
    for (const [r1, [n1, d1]] of a.t) for (const [r2, [n2, d2]] of b.t) {
      const g = ucln(r1, r2), r = (r1 / g) * (r2 / g), [n, d] = t.get(r) || [0n, 1n], n3 = n1 * n2 * g, d3 = d1 * d2;
      t.set(r, q(n * d3 + n3 * d, d * d3));
    }
    return dung(t);
  }
  function chia(a, b) {
    if (khong(b)) toan();
    if ('t' in b && b.t.size === 1) { const [[r, [n, d]]] = b.t; return nhan(a, { t: new Map([[r, q(d, n * r)]]) }); }
    return gan(so(a) / so(b));
  }
  const canNguyen = (n, k) => { const x = BigInt(Math.round(Math.pow(Number(n), 1 / k))); for (const y of [x - 1n, x, x + 1n]) if (y >= 0n && y ** BigInt(k) === n) return y; return null; };
  function can(v) {
    if (so(v) < 0) toan();
    if (khong(v)) return huuTi(0n);
    if (laHuuTi(v)) {
      const [n, d] = phan(v), m = n * d;
      if (m <= 10n ** 12n) {
        let x = Number(m), ngoai = 1, trong = 1;
        for (let p = 2; p * p <= x; p++) while (x % p === 0) { if (x % (p * p) === 0) { ngoai *= p; x /= p * p; } else { trong *= p; x /= p; } }
        return dung(new Map([[BigInt(trong * x), q(BigInt(ngoai), d)]]));
      }
      const a = canNguyen(n, 2), b = canNguyen(d, 2);
      if (a !== null && b !== null) return huuTi(a, b);
    }
    return gan(Math.sqrt(so(v)));
  }
  function canBac(v, k) {
    const K = so(k);
    if (K === 0) toan();
    if (laNguyen(k) && K > 0 && K <= 100) {
      if (K === 2) return can(v);
      const duoi0 = so(v) < 0;
      if (duoi0 && K % 2 === 0) toan();
      if (laHuuTi(v)) { const [n, d] = phan(v), a = canNguyen(am(n), K), b = canNguyen(d, K); if (a !== null && b !== null) return huuTi(duoi0 ? -a : a, b); }
      return gan((duoi0 ? -1 : 1) * Math.pow(Math.abs(so(v)), 1 / K));
    }
    if (so(v) < 0) toan();
    return gan(Math.pow(so(v), 1 / K));
  }
  function luyThua(a, b) {
    if (khong(a)) { if (so(b) <= 0) toan(); return huuTi(0n); }
    if (laNguyen(b) && am(nguyen(b)) <= 1000n) {
      if ('f' in a) return gan(Math.pow(a.f, Number(nguyen(b))));
      let e = am(nguyen(b)), r = huuTi(1n), c = a;
      while (e > 0n) { if (e & 1n) r = nhan(r, c); e >>= 1n; if (e) c = nhan(c, c); }
      return nguyen(b) < 0n ? chia(huuTi(1n), r) : r;
    }
    if (laHuuTi(b) && 't' in a) {
      const [p, d] = phan(b);
      if (d <= 100n && am(p) <= 1000n && (so(a) > 0 || d % 2n === 1n)) { const g = canBac(a, huuTi(d)); if ('t' in g) return luyThua(g, huuTi(p)); }
    }
    const x = so(a), y = so(b);
    if (x < 0 && !Number.isInteger(y)) {
      if (laHuuTi(b) && phan(b)[1] % 2n === 1n) return gan((phan(b)[0] % 2n ? -1 : 1) * Math.pow(-x, y));
      toan();
    }
    return gan(Math.pow(x, y));
  }
  function giaiThua(v) {
    if (!laNguyen(v) || nguyen(v) < 0n || nguyen(v) > 69n) toan();
    let r = 1n;
    for (let i = 2n; i <= nguyen(v); i++) r *= i;
    return huuTi(r);
  }
  /* Kết quả lượng giác, lôgarit: bỏ sai số làm tròn; số nguyên và nửa đơn vị thì giữ dạng đúng. */
  const gonGang = y => {
    const z = Math.abs(y) < 1e-12 ? 0 : Number(y.toPrecision(14));
    return Number.isInteger(z * 2) && Math.abs(z) < 1e10 ? huuTi(BigInt(z * 2), 2n) : gan(z);
  };
  function ham(ten, a) {
    if (ten === 'GCD' || ten === 'LCM') {
      if (a.length !== 2 || !a.every(laNguyen)) toan();
      const x = am(nguyen(a[0])), y = am(nguyen(a[1])), g = ucln(x, y);
      return huuTi(ten === 'GCD' ? g : g ? x / g * y : 0n);
    }
    if (a.length !== 1) cu();
    const x = so(a[0]), he = caiDat.goc === 'R' ? 1 : Math.PI / 180;
    if (ten === 'sin') return gonGang(Math.sin(x * he));
    if (ten === 'cos') return gonGang(Math.cos(x * he));
    if (ten === 'tan') { if (Math.abs(Math.cos(x * he)) < 1e-12) toan(); return gonGang(Math.tan(x * he)); }
    if (ten === 'asin' || ten === 'acos') { if (Math.abs(x) > 1) toan(); return gonGang(Math[ten](x) / he); }
    if (ten === 'atan') return gonGang(Math.atan(x) / he);
    if (x <= 0) toan();
    return gonGang(ten === 'log' ? Math.log10(x) : Math.log(x));
  }
  function phanTich(v) {
    if (!laNguyen(v) || nguyen(v) < 2n || nguyen(v) > 10n ** 10n) toan();
    let x = Number(nguyen(v));
    const f = [];
    for (let p = 2; p * p <= x; p++) { let k = 0; while (x % p === 0) { x /= p; k++; } if (k) f.push([p, k]); }
    if (x > 1) f.push([x, 1]);
    return f.map(([p, k]) => k > 1 ? `${p}<sup>${k}</sup>` : p).join('×');
  }

  /* ---- Biểu thức: mỗi “hàng” là một dãy kí hiệu; phân số, căn, số mũ có ô riêng ---- */
  const CAC_O = { frac: ['a', 'b'], mixed: ['w', 'a', 'b'], sqrt: ['a'], cbrt: ['a'], root: ['i', 'a'], abs: ['a'], pow: ['a'], exp: ['a'] };
  const cacO = n => (CAC_O[n.t] || []).map(k => n[k]);
  const hang = (cha = null, chu = null) => { const r = []; r.up = cha; r.chu = chu; return r; };
  const chep = (r, cha, chu) => {
    const moi = hang(cha, chu);
    for (const n of r) { const m = { t: n.t }; if ('v' in n) m.v = n.v; for (const k of CAC_O[n.t] || []) m[k] = chep(n[k], moi, m); moi.push(m); }
    return moi;
  };

  const caiDat = { dau: window.HH7_LANG === 'en' ? '.' : ',', goc: 'D' };
  try { Object.assign(caiDat, JSON.parse(localStorage.getItem('hh7.mt') || '{}')); } catch { /* trình duyệt chặn */ }
  const luuCaiDat = () => { try { localStorage.setItem('hh7.mt', JSON.stringify(caiDat)); } catch { /* trình duyệt chặn */ } };
  const BIEN = ['x', 'y', 'A', 'B', 'C', 'D', 'E', 'F', 'M'];
  let ans = huuTi(0n);
  const bien = Object.fromEntries(BIEN.map(k => [k, huuTi(0n)]));

  /** Tính một hàng; thứ tự làm phép tính như trên máy. */
  function tinh(row) {
    if (!row.length) cu();
    let i = 0, dms = false;
    const xem = () => row[i];
    const laDau = (n, ...ds) => !!n && n.t === 'op' && ds.includes(n.v);
    const batDau = n => !!n && ['c', '(', 'fn', 'frac', 'mixed', 'sqrt', 'cbrt', 'root', 'abs'].includes(n.t);
    const con = r => { const k = tinh(r); dms ||= k.dms; return k.v; };
    const chuSo = n => n?.t === 'c' && /^[0-9.]$/.test(n.v);
    const soViet = () => {
      let s = '';
      while (chuSo(xem())) s += row[i++].v;
      if (s === '.' || s.split('.').length > 2) cu();
      const [a, b = ''] = s.split('.');
      return huuTi(BigInt((a || '0') + b), 10n ** BigInt(b.length));
    };
    const dong = () => { if (xem()?.t === ')') i++; else if (i < row.length) cu(); };
    const soHang = () => {
      const n = xem();
      if (!n) cu();
      if (chuSo(n)) {
        let v = soViet();
        if (xem()?.t === 'exp') v = nhan(v, luyThua(huuTi(10n), con(row[i++].a)));
        if (xem()?.t === 'dms') { // độ, phút, giây
          i++; dms = true;
          for (let he = 60n; he <= 3600n && chuSo(xem()); he *= 60n) { const m = soViet(); if (xem()?.t !== 'dms') cu(); i++; v = cong(v, chia(m, huuTi(he))); }
        }
        return v;
      }
      i++;
      if (n.t === 'c') return n.v === 'π' ? { f: Math.PI } : n.v === 'e' ? { f: Math.E } : n.v === 'Ans' ? ans : bien[n.v] || cu();
      if (n.t === '(') { const v = bieuThuc(); dong(); return v; }
      if (n.t === 'fn') { const a = [bieuThuc()]; while (xem()?.t === ',') { i++; a.push(bieuThuc()); } dong(); return ham(n.v, a); }
      if (n.t === 'frac') return chia(con(n.a), con(n.b));
      if (n.t === 'mixed') { const w = con(n.w), f = chia(con(n.a), con(n.b)); return so(w) < 0 ? tru(w, f) : cong(w, f); }
      if (n.t === 'sqrt') return can(con(n.a));
      if (n.t === 'cbrt') return canBac(con(n.a), huuTi(3n));
      if (n.t === 'root') return canBac(con(n.a), con(n.i));
      if (n.t === 'abs') { const v = con(n.a); return so(v) < 0 ? doi(v) : v; }
      if (n.t === 'exp') return luyThua(huuTi(10n), con(n.a));
      return cu();
    };
    const hauTo = () => {
      let v = soHang();
      for (;;) {
        const n = xem();
        if (n?.t === 'post') { i++; v = n.v === '²' ? nhan(v, v) : n.v === '³' ? nhan(nhan(v, v), v) : n.v === '⁻¹' ? chia(huuTi(1n), v) : n.v === '!' ? giaiThua(v) : chia(v, huuTi(100n)); }
        else if (n?.t === 'pow') { i++; v = luyThua(v, con(n.a)); }
        else if (n?.t === 'exp') { i++; v = nhan(v, luyThua(huuTi(10n), con(n.a))); }
        else return v;
      }
    };
    const dauAm = () => { const n = xem(); if (n && (n.t === 'neg' || laDau(n, '−', '+'))) { i++; const v = dauAm(); return laDau(n, '+') ? v : doi(v); } return hauTo(); };
    /* Nhân ẩn (2π, 3(x+1), 2√5) làm trước × và ÷, đúng như trên máy. */
    const nhanAn = () => { let v = dauAm(); while (batDau(xem())) v = nhan(v, hauTo()); return v; };
    const tich = () => { let v = nhanAn(); while (laDau(xem(), '×', '÷')) { const d = row[i++].v; v = d === '×' ? nhan(v, nhanAn()) : chia(v, nhanAn()); } return v; };
    const bieuThuc = () => { let v = tich(); while (laDau(xem(), '+', '−')) { const d = row[i++].v; v = d === '+' ? cong(v, tich()) : tru(v, tich()); } return v; };
    const v = bieuThuc();
    if (i < row.length) cu();
    return { v, dms };
  }

  /* ---- Hiển thị số ---- */
  const cat = s => s.includes('.') ? s.replace(/\.?0+$/, '') : s;
  const dauTru = s => String(s).replace('-', '−').replace('.', caiDat.dau);
  function soHTML(x, ki) {
    if (x === 0) return '0';
    const a = Math.abs(x);
    if (ki) { const e = Math.floor(Math.floor(Math.log10(a) + 1e-12) / 3) * 3; return `${dauTru(cat((x / 10 ** e).toPrecision(10)))}×10<sup>${dauTru(e)}</sup>`; }
    if (a >= 1e10 || a < 1e-9) { const [m, e] = x.toExponential(9).split('e'); return `${dauTru(cat(m))}×10<sup>${dauTru(+e)}</sup>`; }
    return dauTru(cat(x.toFixed(Math.max(0, 9 - Math.floor(Math.log10(a))))));
  }
  const ps = (tu, mau) => `<span class="mt-ps"><span>${tu}</span><span>${mau}</span></span>`;
  /* Số thập phân vô hạn tuần hoàn (Bài 5): tìm chu kì bằng phép chia. */
  function tuanHoan(n, d) {
    const tu = am(n), thay = new Map();
    let r = tu % d, s = '';
    while (r && !thay.has(r) && s.length <= 12) { thay.set(r, s.length); r *= 10n; s += r / d; r %= d; }
    if (!r || !thay.has(r) || s.length > 12) return null;
    return `${n < 0n ? '−' : ''}${tu / d}${caiDat.dau}${s.slice(0, thay.get(r))}<span class="mt-th">${s.slice(thay.get(r))}</span>`;
  }
  function cacDang(v, dms) {
    const ds = dms ? ['dms'] : [];
    if (laHuuTi(v)) {
      const [n, d] = phan(v);
      if (d === 1n) ds.push(am(n) < 10n ** 10n ? 'ng' : 'tp');
      else { if (String(am(n)).length + String(d).length <= 9) ds.push('ps'); if (tuanHoan(n, d)) ds.push('th'); ds.push('tp'); }
    } else {
      if ('t' in v && [...v.t].every(([r, [n, d]]) => r < 1000000n && am(n) < 1000000n && d < 1000000n)) ds.push('can');
      ds.push('tp');
    }
    return ds;
  }
  function dmsHTML(x) {
    let a = Math.abs(x), d = Math.floor(a + 1e-12), mf = (a - d) * 60, m = Math.floor(mf + 1e-9), s = Math.max(0, Math.round((mf - m) * 6000) / 100);
    if (s >= 60) { s -= 60; m++; }
    if (m >= 60) { m -= 60; d++; }
    return `${x < 0 ? '−' : ''}${d}°${m}′${dauTru(s)}″`;
  }
  function kqHTML(k) {
    if (k.pt) return phanTich(k.v);
    const kieu = k.ds[k.i];
    if (kieu === 'tp') return soHTML(so(k.v), k.ki);
    if (kieu === 'dms') return dmsHTML(so(k.v));
    if (kieu === 'can') return [...k.v.t].sort((a, b) => Number(a[0] - b[0])).map(([r, [n, d]], i) => {
      const tu = `${r === 1n ? am(n) : am(n) === 1n ? '' : am(n)}${r === 1n ? '' : `<span class="mt-can"><b>√</b><span>${r}</span></span>`}`;
      return `${n < 0n ? '−' : i ? '+' : ''}${d === 1n ? tu : ps(tu, d)}`;
    }).join('') || '0';
    const [n, d] = phan(k.v), dau = n < 0n ? '−' : '';
    if (kieu === 'ng') return `${dau}${am(n)}`;
    if (kieu === 'th') return tuanHoan(n, d);
    return k.hon && am(n) > d ? `${dau}<span class="mt-hs">${am(n) / d}</span>${ps(am(n) % d, d)}` : `${dau}${ps(am(n), d)}`;
  }

  /* ---- Soạn thảo ---- */
  let goc = hang(), cur = { row: goc, pos: 0 };
  let che = 'nhap'; // nhap, kq, loi, sto, rcl, menu, help
  let shift = false, alpha = false, kq = null, loi = '', tinNhan = '', calc = null;
  const lichSu = [];
  let vtLS = 0;

  const lamMoi = () => { goc = hang(); cur = { row: goc, pos: 0 }; che = 'nhap'; kq = null; };
  const chen = n => { cur.row.splice(cur.pos, 0, n); for (const o of cacO(n)) o.up = cur.row; cur.pos++; };
  function chenMau(t) {
    const n = { t };
    for (const k of CAC_O[t]) n[k] = hang(null, n);
    if (t === 'frac') { // số (hoặc cụm trong ngoặc) đứng ngay trước trở thành tử số
      let j = cur.pos;
      while (j > 0 && cur.row[j - 1].t === 'c') j--;
      if (j === cur.pos && cur.row[j - 1]?.t === ')') {
        let sau = 0;
        for (j = cur.pos - 1; j > 0; j--) { const t2 = cur.row[j].t; if (t2 === ')') sau++; else if ((t2 === '(' || t2 === 'fn') && --sau === 0) break; }
      }
      const tu = cur.row.splice(j, cur.pos - j);
      cur.pos = j;
      for (const x of tu) { n.a.push(x); for (const o of cacO(x)) o.up = n.a; }
    }
    chen(n);
    const o = cacO(n), dich = t === 'frac' && n.a.length ? n.b : o[0];
    cur = { row: dich, pos: 0 };
  }
  function trai() {
    const { row, pos } = cur;
    if (pos > 0) { const o = cacO(row[pos - 1]); if (o.length) cur = { row: o.at(-1), pos: o.at(-1).length }; else cur.pos--; }
    else if (row.chu) { const o = cacO(row.chu), k = o.indexOf(row); cur = k > 0 ? { row: o[k - 1], pos: o[k - 1].length } : { row: row.up, pos: row.up.indexOf(row.chu) }; }
    else cur.pos = row.length;
  }
  function phai() {
    const { row, pos } = cur;
    if (pos < row.length) { const o = cacO(row[pos]); if (o.length) cur = { row: o[0], pos: 0 }; else cur.pos++; }
    else if (row.chu) { const o = cacO(row.chu), k = o.indexOf(row); cur = k < o.length - 1 ? { row: o[k + 1], pos: 0 } : { row: row.up, pos: row.up.indexOf(row.chu) + 1 }; }
    else cur.pos = 0;
  }
  /* ▲▼ chuyển giữa tử và mẫu, giữa chỉ số căn và biểu thức dưới căn. */
  function lenXuong(len) {
    for (let r = cur.row; r.chu; r = r.up) {
      const n = r.chu, dich = n.t === 'frac' || (n.t === 'mixed' && r !== n.w) ? (len ? n.a : n.b) : n.t === 'root' ? (len ? n.i : n.a) : null;
      if (dich && dich !== r) { cur = { row: dich, pos: dich.length }; return true; }
    }
    return false;
  }
  function xoa() {
    const { row, pos } = cur;
    if (pos > 0) {
      const o = cacO(row[pos - 1]);
      if (o.some(x => x.length)) cur = { row: o.at(-1), pos: o.at(-1).length };
      else { row.splice(pos - 1, 1); cur.pos--; }
    } else if (row.chu) {
      const n = row.chu, o = cacO(n), k = o.indexOf(row);
      if (k > 0) cur = { row: o[k - 1], pos: o[k - 1].length };
      else { // bỏ khung, giữ những gì đã gõ bên trong
        const cha = row.up, vt = cha.indexOf(n), ds = o.flatMap(x => [...x]);
        cha.splice(vt, 1, ...ds);
        for (const x of ds) for (const s of cacO(x)) s.up = cha;
        cur = { row: cha, pos: vt };
      }
    }
  }

  function bang(thapPhan) {
    const { v, dms } = tinh(goc);
    ans = v;
    kq = { v, ds: cacDang(v, dms), i: 0 };
    if (thapPhan) kq.i = kq.ds.length - 1;
    che = 'kq';
    lichSu.push({ row: chep(goc, null, null), kq: { ...kq } });
    if (lichSu.length > 30) lichSu.shift();
    vtLS = lichSu.length - 1;
  }
  const canKQ = () => { if (che !== 'kq') bang(); };
  function xemLaiLichSu(buoc) {
    /* Đang gõ dở thì ▲ mở lại phép tính gần nhất; đang xem kết quả thì lùi, tiến từng phép. */
    const moi = che === 'kq' ? vtLS + buoc : buoc < 0 ? lichSu.length - 1 : -1;
    if (moi < 0 || moi >= lichSu.length) return;
    vtLS = moi;
    goc = chep(lichSu[vtLS].row, null, null); cur = { row: goc, pos: goc.length };
    kq = { ...lichSu[vtLS].kq }; ans = kq.v; che = 'kq';
  }
  /* CALC: hỏi giá trị từng biến rồi mới tính (dùng cho giá trị của biểu thức, đa thức). */
  function cacBien(r, ds = new Set()) { for (const n of r) { if (n.t === 'c' && BIEN.includes(n.v)) ds.add(n.v); for (const o of cacO(n)) cacBien(o, ds); } return ds; }
  function batDauCalc() {
    const ds = [...cacBien(goc)];
    if (!ds.length) return bang();
    calc = { ds, i: 0, chinh: goc };
    goc = hang(); cur = { row: goc, pos: 0 }; che = 'nhap'; kq = null;
  }
  function thoatCalc() { if (!calc) return; goc = calc.chinh; cur = { row: goc, pos: goc.length }; calc = null; }
  function nhapBien() {
    if (goc.length) bien[calc.ds[calc.i]] = tinh(goc).v;
    if (++calc.i < calc.ds.length) { goc = hang(); cur = { row: goc, pos: 0 }; return; }
    const ds = calc.ds;
    thoatCalc();
    bang();
    kq.calc = ds;
  }

  /* ---- Phím ---- */
  const kiTu = v => ({ them: { t: 'c', v } }), dauPhep = v => ({ them: { t: 'op', v }, noi: true }), hauTo = v => ({ them: { t: 'post', v }, noi: true });
  const hamSo = v => ({ them: { t: 'fn', v } }), khung = (mau, noi) => ({ mau, noi }), donGian = t => ({ them: { t } });
  const THUONG = { dot: kiTu('.'), add: dauPhep('+'), sub: dauPhep('−'), mul: dauPhep('×'), div: dauPhep('÷'), neg: donGian('neg'), x: kiTu('x'), frac: khung('frac'), sqrt: khung('sqrt'), sq: hauTo('²'), pow: khung('pow', true),
    inv: hauTo('⁻¹'), log: hamSo('log'), ln: hamSo('ln'), sin: hamSo('sin'), cos: hamSo('cos'), tan: hamSo('tan'), lp: donGian('('), rp: donGian(')'), exp: khung('exp', true), ans: kiTu('Ans'), dms: { them: { t: 'dms' }, noi: true } };
  for (let i = 0; i < 10; i++) THUONG[i] = kiTu(String(i));
  const SHIFT = { frac: khung('mixed'), sqrt: khung('cbrt'), sq: hauTo('³'), pow: khung('root'), inv: hauTo('!'), sin: hamSo('asin'), cos: hamSo('acos'), tan: hamSo('atan'), lp: khung('abs'), rp: donGian(','), exp: kiTu('π'), ans: hauTo('%') };
  const ALPHA = { neg: kiTu('A'), dms: kiTu('B'), inv: kiTu('C'), sin: kiTu('D'), cos: kiTu('E'), tan: kiTu('F'), rp: kiTu('x'), sd: kiTu('y'), mplus: kiTu('M'), mul: hamSo('GCD'), div: hamSo('LCM'), exp: kiTu('e') };
  const PHIM_BIEN = { neg: 'A', dms: 'B', inv: 'C', sin: 'D', cos: 'E', tan: 'F', rp: 'x', x: 'x', sd: 'y', mplus: 'M' };

  function nhapVao(h) {
    if (che === 'kq') { lamMoi(); if (h.noi) chen({ t: 'c', v: 'Ans' }); }
    che = 'nhap';
    if (h.mau) chenMau(h.mau); else chen({ ...h.them });
  }
  function xuLy(k, s, a) {
    if (che === 'menu' || che === 'help') {
      if (che === 'menu' && k === '1') { caiDat.dau = caiDat.dau === ',' ? '.' : ','; luuCaiDat(); }
      else if (che === 'menu' && k === '2') { caiDat.goc = caiDat.goc === 'D' ? 'R' : 'D'; luuCaiDat(); }
      else che = kq ? 'kq' : 'nhap';
      return;
    }
    if (k === 'on' || k === 'ac') { calc = null; lamMoi(); return; }
    if (che === 'loi') {
      if (k === 'left' || k === 'right' || k === 'del') { thoatCalc(); che = 'nhap'; kq = null; cur = { row: goc, pos: k === 'right' ? 0 : goc.length }; }
      return;
    }
    if (che === 'sto') { if (PHIM_BIEN[k]) { bien[PHIM_BIEN[k]] = kq.v; tinNhan = `Ans → ${PHIM_BIEN[k]}`; } che = 'kq'; return; }
    if (che === 'rcl') { che = kq ? 'kq' : 'nhap'; if (PHIM_BIEN[k]) nhapVao(kiTu(PHIM_BIEN[k])); return; }
    if (k === 'menu') { che = 'menu'; return; }
    if (k === 'optn') { che = 'help'; return; }
    if (k === 'int' || (k === 'eng' && che !== 'kq')) { tinNhan = 'This key is not used in Grade 7 maths.'; return; }
    if (k === 'calc') { if (s) tinNhan = 'This key is not used in Grade 7 maths.'; else if (!calc && goc.length) batDauCalc(); return; }
    if (k === 'eq') {
      if (calc) return nhapBien();
      if (che === 'kq' && kq.calc) { calc = { ds: kq.calc, i: 0, chinh: goc }; goc = hang(); cur = { row: goc, pos: 0 }; che = 'nhap'; kq = null; return; }
      if (goc.length) bang(s);
      return;
    }
    if (calc && ['sto', 'mplus', 'sd'].includes(k) && !a) return;
    if (k === 'sto') { if (s) che = 'rcl'; else if (goc.length) { canKQ(); che = 'sto'; } return; }
    if (k === 'mplus' && !a) { if (goc.length) { canKQ(); bien.M = s ? tru(bien.M, kq.v) : cong(bien.M, kq.v); tinNhan = s ? 'M−' : 'M+'; } return; }
    if (k === 'sd' && !a) {
      if (che !== 'kq') return;
      kq.pt = false; kq.ki = false;
      if (s) { if (kq.ds.includes('ps')) { kq.i = kq.ds.indexOf('ps'); kq.hon = !kq.hon; } } else { kq.i = (kq.i + 1) % kq.ds.length; kq.hon = false; }
      return;
    }
    if (k === 'eng') { kq.ki = !kq.ki; kq.i = kq.ds.length - 1; kq.pt = false; return; }
    if (k === 'dms' && s) { if (goc.length) { canKQ(); phanTich(kq.v); kq.pt = !kq.pt; } return; }
    if (k === 'dms' && !a && che === 'kq') { if (kq.ds[0] !== 'dms') { kq.ds = ['dms', ...kq.ds]; kq.i = 0; } else kq.i = (kq.i + 1) % kq.ds.length; kq.pt = false; return; }
    if (k === 'del') { if (che === 'kq') { che = 'nhap'; kq = null; cur = { row: goc, pos: goc.length }; } xoa(); return; }
    if (k === 'left' || k === 'right') {
      if (che === 'kq') { che = 'nhap'; kq = null; cur = { row: goc, pos: k === 'left' ? goc.length : 0 }; } else if (k === 'left') trai(); else phai();
      return;
    }
    if (k === 'up' || k === 'down') { if (!calc && !(che === 'nhap' && lenXuong(k === 'up'))) xemLaiLichSu(k === 'up' ? -1 : 1); return; }
    /* 10ˣ và eˣ: viết cơ số rồi mở ô số mũ. */
    if (s && (k === 'log' || k === 'ln')) { for (const v of k === 'log' ? ['1', '0'] : ['e']) nhapVao(kiTu(v)); chenMau('pow'); return; }
    const h = a ? ALPHA[k] : s ? SHIFT[k] : THUONG[k];
    if (h) nhapVao(h);
    else if (s || a) tinNhan = 'This key is not used in Grade 7 maths.';
  }
  function bam(k) {
    tinNhan = '';
    if (k === 'shift') { shift = !shift; alpha = false; return ve(); }
    if (k === 'alpha') { alpha = !alpha; shift = false; return ve(); }
    const s = shift, a = alpha;
    shift = alpha = false;
    try { xuLy(k, s, a); } catch (e) { if (e.message !== LOI_TOAN && e.message !== LOI_CU) console.error(e); che = 'loi'; loi = e.message === LOI_TOAN ? LOI_TOAN : LOI_CU; }
    ve();
  }

  /* ---- Vẽ màn hình ---- */
  const TEN_HAM = { sin: 'sin(', cos: 'cos(', tan: 'tan(', asin: 'sin<sup>−1</sup>(', acos: 'cos<sup>−1</sup>(', atan: 'tan<sup>−1</sup>(', log: 'log(', ln: 'ln(', GCD: 'GCD(', LCM: 'LCM(' };
  const HAU_TO = { '²': '<sup>2</sup>', '³': '<sup>3</sup>', '⁻¹': '<sup>−1</sup>', '!': '!', '%': '%' };
  function veHang(r, coTro) {
    const day = coTro && cur.row === r;
    let h = '';
    for (let i = 0; i <= r.length; i++) {
      if (day && cur.pos === i) h += '<i class="mt-tro"></i>';
      if (i < r.length) h += veKi(r[i], coTro);
    }
    return !r.length && r.chu ? `${h}<i class="mt-o"></i>` : h;
  }
  function veKi(n, coTro) {
    const o = k => veHang(n[k], coTro), canBa = (chiSo, r) => `<sup class="mt-chiso">${chiSo}</sup><span class="mt-can"><b>√</b><span>${r}</span></span>`;
    if (n.t === 'c') return n.v === '.' ? caiDat.dau : BIEN.includes(n.v) ? `<em>${n.v}</em>` : n.v;
    if (n.t === 'op') return `<span class="mt-op">${n.v}</span>`;
    if (n.t === 'neg') return '<span class="mt-am">−</span>';
    if (n.t === 'fn') return TEN_HAM[n.v];
    if (n.t === 'post') return HAU_TO[n.v];
    if (n.t === 'dms') return '°';
    if (n.t === 'frac') return ps(o('a'), o('b'));
    if (n.t === 'mixed') return `<span class="mt-hs">${o('w')}</span>${ps(o('a'), o('b'))}`;
    if (n.t === 'sqrt') return `<span class="mt-can"><b>√</b><span>${o('a')}</span></span>`;
    if (n.t === 'cbrt') return canBa(3, o('a'));
    if (n.t === 'root') return canBa(o('i'), o('a'));
    if (n.t === 'abs') return `<span class="mt-abs">${o('a')}</span>`;
    if (n.t === 'pow') return `<sup class="mt-mu">${o('a')}</sup>`;
    if (n.t === 'exp') return `×10<sup class="mt-mu">${o('a')}</sup>`;
    return n.t; // ngoặc và dấu phẩy
  }
  const dang = v => kqHTML({ v, ds: cacDang(v, false), i: 0 });
  const HUONG_DAN = ['Fractions: press the fraction key; use ▲ ▼ to move between numerator and denominator.', 'S⇔D: switch between fraction and decimal, including recurring decimals.',
    'Powers: press x<sup>▢</sup>, type the exponent, then press ▶ to leave it.', 'SHIFT then √ is the cube root; SHIFT then S⇔D gives a mixed number.', 'Value of an expression: type it with x, press CALC, enter x, then press =.', 'Ans is the previous result; ▲ shows earlier calculations.'];
  function manHinh() {
    const tt = [shift ? 'S' : '', alpha ? 'A' : '', che === 'sto' ? 'STO' : '', che === 'rcl' ? 'RCL' : '', calc ? 'CALC' : '', khong(bien.M) ? '' : 'M'].filter(Boolean).join(' ');
    let bt = veHang(goc, che === 'nhap'), duoi = '';
    if (che === 'menu') { bt = '<span class="mt-cai"><button type="button" data-k="1">1: Decimal mark <b>' + (caiDat.dau === ',' ? 'comma (,)' : 'point (.)') + '</b></button><button type="button" data-k="2">2: Angle unit <b>' + (caiDat.goc === 'D' ? 'Deg' : 'Radian') + '</b></button></span>'; duoi = '<small>Press 1 or 2 to change · AC: exit</small>'; }
    else if (che === 'help') { bt = `<ul class="mt-hd">${HUONG_DAN.map(x => `<li>${x}</li>`).join('')}</ul>`; duoi = '<small>AC: exit</small>'; }
    else if (che === 'loi') duoi = `<b class="mt-loi">${loi}</b><small>AC: clear · ◀ ▶: edit</small>`;
    else if (che === 'kq') duoi = kqHTML(kq);
    else if (che === 'sto') duoi = '<small>Store in which variable? A–F, x, y, M</small>';
    else if (che === 'rcl') { bt = `<span class="mt-bien">${BIEN.map(k => `<span><em>${k}</em> = ${dang(bien[k])}</span>`).join('')}</span>`; duoi = '<small>Press a variable key to use it</small>'; }
    else if (calc) duoi = `<small><em>${calc.ds[calc.i]}</em> = ? (now ${dang(bien[calc.ds[calc.i]])}), type a number, then press =</small>`;
    if (che === 'sto') duoi = kqHTML(kq) + duoi;
    return { tt, bt, duoi: tinNhan ? `<small class="mt-tin">${tinNhan}</small>${duoi}` : duoi };
  }
  function ve() {
    const m = document.getElementById('mt');
    if (!m) return;
    const { tt, bt, duoi } = manHinh(), o = m.querySelector('.mt-bt');
    m.querySelector('.mt-tt').innerHTML = `<span>${tt}</span><span>${lichSu.length ? '▲▼ ' : ''}${caiDat.goc} · Math</span>`;
    o.innerHTML = bt;
    o.classList.toggle('dai', che === 'menu' || che === 'help' || che === 'rcl');
    m.querySelector('.mt-kq').innerHTML = duoi;
    m.querySelector('[data-k=shift]').setAttribute('aria-pressed', shift);
    m.querySelector('[data-k=alpha]').setAttribute('aria-pressed', alpha);
    const tro = o.querySelector('.mt-tro');
    if (!tro) { o.scrollLeft = 0; return; }
    const r = tro.getBoundingClientRect(), p = o.getBoundingClientRect();
    if (r.right > p.right - 8) o.scrollLeft += r.right - p.right + 20; else if (r.left < p.left + 8) o.scrollLeft -= p.left + 20 - r.left;
  }

  /* ---- Bàn phím trên màn hình: [mã, mặt phím, chữ SHIFT, chữ ALPHA, nhãn đọc] ---- */
  const O = '<i class="mt-o"></i>';
  const HANG_TREN = [
    ['shift', 'SHIFT'], ['alpha', 'ALPHA'], ['pad'], ['menu', 'MENU'], ['on', 'ON'],
    ['optn', 'OPTN'], ['calc', 'CALC'], ['int', '∫dx'], ['x', '<em>x</em>'],
    ['frac', ps(O, O), `${O}${ps(O, O)}`, '', 'Fraction'], ['sqrt', `√${O}`, '∛', '', 'Square root'], ['sq', '<em>x</em><sup>2</sup>', 'x³', '', 'Square'], ['pow', `<em>x</em><sup>${O}</sup>`, `ⁿ√`, '', 'Power'], ['log', 'log', '10ˣ'], ['ln', 'ln', 'eˣ'],
    ['neg', '(−)', '', 'A', 'Negative'], ['dms', '°′″', 'FACT', 'B', 'Degrees, minutes, seconds'], ['inv', '<em>x</em><sup>−1</sup>', 'x!', 'C', 'Reciprocal'], ['sin', 'sin', 'sin⁻¹', 'D'], ['cos', 'cos', 'cos⁻¹', 'E'], ['tan', 'tan', 'tan⁻¹', 'F'],
    ['sto', 'STO', 'RECALL'], ['eng', 'ENG'], ['lp', '(', 'Abs'], ['rp', ')', ',', 'x'], ['sd', 'S⇔D', 'a b/c', 'y'], ['mplus', 'M+', 'M−', 'M']];
  const HANG_SO = [['7'], ['8'], ['9'], ['del', 'DEL'], ['ac', 'AC'], ['4'], ['5'], ['6'], ['mul', '×', '', 'GCD'], ['div', '÷', '', 'LCM'], ['1'], ['2'], ['3'], ['add', '+'], ['sub', '−'],
    ['0'], ['dot', '•', '', '', 'Decimal point'], ['exp', '×10<sup>x</sup>', 'π', 'e'], ['ans', 'Ans', '%'], ['eq', '=', '≈']];
  const phim = ([k, mat = k, s = '', a = '', nhan]) => k === 'pad'
    ? `<div class="mt-pad">${[['up', '▲', 'Up'], ['left', '◀', 'Left'], ['right', '▶', 'Right'], ['down', '▼', 'Down']].map(([x, t, n]) => `<button type="button" data-k="${x}" aria-label="${n}">${t}</button>`).join('')}</div>`
    : `<button type="button" class="mt-p mt-${k}" data-k="${k}"${nhan ? ` aria-label="${nhan}"` : ''}>${s || a ? `<small aria-hidden="true"><i>${s}</i><u>${a}</u></small>` : ''}<span><b>${mat}</b></span></button>`;

  const PHIM_GO = { '.': 'dot', ',': 'dot', '+': 'add', '-': 'sub', '*': 'mul', ':': 'div', '/': 'frac', '(': 'lp', ')': 'rp', '^': 'pow', x: 'x', s: 'sqrt', Enter: 'eq', '=': 'eq', Backspace: 'del', Delete: 'ac', Escape: 'ac', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };

  /* ---- Ô máy tính trên trang ---- */
  const TRANG = ['hoc', 'bt', 'exam', 'kttx'];
  let trangNay = '';
  const chon = () => { try { return localStorage.getItem('hh7.mt.mo'); } catch { return null; } };
  const nho = v => { try { localStorage.setItem('hh7.mt.mo', v); } catch { /* trình duyệt chặn */ } };
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M8 6h8M8.5 11h.01M12 11h.01M15.500 11h.01M8.500 14.500h.01M12 14.500h.01M15.500 14.500h.01M8.500 18h.01M12 18h.01M15.500 18h.01"/></svg>';
  function dungKhung() {
    if (document.getElementById('mt')) return;
    const nut = document.createElement('button');
    nut.type = 'button'; nut.id = 'mt-nut'; nut.hidden = true; nut.innerHTML = `${ICON}<span>Calculator</span>`;
    const m = document.createElement('section');
    m.id = 'mt'; m.hidden = true; m.tabIndex = 0; m.setAttribute('aria-label', 'Calculator');
    m.innerHTML = `<header><b>fx-580VN</b><small>simulation</small><button type="button" data-dong aria-label="Close calculator">×</button></header>
      <div class="mt-lcd"><div class="mt-tt"></div><div class="mt-bt"></div><div class="mt-kq" role="status"></div></div>
      <div class="mt-tren">${HANG_TREN.map(phim).join('')}</div><div class="mt-so">${HANG_SO.map(phim).join('')}</div>`;
    document.body.append(nut, m);
    nut.onclick = () => { nho('1'); hienThi(); m.focus({ preventScroll: true }); };
    m.addEventListener('click', e => {
      if (e.target.closest('[data-dong]')) { nho('0'); hienThi(); document.getElementById('mt-nut').focus({ preventScroll: true }); return; }
      const k = e.target.closest('[data-k]')?.dataset.k;
      if (k) bam(k);
    });
    m.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = /^[0-9]$/.test(e.key) ? e.key : PHIM_GO[e.key];
      if (!k && e.key !== '%') return;
      e.preventDefault(); e.stopPropagation();
      if (e.key === '%') { shift = true; alpha = false; bam('ans'); } else { shift = alpha = false; bam(k); }
    });
    /* Kéo thanh tiêu đề để dời máy sang chỗ khác (màn hình rộng). */
    m.querySelector('header').addEventListener('pointerdown', e => {
      if (e.target.closest('button') || innerWidth < 1000) return;
      const r = m.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      const keo = ev => { m.style.left = `${Math.max(0, Math.min(ev.clientX - dx, innerWidth - r.width))}px`; m.style.top = `${Math.max(0, Math.min(ev.clientY - dy, innerHeight - 60))}px`; m.style.right = 'auto'; m.classList.add('doi-cho'); xepCho(); };
      const tha = () => { removeEventListener('pointermove', keo); removeEventListener('pointerup', tha); };
      addEventListener('pointermove', keo); addEventListener('pointerup', tha);
      e.preventDefault();
    });
    addEventListener('resize', () => { if (innerWidth < 1000) { m.style.left = m.style.top = m.style.right = ''; m.classList.remove('doi-cho'); } xepCho(); });
  }
  /* Chừa chỗ cho máy để không che đề bài: màn rộng chừa bên phải, màn hẹp chừa phía dưới. */
  function xepCho() {
    const m = document.getElementById('mt'), mo = m && !m.hidden, rong = innerWidth >= 1000 || (innerHeight <= 500 && innerWidth > innerHeight);
    if (mo && !m.classList.contains('doi-cho')) { // đặt máy dưới thanh đầu trang để không che menu
      const duoi = rong && innerHeight >= 700 ? (document.getElementById('top')?.offsetHeight || 0) + 8 : 0;
      m.style.top = duoi > 72 ? `${duoi}px` : '';
      m.style.maxHeight = duoi > 72 ? `calc(100dvh - ${duoi + 10}px)` : '';
    }
    document.body.classList.toggle('mt-ben', !!mo && rong && !m.classList.contains('doi-cho'));
    document.body.classList.toggle('mt-duoi', !!mo && !rong);
    document.body.classList.toggle('mt-co-nut', !!m && !document.getElementById('mt-nut').hidden);
    if (mo) document.body.style.setProperty('--mt-cao', `${m.offsetHeight}px`);
  }
  function hienThi() {
    dungKhung();
    const co = TRANG.includes(trangNay), luaChon = chon();
    /* Chưa chọn gì thì màn rộng đang ở trang Bài tập tự hiện máy bên cạnh. */
    const mo = co && (luaChon === '1' || (luaChon === null && trangNay === 'bt' && innerWidth >= 1200));
    document.getElementById('mt').hidden = !mo;
    document.getElementById('mt-nut').hidden = !co || mo;
    if (mo) ve();
    xepCho();
  }
  const trang = v => { trangNay = v; hienThi(); };

  return { trang, bam: k => { dungKhung(); bam(k); } };
})();
