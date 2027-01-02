/* Tài khoản do thầy cô cấp, kiểm tra bằng Google Firebase (Authentication và Cloud Firestore), gọi thẳng qua REST.
   Chỉ chạy khi cau-hinh.js có HH7_FIREBASE. Tệp này không có chữ hiển thị; lỗi trả về dạng mã. */
const TaiKhoan = (() => {
  const cf = typeof HH7_FIREBASE === 'object' && HH7_FIREBASE && HH7_FIREBASE.apiKey && HH7_FIREBASE.projectId ? HH7_FIREBASE : null;
  const on = !!cf && !window.claude; // trang claude.ai không cho gọi ra ngoài
  const DUOI = '@hs.mathverse7.example.com'; // tên miền dành riêng: không ai nhận được thư gửi tới đây
  const KHAC_LOP = 'KHÁC'; // người không học lớp nào (đặt ở đây để bản tiếng Anh không dịch, mọi máy ghi giống nhau)
  const GOC = cf ? `projects/${cf.projectId}/databases/(default)/documents` : '';
  const KHO = `https://firestore.googleapis.com/v1/${GOC}`;

  async function goi(url, opt) {
    let r;
    try { r = await fetch(url, opt); } catch { throw new Error('mang'); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const loi = j.error || j[0]?.error || {}, m = String(loi.message || '').split(' ')[0]; throw new Error(/^[A-Z_]{4,}$/.test(m) ? m : String(loi.status || r.status)); }
    return j;
  }
  const json = (than, them = {}) => ({ method: 'POST', headers: { 'Content-Type': 'application/json', ...them }, body: JSON.stringify(than) });
  const auth = (viec, than) => goi(`https://identitytoolkit.googleapis.com/v1/accounts:${viec}?key=${cf.apiKey}`, json(than));
  const dangNhap = (email, password) => auth('signInWithPassword', { email, password, returnSecureToken: true });
  const dau = t => ({ Authorization: `Bearer ${t}` });

  /* ---- Thẻ đăng nhập: lưu thẻ dài hạn, đổi ra thẻ ngắn hạn khi cần ---- */
  const doc = () => { try { return JSON.parse(localStorage.getItem('hh7.fb')) || {}; } catch { return {}; } };
  const luu = o => { try { localStorage.setItem('hh7.fb', JSON.stringify(o)); } catch { /* trình duyệt chặn */ } };
  const dem = new Map();
  const nho = (rt, idToken, giay) => dem.set(rt, { idToken, het: Date.now() + Number(giay || 3600) * 1000 });
  async function the(rt) {
    const c = dem.get(rt);
    if (c && c.het > Date.now() + 60000) return c.idToken;
    const j = await goi(`https://securetoken.googleapis.com/v1/token?key=${cf.apiKey}`, { method: 'POST', body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: rt }) });
    nho(rt, j.id_token, j.expires_in);
    return j.id_token;
  }

  /* ---- Dữ liệu Firestore ---- */
  const maHoa = v => typeof v === 'number' ? { integerValue: String(Math.round(v)) } : { stringValue: String(v) };
  const giai = f => f.stringValue ?? (f.integerValue !== undefined ? Number(f.integerValue) : f.doubleValue ?? f.booleanValue ?? f.timestampValue ?? f.bytesValue ?? (f.arrayValue ? (f.arrayValue.values || []).map(giai) : f.mapValue ? phang(f.mapValue) : null));
  const phang = d => Object.fromEntries(Object.entries(d.fields || {}).map(([k, v]) => [k, giai(v)]));
  const xem = async (duong, t) => phang(await goi(`${KHO}/${duong}`, { headers: dau(t) }));
  const ghi = (duong, o, t) => goi(`${KHO}/${duong}`, { ...json({ fields: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, maHoa(v)])) }, dau(t)), method: 'PATCH' });
  const huy = (duong, t) => goi(`${KHO}/${duong}`, { method: 'DELETE', headers: dau(t) });
  async function liet(cot, t) {
    const ra = [];
    let trang = '';
    do {
      const j = await goi(`${KHO}/${cot}?pageSize=300${trang && `&pageToken=${encodeURIComponent(trang)}`}`, { headers: dau(t) });
      for (const d of j.documents || []) ra.push({ uid: d.name.split('/').pop(), ...phang(d), taoLuc: d.createTime });
      trang = j.nextPageToken || '';
    } while (trang);
    return ra;
  }

  /* Hai người tự đăng ký trùng cả họ tên lẫn lớp: người đăng ký sau được ghi kèm tên đăng nhập, để thống kê không gộp nhầm.
     (Trùng với tài khoản được cấp thì coi là cùng một em.) */
  function datTen(ds) {
    const co = new Set();
    for (const u of ds.filter(x => x.tu).sort((a, b) => String(a.taoLuc).localeCompare(String(b.taoLuc)))) {
      const k = `${u.name}|${u.cls}`.normalize('NFC').toLocaleLowerCase('vi'), duoi = ` (${u.code})`;
      if (co.has(k)) u.name = u.name.slice(0, 50 - duoi.length) + duoi;
      co.add(k);
    }
    return ds;
  }

  /* ---- Học sinh ---- */
  async function vaoHocSinh(tk, password) {
    const j = await dangNhap(tk + DUOI, password);
    nho(j.refreshToken, j.idToken, j.expiresIn);
    const hs = await xem(`users/${j.localId}`, j.idToken);
    return { uid: j.localId, rt: j.refreshToken, name: hs.name, cls: hs.cls, code: hs.code };
  }
  /* Tự đăng ký: tạo tài khoản, rồi ghi một lượt cả hồ sơ lẫn mật khẩu (chỉ giáo viên đọc được).
     Không ghi được (giáo viên chưa mở) thì bỏ tài khoản vừa tạo, để tên đăng nhập không bị giữ. */
  async function dangKy({ tk, password, name, cls }) {
    const j = await auth('signUp', { email: tk + DUOI, password, returnSecureToken: true });
    const lop = cls || KHAC_LOP;
    const moi = (duong, o) => ({ update: { name: `${GOC}/${duong}`, fields: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, maHoa(v)])) }, currentDocument: { exists: false } });
    try {
      await goi(`${KHO}:commit`, json({ writes: [moi(`users/${j.localId}`, { name, cls: lop, code: tk, tu: 1 }), moi(`matkhau/${j.localId}`, { code: tk, pw: password })] }, dau(j.idToken)));
    } catch (e) {
      await auth('delete', { idToken: j.idToken }).catch(() => {});
      throw e;
    }
    nho(j.refreshToken, j.idToken, j.expiresIn);
    return { uid: j.localId, rt: j.refreshToken, name, cls: lop, code: tk };
  }
  /* Giáo viên có đang cho tự đăng ký không: true, false, hoặc 'luat-cu' (chưa dán luật bảo mật mới). */
  async function dangKyMo() {
    try { return phang(await goi(`${KHO}/caidat/dangky?key=${cf.apiKey}`)).mo !== 0; }
    catch (e) { return e.message === 'PERMISSION_DENIED' ? 'luat-cu' : true; }
  }
  /* id: mã học sinh trên máy này. */
  const giu = (id, s) => { const o = doc(); (o.hs ||= {})[id] = { uid: s.uid, rt: s.rt }; luu(o); };
  const bo = id => { const o = doc(); if (id === undefined) delete o.gv; else if (o.hs) delete o.hs[id]; luu(o); };
  const cua = id => doc().hs?.[id];
  const cacEm = () => Object.keys(doc().hs || {});
  /* Ghi thêm việc đã làm vào nhật kí theo tháng. Gửi trùng không nhân đôi (Google chỉ thêm phần chưa có). */
  async function gui(id, viec, keepalive) {
    const s = cua(id);
    if (!s) return false;
    const thang = new Map();
    for (const e of viec) { const m = new Date(e[0]).toISOString().slice(0, 7); if (!thang.has(m)) thang.set(m, []); thang.get(m).push(JSON.stringify(e)); }
    const writes = [...thang].map(([m, ds]) => ({
      update: { name: `${GOC}/nhatki/${s.uid}_${m}`, fields: { uid: maHoa(s.uid), thang: maHoa(m) } }, updateMask: { fieldPaths: ['uid', 'thang'] },
      updateTransforms: [{ fieldPath: 'e', appendMissingElements: { values: ds.map(maHoa) } }, { fieldPath: 'luc', setToServerValue: 'REQUEST_TIME' }],
    }));
    await goi(`${KHO}:commit`, { ...json({ writes }, dau(await the(s.rt))), keepalive });
    return true;
  }

  /* ---- Giáo viên ---- */
  async function vaoGiaoVien(email, password) {
    const j = await dangNhap(email, password);
    /* Chỉ giáo viên (theo luật bảo mật) mới đọc được danh sách hồ sơ. */
    await goi(`${KHO}/users?pageSize=1`, { headers: dau(j.idToken) });
    nho(j.refreshToken, j.idToken, j.expiresIn);
    const o = doc(); o.gv = { uid: j.localId, rt: j.refreshToken }; luu(o);
  }
  const theGV = () => { const g = doc().gv; return g ? the(g.rt) : Promise.reject(new Error('chua-dang-nhap')); };
  const quenMatKhau = email => auth('sendOobCode', { requestType: 'PASSWORD_RESET', email });

  /* Mật khẩu ngắn, dễ gõ: bỏ các kí tự hay nhầm (i, l, o, 0, 1). */
  const CHU = 'abcdefghjkmnpqrstuvwxyz23456789';
  const matKhauMoi = () => Array.from(crypto.getRandomValues(new Uint32Array(6)), x => CHU[x % CHU.length]).join('');
  const goiMa = cls => cls.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[^a-z0-9]/g, '');

  async function danhSach() {
    const t = await theGV(), [hs, mk] = await Promise.all([liet('users', t), liet('matkhau', t)]);
    const pw = new Map(mk.map(x => [x.uid, x.pw]));
    return datTen(hs.map(u => ({ ...u, cls: Auth.lop(u.cls) }))).map(u => ({ uid: u.uid, name: u.name, cls: u.cls, code: u.code, tu: u.tu, pw: pw.get(u.uid) || '' }));
  }
  /* ds: [[tên, lớp]]; khoa(tên, lớp) cho biết hai dòng có phải cùng một em. */
  async function taoTaiKhoan(ds, khoa, tienDo) {
    const co = await danhSach(), daCo = new Set(co.filter(u => !u.tu).map(u => khoa(u.name, u.cls))), maDung = new Set(co.map(u => u.code));
    let tao = 0, boQua = 0;
    try {
      for (const [name, cls] of ds) {
        if (daCo.has(khoa(name, cls))) { boQua++; continue; }
        const pw = matKhauMoi();
        let so = 1, code, j;
        for (;; so++) {
          code = `${goiMa(cls)}${String(so).padStart(2, '0')}`;
          if (maDung.has(code)) continue;
          try { j = await auth('signUp', { email: code + DUOI, password: pw, returnSecureToken: true }); break; }
          catch (e) { if (e.message !== 'EMAIL_EXISTS') throw e; maDung.add(code); }
        }
        maDung.add(code);
        const t = await theGV();
        await ghi(`matkhau/${j.localId}`, { code, pw }, t);
        await ghi(`users/${j.localId}`, { name, cls, code }, t);
        daCo.add(khoa(name, cls)); tienDo?.(++tao);
      }
    } catch (e) { throw Object.assign(e, { tao, boQua }); }
    finally { hoSo = null; }
    return { tao, boQua };
  }
  /* Đổi mật khẩu: đăng nhập bằng mật khẩu đang dùng rồi đặt mật khẩu mới. */
  async function datLaiMatKhau(acc) {
    const j = await dangNhap(acc.code + DUOI, acc.pw), pw = matKhauMoi();
    await auth('update', { idToken: j.idToken, password: pw, returnSecureToken: true });
    await ghi(`matkhau/${acc.uid}`, { code: acc.code, pw }, await theGV());
    return pw;
  }
  /* Xoá hồ sơ: tài khoản không đăng nhập vào học được nữa. */
  async function xoaTaiKhoan(uid) {
    const t = await theGV();
    await huy(`users/${uid}`, t);
    await huy(`matkhau/${uid}`, t);
    hoSo = null;
  }

  /* Phần nhật kí mới hơn mốc (mốc theo giờ máy chủ Google). */
  async function nhatKiMoi(tu) {
    const ra = [];
    for (;;) {
      const j = await goi(`${KHO}:runQuery`, json({ structuredQuery: { from: [{ collectionId: 'nhatki' }], where: { fieldFilter: { field: { fieldPath: 'luc' }, op: 'GREATER_THAN', value: { timestampValue: tu } } },
        orderBy: [{ field: { fieldPath: 'luc' }, direction: 'ASCENDING' }], limit: 300 } }, dau(await theGV())));
      const ds = j.filter(x => x.document).map(x => phang(x.document));
      ra.push(...ds);
      if (ds.length < 300) return ra;
      tu = ds.at(-1).luc;
    }
  }
  const batDangKy = async mo => ghi('caidat/dangky', { mo: mo ? 1 : 0 }, await theGV());

  /* ---- Đề kiểm tra, bài nộp, điểm chấm và tệp thầy cô gửi ----
     de: đề (không có đáp án); dapan: đáp án, chỉ giáo viên đọc; nop: bài học sinh nộp, mỗi em một bản cho mỗi bài;
     cham: điểm và lời sửa của giáo viên; dinhkem: tệp gắn với bài học, bài tập;
     tep: nội dung tệp, cắt thành các phần dưới 1 MB; ai được xem: '*' (mọi tài khoản) hoặc mã của một học sinh. */
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
  const mh = v => v === null || v === undefined ? { nullValue: null }
    : typeof v === 'boolean' ? { booleanValue: v }
    : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v })
    : v instanceof Uint8Array ? { bytesValue: b64(v) }
    : Array.isArray(v) ? { arrayValue: { values: v.map(mh) } }
    : typeof v === 'object' ? { mapValue: { fields: truong(v) } }
    : { stringValue: String(v) };
  const truong = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => [k, mh(v)]));
  const theAi = ai => ai === 'gv' ? theGV() : cua(ai) ? the(cua(ai).rt) : Promise.reject(new Error('chua-dang-nhap'));
  const uidCua = ai => ai === 'gv' ? doc().gv?.uid : cua(ai)?.uid;
  const datGhi = (duong, o) => ({ update: { name: `${GOC}/${duong}`, fields: truong(o) } });
  const datXoa = duong => ({ delete: `${GOC}/${duong}` });
  const gioMay = [{ fieldPath: 'luc', setToServerValue: 'REQUEST_TIME' }];
  async function ghiNhieu(ai, writes) {
    const t = dau(await theAi(ai));
    for (let i = 0; i < writes.length; i += 400) await goi(`${KHO}:commit`, json({ writes: writes.slice(i, i + 400) }, t));
  }
  /* loc: [tên trường, phép so, giá trị]. Chỉ lọc một trường để không phải tạo chỉ mục riêng. */
  async function tim(ai, cot, loc) {
    const q = { from: [{ collectionId: cot }] };
    if (loc) q.where = { fieldFilter: { field: { fieldPath: loc[0] }, op: loc[1], value: mh(loc[2]) } };
    const j = await goi(`${KHO}:runQuery`, json({ structuredQuery: q }, dau(await theAi(ai))));
    return j.filter(x => x.document).map(x => ({ ...phang(x.document), _id: x.document.name.split('/').pop() }));
  }
  const mot = async (ai, duong) => { try { return await xem(duong, await theAi(ai)); } catch (e) { if (e.message === 'NOT_FOUND') return null; throw e; } };

  const dsDe = ai => tim(ai, 'de', ai === 'gv' ? null : ['cong', 'EQUAL', true]).then(ds => ds.map(d => d.lop ? { ...d, lop: Auth.lop(d.lop) } : d));
  const dapAn = id => mot('gv', `dapan/${id}`);
  const luuDe = (id, de, da) => ghiNhieu('gv', [datGhi(`de/${id}`, de), ...(da ? [datGhi(`dapan/${id}`, da)] : [])]);
  const datCong = (id, cong) => ghiNhieu('gv', [{ update: { name: `${GOC}/de/${id}`, fields: { cong: mh(cong) } }, updateMask: { fieldPaths: ['cong'] } }]);
  const cacPhan = m => Array.from({ length: m.so }, (_, i) => datXoa(`tep/${m.id}_${i}`));
  /* nop: tên các bài nộp của đề; tep: các tệp của đề và của bài chấm. */
  const xoaDe = (id, nop = [], tep = []) => ghiNhieu('gv', [...nop.flatMap(n => [datXoa(`nop/${n}`), datXoa(`cham/${n}`)]), ...tep.flatMap(cacPhan), datXoa(`dapan/${id}`), datXoa(`de/${id}`)]);

  /* Giáo viên lọc tuỳ ý; học sinh chỉ lấy được bài của mình. */
  const cuaToi = (ai, loc) => ai === 'gv' ? loc : ['uid', 'EQUAL', uidCua(ai) || ''];
  const baiNop = (ai, loc) => tim(ai, 'nop', cuaToi(ai, loc));
  const diemCham = (ai, loc) => tim(ai, 'cham', cuaToi(ai, loc));
  async function nopBai(ai, o) {
    const uid = uidCua(ai);
    if (!uid) throw new Error('chua-dang-nhap');
    const ten = `${uid}_${o.loai}_${o.id}`;
    await ghiNhieu(ai, [{ ...datGhi(`nop/${ten}`, { ...o, uid, cham: false }), updateTransforms: gioMay }]);
    return ten;
  }
  /* n: bài nộp. Ghi điểm rồi đánh dấu bài nộp là đã chấm. */
  const luuCham = (n, o) => ghiNhieu('gv', [
    { ...datGhi(`cham/${n._id}`, { ...o, uid: n.uid, loai: n.loai, id: n.id }), updateTransforms: gioMay },
    { update: { name: `${GOC}/nop/${n._id}`, fields: { cham: mh(true) } }, updateMask: { fieldPaths: ['cham'] }, currentDocument: { exists: true } },
  ]);
  const xoaNop = (ten, tep = []) => ghiNhieu('gv', [datXoa(`nop/${ten}`), datXoa(`cham/${ten}`), ...tep.flatMap(cacPhan)]);

  const dinhKem = ai => tim(ai, 'dinhkem');
  const luuDinhKem = (ten, tep) => ghiNhieu('gv', [tep.length ? datGhi(`dinhkem/${ten}`, { tep }) : datXoa(`dinhkem/${ten}`)]);
  const PHAN = 900000;
  /* u8: nội dung tệp; moTa: { id, ten, kieu }. Gửi từng phần, trả về mô tả đầy đủ. */
  async function taiLen(u8, moTa, ai) {
    const so = Math.max(1, Math.ceil(u8.length / PHAN));
    for (let i = 0; i < so; i++) await ghiNhieu('gv', [datGhi(`tep/${moTa.id}_${i}`, { ai, b: u8.subarray(i * PHAN, (i + 1) * PHAN) })]);
    return { ...moTa, kich: u8.length, so };
  }
  async function taiVe(aiXem, moTa) {
    const t = await theAi(aiXem);
    const phan = await Promise.all(Array.from({ length: moTa.so }, (_, i) => xem(`tep/${moTa.id}_${i}`, t)));
    return phan.map(p => Uint8Array.from(atob(p.b), c => c.charCodeAt(0)));
  }
  const xoaTep = moTa => ghiNhieu('gv', cacPhan(moTa));

  let hoSo = null;
  const MOC = 'hh7.may.fbtu';
  const quenMoc = () => { try { localStorage.removeItem(MOC); } catch { /* trình duyệt chặn */ } hoSo = null; };
  /* Lấy hồ sơ và phần nhật kí mới; give(tên, lớp, việc) cho từng tài liệu. */
  async function keo(all, give) {
    if (all) quenMoc();
    if (!hoSo) hoSo = datTen(await liet('users', await theGV()));
    let tu = '1970-01-01T00:00:00Z';
    try { tu = localStorage.getItem(MOC) || tu; } catch { /* trình duyệt chặn */ }
    const ds = await nhatKiMoi(tu);
    if (ds.some(d => !hoSo.some(u => u.uid === d.uid))) hoSo = datTen(await liet('users', await theGV()));
    const theoUid = new Map(hoSo.map(u => [u.uid, u]));
    let so = 0;
    for (const d of ds) {
      const u = theoUid.get(d.uid);
      if (!u) continue;
      const viec = (d.e || []).map(s => { try { return JSON.parse(s); } catch { return null; } }).filter(Array.isArray);
      give(u.name, u.cls, viec); so++;
    }
    if (ds.length) { try { localStorage.setItem(MOC, ds.at(-1).luc); } catch { /* trình duyệt chặn */ } }
    return { so, hoSo };
  }

  return { on, dsDe, dapAn, luuDe, datCong, xoaDe, baiNop, diemCham, nopBai, luuCham, xoaNop, dinhKem, luuDinhKem, taiLen, taiVe, xoaTep, vaoHocSinh, dangKy, dangKyMo, batDangKy, giu, bo, cua, cacEm, gui, vaoGiaoVien, quenMatKhau, danhSach, taoTaiKhoan, datLaiMatKhau, xoaTaiKhoan, keo, quenMoc };
})();
