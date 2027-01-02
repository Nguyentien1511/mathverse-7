/* Tệp sinh tự động bởi i18n/build.mjs từ js/nop-bai.js – đừng sửa trực tiếp. */
/* Nộp bài, chấm và sửa bài, tệp thầy cô gửi ở trang Bài tập, Bài học. Chỉ chạy khi đã bật tài khoản (Firebase).
   Phần dùng chung với Kiểm tra thường xuyên (kiem-tra.js) cũng nằm ở đây. */
const NopBai = (() => {
  const esc = Auth.esc, rich = s => M.html(s);
  const T = {
    mang: 'Could not connect. Check the network and try again.',
    quyen: 'Not available yet: paste the new security rules into Firebase.',
    phien: 'Your session has expired. Sign out and sign in again.',
    het: 'Google’s free daily limit has been reached. Try again tomorrow.',
    khac: 'Could not do that ({m}).',
    dangTai: 'Loading…', dangNop: 'Submitting…', dangLuu: 'Saving…', dangTaiLen: 'Uploading {ten}…', daTaiLen: 'Uploaded.',
    tepTo: '{ten}: the file is larger than 5 MB.', tepLoai: '{ten}: this file type is not supported.',
    taiLen: 'Upload files', xem: 'View', xoa: 'Delete', xoaChac: 'Press again to delete', moTab: 'Open', taiVe: 'Download',
    taiLieu: 'Materials from your teacher', chuaCoTep: 'No files yet. You can upload worksheets or revision notes here.', tepThayGui: 'Files from your teacher for this exercise', dinhTep: 'Attach files to this exercise',
    nop: 'Submit to teacher', nopLai: 'Submit the revised work', chuaGo: 'Type your work in the box above, then submit.',
    choThay: 'Submitted {g} · waiting to be marked', choLai: 'Resubmitted {g} · waiting to be marked again', daCham: 'Marked · submitted {g}',
    thayCham: 'Teacher’s mark: {d}/10', nhanXet: 'Comment', baiSua: 'Teacher’s correction', baiDaNop: 'Show what you submitted',
    chamBai: 'Mark: {n} submitted, {c} to mark', chuaCoBai: 'No submissions yet',
    nopLuc: 'submitted {g}', diemX: '{d} points', choCham: 'To mark', diem10: 'Mark (out of 10)', suaBai: 'Correct the work',
    dinhBaiCham: 'Attach marked files', choGui: 'Sent when you save', luuTra: 'Save and return', choLamLai: 'Allow a redo', lamLaiChac: 'Press again to delete the submission',
    nhapDiem: 'Enter a mark from 0 to 10.', daTra: 'Returned to the student.', daXoaBai: 'Submission deleted. The student can redo and resubmit it.'
  };
  const f = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const loi = e => ({ mang: T.mang, PERMISSION_DENIED: T.quyen, 'chua-dang-nhap': T.phien, INVALID_REFRESH_TOKEN: T.phien, TOKEN_EXPIRED: T.phien, USER_NOT_FOUND: T.phien, RESOURCE_EXHAUSTED: T.het })[e?.message] || f(T.khac, { m: e?.message });
  const on = () => typeof TaiKhoan !== 'undefined' && TaiKhoan.on;
  /* Ai đang dùng: 'gv', mã học sinh trên máy này, hoặc null. */
  const nguoi = () => { const u = Auth.user(); return u?.role === 'gv' ? 'gv' : u?.role === 'hs' ? u.id : null; };
  const so = x => (Math.round(x * 100) / 100).toLocaleString('en-GB');
  const docSo = s => { const v = String(s ?? '').trim().replace(',', '.'); return v && isFinite(v) ? Math.round(v * 100) / 100 : null; };
  const gio = t => t ? new Date(t).toLocaleString('en-GB', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '';
  const kich = n => n >= 1048576 ? `${so(n / 1048576)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
  const chuanLop = s => String(s || '').normalize('NFC').toLocaleUpperCase('vi').replace(/\s+/g, '');
  const maKhoa = k => String(k).replace(/\//g, '-');
  const maMoi = () => Date.now().toString(36) + Array.from(crypto.getRandomValues(new Uint8Array(6)), x => (x % 36).toString(36)).join('');
  const rong = d => !d?.length || d.every(x => typeof x === 'string' && !x.trim());
  /* Việc xoá phải bấm hai lần. */
  function bamHaiLan(b, chu) {
    if (b.dataset.chac) return true;
    const cu = b.textContent;
    b.dataset.chac = 1; b.textContent = chu;
    setTimeout(() => { delete b.dataset.chac; b.textContent = cu; }, 5000);
    return false;
  }

  /* ---- Tệp ---- */
  const KIEU = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', txt: 'text/plain' };
  const NHAN = Object.keys(KIEU).map(k => `.${k}`).join(',');
  const TOI_DA = 5 * 1048576;
  const laAnh = m => /^image\//.test(m.kieu);
  /* Ảnh chụp từ điện thoại được thu nhỏ trước khi gửi. */
  async function thuNho(file) {
    const url = URL.createObjectURL(file);
    try {
      const anh = await new Promise((ok, hong) => { const i = new Image(); i.onload = () => ok(i); i.onerror = hong; i.src = url; });
      const k = Math.min(1, 1800 / Math.max(anh.width, anh.height)), c = document.createElement('canvas');
      c.width = Math.round(anh.width * k); c.height = Math.round(anh.height * k);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(anh, 0, 0, c.width, c.height);
      return await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.82));
    } finally { URL.revokeObjectURL(url); }
  }
  async function chuanBi(file) {
    let ten = file.name.slice(-80), kieu = KIEU[(/\.([a-z0-9]+)$/i.exec(ten)?.[1] || '').toLowerCase()], blob = file;
    if (!kieu) throw new Error('loai');
    if (/^image\/(jpeg|png|webp)$/.test(kieu) && file.size > 600 * 1024) {
      const nho = await thuNho(file).catch(() => null);
      if (nho && nho.size < file.size) { blob = nho; kieu = 'image/jpeg'; ten = ten.replace(/\.[a-z]+$/i, '.jpg'); }
    }
    if (blob.size > TOI_DA) throw new Error('to');
    return { moTa: { id: maMoi(), ten, kieu }, u8: new Uint8Array(await blob.arrayBuffer()) };
  }
  /* Tải các tệp đã chọn lên; ai: '*' hoặc mã học sinh được xem. */
  async function taiLenNhieu(files, ai, bao) {
    const ra = [], hong = [];
    for (const file of files) {
      try {
        bao?.(f(T.dangTaiLen, { ten: file.name }));
        const { moTa, u8 } = await chuanBi(file);
        ra.push(await TaiKhoan.taiLen(u8, moTa, ai));
      } catch (e) { hong.push(e.message === 'to' ? f(T.tepTo, { ten: file.name }) : e.message === 'loai' ? f(T.tepLoai, { ten: file.name }) : `${file.name}: ${loi(e)}`); }
    }
    return { ra, hong: hong.join(' ') };
  }
  const TEP = new Map(), URLS = new Map();
  const dsTep = (ds, choXoa) => ds?.length ? `<ul class="tp-ds">${ds.map(m => { TEP.set(m.id, m); return `<li class="tp" data-tep="${esc(m.id)}"><span class="tp-ten">${laAnh(m) ? '🖼️' : '📄'} ${esc(m.ten)}</span><small>${kich(m.kich)}</small><button type="button" data-tp="xem">${T.xem}</button>${choXoa ? `<button type="button" data-tp="xoa">${T.xoa}</button>` : ''}<div class="tp-ra"></div></li>`; }).join('')}</ul>` : '';
  const nutTai = chu => `<label class="tp-them"><span>📎 ${chu}</span><input type="file" multiple accept="${NHAN}"></label>`;
  async function moTep(li) {
    const m = TEP.get(li.dataset.tep), ra = li.querySelector('.tp-ra');
    if (ra.childElementCount) { ra.innerHTML = ''; return; }
    ra.textContent = T.dangTai;
    try {
      if (!URLS.has(m.id)) URLS.set(m.id, URL.createObjectURL(new Blob(await TaiKhoan.taiVe(nguoi(), m), { type: m.kieu === 'text/plain' ? 'text/plain;charset=utf-8' : m.kieu })));
      const url = URLS.get(m.id), xemDuoc = laAnh(m) || m.kieu === 'application/pdf' || m.kieu === 'text/plain';
      ra.innerHTML = `${laAnh(m) ? `<img src="${url}" alt="${esc(m.ten)}">` : ''}<p>${xemDuoc ? `<a href="${url}" target="_blank" rel="noopener">${T.moTab}</a>` : ''}<a href="${url}" download="${esc(m.ten)}">${T.taiVe}</a></p>`;
    } catch (e) { ra.textContent = loi(e); }
  }
  const daGanTep = new WeakSet();
  function ganTep(c) {
    if (daGanTep.has(c)) return;
    daGanTep.add(c);
    c.addEventListener('click', e => { const b = e.target.closest('[data-tp="xem"]'); if (b) moTep(b.closest('.tp')); });
  }

  /* ---- Chấm một bài tập đã nộp ---- */
  function taoCham(n, cu, sau) {
    const el = document.createElement('div');
    el.className = 'ch';
    let tep = [...(cu?.tep || [])], bo = [], moi = [];
    const bao = s => { const x = el.querySelector('.ch-tt'); if (x) x.textContent = s; };
    const ve = () => {
      el.innerHTML = `${BaiLam.ve(n.nd)}
        <label class="ch-diem">${T.diem10} <input type="text" inputmode="decimal" size="5" value="${cu ? so(cu.diem) : ''}"></label>
        <label class="ch-nx">${T.nhanXet}<textarea rows="2">${esc(cu?.nx || '')}</textarea></label>
        <div class="ch-sua">${cu?.sua?.length ? BaiLam.khung(`sua:${n._id}`, true, n.ten, { dau: T.baiSua, init: cu.sua }) : `<button type="button" data-ch="sua">✏️ ${T.suaBai}</button>`}</div>
        <div class="ch-tep">${dsTep(tep, true)}<ul class="tp-cho"></ul>${nutTai(T.dinhBaiCham)}</div>
        <div class="kt-nut"><button type="button" class="h-btn solid" data-ch="luu">${T.luuTra}</button><button type="button" data-ch="lamlai">${T.choLamLai}</button></div><p class="ch-tt" role="status"></p>`;
    };
    async function luu(nut) {
      const diem = docSo(el.querySelector('.ch-diem input').value);
      if (diem === null || diem < 0 || diem > 10) return bao(T.nhapDiem);
      BaiLam.dong();
      const hop = el.querySelector('.ch-sua .bl');
      let sua = cu?.sua || [];
      if (hop) { const v = BaiLam.noiDung(hop); sua = JSON.stringify(v) === JSON.stringify(n.nd) ? [] : v; } // chưa sửa gì thì không gửi bài sửa
      nut.disabled = true;
      try {
        const { ra, hong } = await taiLenNhieu(moi, n.uid, bao);
        tep.push(...ra); moi = [];
        bao(T.dangLuu);
        const kq = { diem, nx: el.querySelector('.ch-nx textarea').value.trim(), sua, tep };
        await TaiKhoan.luuCham(n, kq);
        for (const m of bo) await TaiKhoan.xoaTep(m);
        bo = [];
        BaiLam.xoaNhap(`sua:${n._id}`);
        n.cham = true; cu = kq;
        ve(); bao(hong ? `${T.daTra} ${hong}` : T.daTra);
        sau?.(kq);
      } catch (e) { bao(loi(e)); nut.disabled = false; }
    }
    el.addEventListener('click', async e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.tp === 'xoa') {
        e.stopPropagation();
        if (!bamHaiLan(b, T.xoaChac)) return;
        const li = b.closest('.tp'), i = tep.findIndex(m => m.id === li.dataset.tep);
        if (i >= 0) bo.push(...tep.splice(i, 1));
        li.remove();
      } else if (b.dataset.ch === 'sua') {
        el.querySelector('.ch-sua').innerHTML = BaiLam.khung(`sua:${n._id}`, true, n.ten, { dau: T.baiSua, init: n.nd });
      } else if (b.dataset.ch === 'luu') luu(b);
      else if (b.dataset.ch === 'lamlai') {
        if (!bamHaiLan(b, T.lamLaiChac)) return;
        try { await TaiKhoan.xoaNop(n._id, cu?.tep || []); el.innerHTML = `<p>${T.daXoaBai}</p>`; sau?.(null); } catch (err) { bao(loi(err)); }
      }
    });
    el.addEventListener('change', e => {
      if (e.target.type !== 'file') return;
      moi.push(...e.target.files); e.target.value = '';
      el.querySelector('.tp-cho').innerHTML = moi.map(x => `<li>📎 ${esc(x.name)} <small>${T.choGui}</small></li>`).join('');
    });
    ve();
    return el;
  }
  /* Một dòng trong danh sách chờ chấm: bấm mở mới tải điểm cũ và dựng khung chấm. */
  function mucCham(n, layCu, sau, them = '') {
    const d = document.createElement('details');
    d.className = 'ch-muc';
    const dau = c => `<b>${esc(n.ten)}</b> · ${esc(n.lop || '')}${them} · <small>${f(T.nopLuc, { g: gio(n.luc) })}</small> <span class="kt-the ${n.cham ? 'xong' : 'cho'}">${n.cham && c ? f(T.diemX, { d: so(c.diem) }) : T.choCham}</span>`;
    d.innerHTML = `<summary>${dau()}</summary>`;
    d.addEventListener('toggle', async () => {
      if (!d.open || d.dataset.tai) return;
      d.dataset.tai = 1;
      const cho = document.createElement('p'); cho.textContent = T.dangTai; d.append(cho);
      try {
        const cu = await layCu();
        cho.remove(); d.querySelector('summary').innerHTML = dau(cu);
        d.append(taoCham(n, cu, c => { d.querySelector('summary').innerHTML = dau(c); sau?.(c); }));
      } catch (e) { cho.textContent = loi(e); delete d.dataset.tai; }
    });
    return d;
  }

  /* ---- Trang Bài tập, Bài học ---- */
  let kho = null; // dữ liệu đã tải cho người đang đăng nhập
  function tai(ai, lai) {
    if (!lai && kho && kho.ai === ai && Date.now() - kho.luc < 60000) return kho.p;
    const p = (async () => {
      const [dk, nop, cham] = await Promise.all([TaiKhoan.dinhKem(ai), ai === 'gv' ? [] : TaiKhoan.baiNop(ai), ai === 'gv' ? [] : TaiKhoan.diemCham(ai)]);
      const theo = ds => new Map(ds.filter(x => x.loai === 'bt').map(x => [x.id, x]));
      return { dk: new Map(dk.map(x => [x._id, x.tep || []])), nop: theo(nop), cham: theo(cham) };
    })();
    kho = { ai, luc: Date.now(), p };
    p.catch(() => { kho = null; });
    return p;
  }
  async function nopCuaCacBai(ma) {
    const ra = [];
    for (let i = 0; i < ma.length; i += 30) ra.push(...await TaiKhoan.baiNop('gv', ['id', 'IN', ma.slice(i, i + 30)]));
    return ra;
  }
  const nutCham = ds => `<button type="button" data-nb="cham" ${ds.length ? '' : 'disabled'}>✍️ ${ds.length ? f(T.chamBai, { n: ds.length, c: ds.filter(x => !x.cham).length }) : T.chuaCoBai}</button>`;
  function hangGV(hop, du, nop) {
    const k = maKhoa(hop.dataset.bl), bai = hop.closest('article');
    bai.querySelectorAll('.nb.gv, .nb-ds').forEach(x => x.remove());
    const h = document.createElement('div');
    h.className = 'nb gv'; h.dataset.k = k;
    h.innerHTML = `<div class="kt-nut">${nutCham(nop.filter(n => n.id === k))}</div><div class="tl-bai" data-dk="${esc(k)}">${dsTep(du.dk.get(k), true)}${nutTai(T.dinhTep)}<p class="tl-tt" role="status"></p></div>`;
    hop.after(h);
  }
  const ketQua = c => `<div class="nb-kq"><p class="nb-diem">${f(T.thayCham, { d: so(c.diem) })}</p>${c.nx ? `<p><b>${T.nhanXet}:</b> ${rich(c.nx)}</p>` : ''}${c.sua?.length ? `<p><b>${T.baiSua}:</b></p>${BaiLam.ve(c.sua)}` : ''}${dsTep(c.tep)}</div>`;
  function hangHS(hop, du) {
    const k = maKhoa(hop.dataset.bl), bai = hop.closest('article'), n = du.nop.get(k), c = du.cham.get(k), tep = du.dk.get(k);
    bai.querySelector('.tl-bai')?.remove();
    if (tep?.length) { const d = document.createElement('div'); d.className = 'tl-bai'; d.innerHTML = `<p><b>📎 ${T.tepThayGui}</b></p>${dsTep(tep)}`; hop.before(d); }
    let h = hop.querySelector('.nb');
    if (!h) { h = document.createElement('div'); h.className = 'nb'; hop.querySelector('.bl-than').append(h); }
    h.dataset.k = k;
    h.innerHTML = `${c ? ketQua(c) : ''}
      <div class="kt-nut"><button type="button" data-nb="nop"${n ? '' : ' class="h-btn solid"'}>📤 ${n ? T.nopLai : T.nop}</button><span class="nb-tt" role="status">${n ? f(n.cham ? T.daCham : c ? T.choLai : T.choThay, { g: gio(n.luc) }) : ''}</span></div>
      ${n ? `<details class="nb-xem"><summary>${T.baiDaNop}</summary>${BaiLam.ve(n.nd)}</details>` : ''}`;
    if ((n || c) && hop.classList.contains('dong')) { hop.classList.remove('dong'); hop.querySelector('.bl-mo')?.remove(); }
  }
  function khungTaiLieu(trang, dau, ai, ma, du) {
    trang.querySelector('.tl-khung')?.remove();
    const ds = du.dk.get(ma) || [];
    if (ai !== 'gv' && !ds.length) return;
    const el = document.createElement('section');
    el.className = 'tl-khung'; el.dataset.dk = ma;
    el.innerHTML = `<h3>📎 ${T.taiLieu}</h3>${ds.length ? dsTep(ds, ai === 'gv') : `<p class="tl-trong">${T.chuaCoTep}</p>`}${ai === 'gv' ? `${nutTai(T.taiLen)}<p class="tl-tt" role="status"></p>` : ''}`;
    dau.before(el);
  }
  async function gan(trang) {
    const ai = on() ? nguoi() : null;
    if (!ai) return;
    const hop = [...trang.querySelectorAll('article.ex .bl[data-bl]')];
    if (!hop.length) return;
    nghe(trang);
    const muc = maKhoa(hop[0].dataset.bl.replace(/^m:/, '').split(':')[0]), dau = hop[0].closest('article');
    try {
      const du = await tai(ai);
      const nop = ai === 'gv' ? await nopCuaCacBai(hop.map(b => maKhoa(b.dataset.bl))) : null;
      if (!hop[0].isConnected) return; // đã chuyển sang trang khác
      khungTaiLieu(trang, dau, ai, muc, du);
      for (const h of hop) ai === 'gv' ? hangGV(h, du, nop) : hangHS(h, du);
    } catch (e) {
      /* Chưa cập nhật luật bảo mật thì học sinh dùng trang như cũ; còn lại báo lý do. */
      if ((ai !== 'gv' && e.message === 'PERMISSION_DENIED') || !hop[0].isConnected) return;
      trang.querySelector('.tl-khung')?.remove();
      const el = document.createElement('p'); el.className = 'tl-khung'; el.textContent = loi(e); dau.before(el);
    }
  }
  async function nop(b) {
    const h = b.closest('.nb'), hop = b.closest('.bl'), bai = b.closest('article'), tt = h.querySelector('.nb-tt'), u = Auth.user();
    BaiLam.dong();
    const nd = BaiLam.noiDung(hop);
    if (rong(nd)) { tt.textContent = T.chuaGo; return; }
    b.disabled = true; tt.textContent = T.dangNop;
    try {
      await TaiKhoan.nopBai(u.id, { loai: 'bt', id: h.dataset.k, ten: u.name, lop: u.cls, td: bai.querySelector('h2, h3')?.textContent || '', bai: document.querySelector('#page h1')?.textContent || '', nd });
      const du = await tai(u.id, true);
      if (h.isConnected) hangHS(hop, du);
    } catch (e) { tt.textContent = loi(e); b.disabled = false; }
  }
  async function moCham(b) {
    const h = b.closest('.nb'), bai = b.closest('article'), k = h.dataset.k;
    const cu = bai.querySelector('.nb-ds');
    if (cu) return cu.remove();
    const khu = document.createElement('div');
    khu.className = 'nb-ds'; khu.textContent = T.dangTai; h.after(khu);
    try {
      const [ds, cham] = await Promise.all([TaiKhoan.baiNop('gv', ['id', 'EQUAL', k]), TaiKhoan.diemCham('gv', ['id', 'EQUAL', k])]);
      const theo = new Map(cham.map(c => [c._id, c]));
      ds.sort((a, c) => a.cham - c.cham || String(a.lop).localeCompare(String(c.lop), 'vi') || String(a.ten).localeCompare(String(c.ten), 'vi'));
      khu.textContent = ds.length ? '' : T.chuaCoBai;
      for (const n of ds) khu.append(mucCham(n, async () => theo.get(n._id), kq => { if (kq === null) ds.splice(ds.indexOf(n), 1); else theo.set(n._id, kq); h.querySelector('.kt-nut').innerHTML = nutCham(ds); }));
      const dau = khu.querySelector('details');
      if (dau && !ds[0].cham) dau.open = true;
    } catch (e) { khu.textContent = loi(e); }
  }
  function veLaiTep(khu, ds) {
    khu.querySelector('.tp-ds, .tl-trong')?.remove();
    khu.querySelector('.tp-them').insertAdjacentHTML('beforebegin', dsTep(ds, true));
  }
  async function themDinhKem(o) {
    const khu = o.closest('[data-dk]'), ma = khu.dataset.dk, tt = khu.querySelector('.tl-tt'), files = [...o.files];
    o.value = '';
    try {
      const du = await tai('gv');
      const { ra, hong } = await taiLenNhieu(files, '*', s => { tt.textContent = s; });
      if (ra.length) {
        const ds = [...(du.dk.get(ma) || []), ...ra];
        await TaiKhoan.luuDinhKem(ma, ds);
        du.dk.set(ma, ds);
        veLaiTep(khu, ds);
      }
      tt.textContent = hong || (ra.length ? T.daTaiLen : '');
    } catch (e) { tt.textContent = loi(e); }
  }
  async function xoaDinhKem(b) {
    const khu = b.closest('[data-dk]');
    if (!khu || !bamHaiLan(b, T.xoaChac)) return;
    const li = b.closest('.tp'), ma = khu.dataset.dk, tt = khu.querySelector('.tl-tt');
    try {
      const du = await tai('gv'), tat = du.dk.get(ma) || [], m = tat.find(x => x.id === li.dataset.tep), con = tat.filter(x => x !== m);
      await TaiKhoan.luuDinhKem(ma, con);
      du.dk.set(ma, con);
      li.remove();
      if (m) await TaiKhoan.xoaTep(m);
    } catch (e) { tt.textContent = loi(e); }
  }
  const daNghe = new WeakSet();
  function nghe(trang) {
    if (daNghe.has(trang)) return;
    daNghe.add(trang);
    ganTep(trang);
    trang.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.nb === 'nop') nop(b);
      else if (b.dataset.nb === 'cham') moCham(b);
      else if (b.dataset.tp === 'xoa') xoaDinhKem(b);
    });
    trang.addEventListener('change', e => { if (e.target.type === 'file' && e.target.closest('[data-dk]')) themDinhKem(e.target); });
  }
  addEventListener('hh7:user', () => { kho = null; URLS.forEach(u => URL.revokeObjectURL(u)); URLS.clear(); });

  return { gan, on, nguoi, f, loi, so, docSo, gio, chuanLop, maMoi, rong, bamHaiLan, dsTep, nutTai, ganTep, taiLenNhieu, mucCham };
})();
