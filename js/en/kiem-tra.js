/* Tệp sinh tự động bởi i18n/build.mjs từ js/kiem-tra.js – đừng sửa trực tiếp. */
/* Kiểm tra thường xuyên: thầy cô soạn và giao đề (trắc nghiệm, tự luận, tệp đề), chấm và trả bài;
   học sinh làm bài, nộp và xem kết quả. Đáp án chỉ thầy cô đọc được cho đến khi trả bài. */
const KiemTra = (() => {
  const esc = Auth.esc, rich = s => M.html(s);
  const { on, nguoi, f, loi, so, docSo, gio, chuanLop, maMoi, rong, bamHaiLan, dsTep, nutTai, ganTep, taiLenNhieu, mucCham } = NopBai;
  const T = {
    tieuDe: 'Regular tests', nhanDau: 'Grade 7 Maths – Continuous assessment', moTa: 'Tests set by your teacher, with multiple-choice and written questions.',
    chiTrenLink: 'This section works only on the teaching link with student accounts turned on.', canDangNhap: 'Sign in to see the tests your teacher has set.', dangNhap: 'Sign in',
    xoaChac: 'Press again to delete', dangTai: 'Loading…', dangLuu: 'Saving…', thuLai: 'Try again', veDs: 'List', veBang: 'Class table',
    luatCu: 'This section needs the new security rules in Firebase.', moHuongDan: 'Open the guide', chuaMo: 'Your teacher has not opened this section yet.',
    taoDe: 'New test', suaDe: 'Edit test', deDaTao: 'Your tests', chuaCoDe: 'No tests yet. Press “New test” to start.', taiSoDiem: 'Download gradebook (Excel)', taiBangDiem: 'Download scores',
    btCho: 'Exercises to mark ({n})', hetBai: 'No exercises waiting to be marked.', moBaiTap: 'Open the exercise',
    banNhap: 'Draft', dangGiao: 'Open', hetHan: 'Closed',
    caLop: 'All classes', lopX: 'Class {l}', hanX: 'Due {g}', khongHan: 'No deadline', phutX: '{n} min', nTN: '{n} multiple-choice', nTL: '{n} written', nTep: '{n} files',
    chamN: 'Mark ({n} waiting)', xemBai: 'Submissions', giaoBai: 'Set for class', thuHoi: 'Withdraw', xoaDe: 'Delete test', xoaDeChac: 'Press again to delete the test and submissions',
    tenDe: 'Test name', viDuTen: 'E.g. 15-minute test – Lesson 8', lopGiao: 'Class (empty for all; several: 7A, 7B)', hanNop: 'Deadline (optional)', thoiGian: 'Time limit (minutes)', khongGioiHan: 'No limit',
    choXemDA: 'Show students the multiple-choice answers when returned', daCoNop: '{n} students have submitted, so the questions are locked. You can still change the name, class and deadline.',
    tepDe: 'Test files (PDF, Word, images; up to 5 MB each)', tepDeHS: 'Test files', taiTepDe: 'Upload test files', choGui: 'Uploaded when you save',
    phanTN: 'Multiple choice', ketTN: '{d}/{n} correct ({x}/{y} points)', diemCaPhan: 'Points for this part', phanTL: 'Written part', tongDiem: 'Test total:', chiaDeu: 'Split evenly to make 10',
    chuaCoCau: 'No questions yet.', xoaCau: 'Remove question', dapAnDung: 'Press a letter to change the correct answer.', trongTep: 'see the question in the test file',
    tuNganHang: 'From the question bank (20 per lesson)', chonBai: 'Lesson', soCau: 'How many', themNgau: 'Add at random', chonTung: 'Pick questions', themDaChon: 'Add selected',
    tuSoanTN: 'Write a multiple-choice question', cauHoi: 'Question (put formulas between $ signs, e.g. $x^2$)', phuongAn: 'Option {c}', themCau: 'Add question', thieuMC: 'Enter the question and all four options.',
    dapAnTep: 'Answer key for questions in the test file', goChuoi: 'Type the correct letters in order, e.g. ABDCA', themChuoi: 'Add these questions',
    tuSoanTL: 'Write your own written question', noiDungCau: 'Question', goiCau: 'Type the question here…', diem: 'Points', tuSGK: 'Use a textbook exercise', chonMuc: 'Lesson', chonCau: 'Exercise', themBaiSGK: 'Add this exercise',
    tlTrongTep: 'Written questions in the test file', soCauTL: 'Number of written questions', cauTrongTep: 'Question {n} (see the test file)', baiSGK: 'Exercise {n}',
    luuNhap: 'Save draft', luuDoi: 'Save changes', huy: 'Cancel', thieuTen: 'Give the test a name first.', thieuCau: 'The test has no questions or files yet.', daGiao: 'The test is now set for students.', daLuuNhap: 'Draft saved.', daLuuDoi: 'Changes saved.',
    chamHet: 'Mark multiple choice and return to all ({n})', dangTra: 'Returning {i}/{n}…', stt: 'No.', hoTen: 'Full name', lop: 'Class', nopLuc: 'Submitted', tracNghiem: 'Multiple choice', diemSo: 'Points', chuaNop: 'Not submitted', cham: 'Mark', xemSua: 'View / edit', khongCoEm: 'No students in this class yet.', daNopX: 'Submitted {n}/{m} · {c} to mark',
    lamTrong: 'took {n} min', xemTungCau: 'Show each multiple-choice question', baiEm: 'Your answer', baiCuaHS: 'Student’s answer', diemCau: 'Points (max {d})', suaBai: 'Correct the work', thaySua: 'Teacher’s correction', nhanXetChung: 'Overall comment', nhanXet: 'Comment',
    dinhBaiCham: 'Attach marked files', luuTra: 'Save and return', luuTiep: 'Save and mark next', choLamLai: 'Allow a redo', lamLaiChac: 'Press again to delete the submission', nhapDiemCau: 'Enter points for every question, within the maximum.', daTraBai: 'Returned.', hetBaiCho: 'Returned. Nothing left to mark.',
    baiThayGiao: 'Your tests', chuaGiao: 'Your teacher has not set any tests yet.', chuaLam: 'Not started', daNopCho: 'Submitted · to be marked', daTraX: 'Score: {d}/10', quaHan: 'Overdue', xemKQ: 'See result', xemBaiNop: 'See your submission', tiepTuc: 'Continue', lamBai: 'Start test',
    khongCoDe: 'This test was not found. Your teacher may have withdrawn it.', deLopKhac: 'This test is for class {l}.', quaHanDai: 'The deadline for this test has passed.', batDauNhac: 'You have {n} minutes. The clock starts when you press “Start”; your work is submitted automatically when time is up.', batDau: 'Start', con: 'Time left', cauN: 'Question {n}', diemX: '{d} points', baiLamCuaEm: 'Your answer',
    nopBai: 'Submit', nopChac: 'Press again to submit', nopXong: 'You cannot change it after submitting.', conTrong: '{n} questions are unanswered. You cannot change it after submitting.', dangNop: 'Submitting…', khongNop: 'Could not submit: the deadline has passed or you have already submitted.',
    daNopLuc: 'Submitted {g}', choTra: 'Not returned yet. Check back later.', giaiThich: 'Explanation',
    chuaCham: 'to mark', diemTB: 'Average', daTaiSo: 'Scores downloaded.'
  };
  const goc = () => document.getElementById('extra');
  let man = { t: 'ds' }, luot = 0, dong = 0; // luot: bỏ kết quả của lần vẽ cũ; dong: đồng hồ làm bài

  const tron = x => Math.round(x * 10 + 1e-9) / 10;
  /* Ô lớp của đề có thể ghi nhiều lớp: 7A, 7B. Để trống là mọi lớp. */
  const thuocLop = (lopDe, lop) => !lopDe || String(lopDe).split(/[,;]+/).map(chuanLop).includes(chuanLop(lop));
  const tenCuoi = s => String(s).trim().split(/\s+/).pop();
  const xepTen = (a, b) => tenCuoi(a).localeCompare(tenCuoi(b), 'vi') || String(a).localeCompare(String(b), 'vi');
  const nhanDe = d => [d.lop ? f(T.lopX, { l: esc(d.lop.split(/[,;]+/).join(', ')) }) : T.caLop, d.han ? f(T.hanX, { g: gio(d.han) }) : T.khongHan, d.phut ? f(T.phutX, { n: d.phut }) : '',
    d.tn?.length ? f(T.nTN, { n: d.tn.length }) : '', d.tl?.length ? f(T.nTL, { n: d.tl.length }) : '', d.tep?.length ? f(T.nTep, { n: d.tep.length }) : ''].filter(Boolean).join(' · ');
  /* Hình của câu hỏi lưu dưới dạng chuỗi JSON (dữ liệu biểu đồ có mảng lồng nhau). */
  const hinh = s => { if (!s) return ''; try { return `<div class="e-fig">${JSON.parse(s).map(figure).join('')}</div>`; } catch { return ''; } };
  const noiCau = x => (x.nd?.length ? BaiLam.ve(x.nd) : `<p class="q">${(window.HH7_TACHY || rich)(x.q || '')}</p>`) + hinh(x.fig);
  /* Một câu trắc nghiệm. lam: đang làm bài; da: đáp án đúng (khi xem kết quả). */
  const cauTN = (x, i, chon, lam, da) => `<fieldset class="e-q${x.q ? '' : ' kt-chu'}"><legend><b>${f(T.cauN, { n: i + 1 })}:</b> ${x.q ? rich(x.q) : `<small>${T.trongTep}</small>`}</legend>${hinh(x.fig)}<div class="e-opts">${x.o.map((o, k) =>
    `<label class="${da === undefined ? '' : k === da ? 'ok' : chon === k ? 'no' : ''}"><input type="radio" name="kt${i}" value="${k}" data-i="${i}" ${chon === k ? 'checked' : ''} ${lam ? '' : 'disabled'}><b>${'ABCD'[k]}${x.q ? '.' : ''}</b>${x.q ? ` <span>${rich(o)}</span>` : ''}</label>`).join('')}</div></fieldset>`;
  const diemTN = (de, da, n) => {
    const dung = (de.tn || []).reduce((s, _, i) => s + (n.chon?.[i] === da?.dung?.[i] ? 1 : 0), 0);
    return { dung, dtn: de.tn?.length ? Math.round(dung / de.tn.length * de.dtn * 100) / 100 : 0 };
  };

  /* ---- Khung trang ---- */
  function trang(html, lui) {
    const el = goc();
    el.innerHTML = `<div class="p-wrap kt-trang">${lui ? `<p class="kt-lui"><button type="button" data-kttx="${lui === 'bang' ? 'cham-lai' : 'ds'}">← ${lui === 'bang' ? T.veBang : T.veDs}</button></p>` : ''}${html}</div>${Home.footer()}`;
    return el.querySelector('.kt-trang');
  }
  const dau = them => `<header class="p-card e-head"><p>${T.nhanDau}</p><h1>${Art.icon('test')}${T.tieuDe}</h1>${them || `<p class="small">${T.moTa}</p>`}</header>`;
  const the = (html, lop = '') => `<section class="p-card ${lop}">${html}</section>`;
  const bao = s => { const x = goc().querySelector('.kt-tt'); if (x) x.textContent = s; };
  const khoaNut = k => goc().querySelectorAll('.kt-trang button').forEach(x => { x.disabled = k; });
  function toi(m) { man = m; ve(); goc().scrollTop = 0; scrollTo(0, 0); }
  function open(id) { window.speechSynthesis?.cancel(); man = id ? { t: 'mo', id } : { t: 'ds' }; ve(); goc().scrollTop = 0; }
  function stop() { clearInterval(dong); luot++; }

  async function ve() {
    clearInterval(dong);
    BaiLam.dong();
    const l = ++luot, ai = on() ? nguoi() : null;
    nghe();
    if (!on()) return void trang(dau() + the(`<p>${T.chiTrenLink}</p>`));
    if (!ai) return void trang(dau() + the(`<p>${T.canDangNhap}</p><div class="kt-nut"><button type="button" class="h-btn solid" data-kttx="dangnhap">${T.dangNhap}</button></div>`));
    const t = man.t === 'mo' ? (ai === 'gv' ? 'cham' : 'bai') : man.t;
    const ham = ai === 'gv' ? { soan: trangSoan, cham: trangCham, mot: trangMot }[t] || dsGV : t === 'bai' ? trangBai : dsHS;
    if (!man.ban) trang(dau() + the(`<p>${T.dangTai}</p>`), man.t !== 'ds');
    try { await ham(ai, l); }
    catch (e) {
      if (l !== luot) return;
      const m = e.message !== 'PERMISSION_DENIED' ? esc(loi(e)) : ai === 'gv' ? `${T.luatCu} <a href="huong-dan-tai-khoan.html#buoc5" target="_blank" rel="noopener">${T.moHuongDan}</a>` : T.chuaMo;
      trang(dau() + the(`<p class="kt-canh">${m}</p><div class="kt-nut"><button type="button" data-kttx="lai">${T.thuLai}</button></div>`), man.t !== 'ds');
    }
  }

  /* ======== Giáo viên: danh sách đề ======== */
  async function dsGV(ai, l) {
    const [de, cho] = await Promise.all([TaiKhoan.dsDe('gv'), TaiKhoan.baiNop('gv', ['cham', 'EQUAL', false])]);
    if (l !== luot) return;
    de.sort((a, b) => b.tao - a.tao);
    const bt = cho.filter(n => n.loai === 'bt').sort((a, b) => String(a.luc).localeCompare(String(b.luc)));
    const theDe = d => {
      const c = cho.filter(n => n.loai === 'kt' && n.id === d._id).length;
      return `<article class="kt-de" data-id="${esc(d._id)}"><header><h3>${esc(d.ten)}</h3><span class="kt-the ${!d.cong ? '' : d.han && d.han < Date.now() ? 'cho' : 'xong'}">${!d.cong ? T.banNhap : d.han && d.han < Date.now() ? T.hetHan : T.dangGiao}</span></header><p>${nhanDe(d)}</p>
        <div class="kt-nut"><button type="button" class="h-btn solid" data-kttx="cham">${c ? f(T.chamN, { n: c }) : T.xemBai}</button><button type="button" data-kttx="soan">${T.suaDe}</button><button type="button" data-kttx="${d.cong ? 'thuhoi' : 'giao'}">${d.cong ? T.thuHoi : T.giaoBai}</button><button type="button" data-kttx="xoade">${T.xoaDe}</button></div></article>`;
    };
    const el = trang(`${dau(`<div class="kt-nut"><button type="button" class="h-btn solid" data-kttx="moi">＋ ${T.taoDe}</button><button type="button" data-kttx="sodiem">⬇️ ${T.taiSoDiem}</button></div><p class="kt-tt" role="status">${man.bao || ''}</p>`)}
      ${the(`<h2>${Art.icon('test')}${T.deDaTao}</h2>${de.length ? de.map(theDe).join('') : `<p>${T.chuaCoDe}</p>`}`)}
      ${the(`<h2>${Art.icon('pen')}${f(T.btCho, { n: bt.length })}</h2>${bt.length ? '' : `<p>${T.hetBai}</p>`}`, 'kt-cho')}`);
    const khu = el.querySelector('.kt-cho');
    for (const n of bt) {
      const muc = String(n.id).replace(/^m:/, '').split(':')[0], kieu = String(n.id).startsWith('m:') ? 'hoc' : 'bt';
      const d = mucCham(n, async () => (await TaiKhoan.diemCham('gv', ['id', 'EQUAL', n.id])).find(c => c._id === n._id), null, ` · <b>${esc(n.td || '')}</b>`);
      d.insertAdjacentHTML('beforeend', `<p><a href="#${kieu}-${esc(muc)}">${T.moBaiTap}: ${esc(n.bai || muc)}</a></p>`);
      khu.append(d);
    }
  }

  /* ======== Giáo viên: soạn đề ======== */
  const baiNganHang = () => BOOK.flatMap(c => c.sections).filter(s => s.goals && typeof TN !== 'undefined' && TN[Art.lessonNo(s.id)]);
  const mucBaiTap = () => BOOK.flatMap(c => c.sections).filter(s => s.ex?.length);
  const tenBai = e => /^\d/.test(e.n) ? f(T.baiSGK, { n: e.n }) : window.HH7_NAME ? HH7_NAME(e.n) : e.n;
  const tuNganHang = q => { const [cau, dung, s1, s2, s3, gt, fig] = q, o = Games.u.shuffle([dung, s1, s2, s3]); return { q: cau, o, dung: o.indexOf(dung), gt: gt || '', fig: fig ? JSON.stringify([fig]) : undefined }; };
  async function taoBan(id) {
    const lops = await TaiKhoan.danhSach().then(ds => [...new Set(ds.map(u => u.cls))].sort((a, b) => a.localeCompare(b, 'vi')), () => []);
    const chung = { tep: [], tepMoi: [], boTep: [], tam: {}, mo: {}, lops, daNop: 0 };
    if (!id) return { ...chung, id: maMoi(), moi: true, ten: '', lop: '', han: 0, phut: 0, xemDA: true, dtn: 10, tn: [], tl: [], cong: false, tao: Date.now() };
    const [ds, da, nop] = await Promise.all([TaiKhoan.dsDe('gv'), TaiKhoan.dapAn(id), TaiKhoan.baiNop('gv', ['id', 'EQUAL', id])]);
    const d = ds.find(x => x._id === id);
    if (!d) throw new Error('NOT_FOUND');
    return { ...chung, ...d, id, moi: false, suaDtn: true, tep: d.tep || [], tl: d.tl || [], tn: (d.tn || []).map((x, i) => ({ ...x, dung: da?.dung?.[i] ?? 0, gt: da?.gt?.[i] || '' })), daNop: nop.length };
  }
  async function trangSoan(ai, l) {
    if (!man.ban) { const ban = await taoBan(man.id); if (l !== luot) return; man.ban = ban; }
    veBan();
  }
  const tongDiem = b => (b.tn.length ? +b.dtn || 0 : 0) + b.tl.reduce((s, x) => s + (+x.d || 0), 0);
  const giaTri = (b, k, md = '') => esc(b.tam[k] ?? md);
  const chon = (k, ds, dang) => `<select data-tam="${k}">${ds.map(([v, n]) => `<option value="${esc(v)}" ${String(v) === String(dang) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
  function veBan() {
    const b = man.ban, khoa = b.daNop > 0, cuon = [goc().scrollTop, scrollY];
    if (!b.suaDtn) b.dtn = b.tl.length ? 3 : 10;
    const bai = baiNganHang(), bank = b.tam.bank || bai[0]?.id, cau = TN[Art.lessonNo(bank || '')] || [];
    const muc = mucBaiTap(), dangMuc = muc.find(s => s.id === b.tam.muc) || muc[0];
    const mo = k => (b.mo[k] ? 'open' : '');
    const tn = b.tn.map((x, i) => `<li><div><b>${f(T.cauN, { n: i + 1 })}.</b> ${x.q ? rich(x.q) : `<small>${T.trongTep}</small>`}${hinh(x.fig)}
        <div class="kt-pa">${x.o.map((o, k) => `<button type="button" data-kttx="dung" data-i="${i}" data-k="${k}" aria-pressed="${x.dung === k}" ${khoa ? 'disabled' : ''}>${x.dung === k ? '✔ ' : ''}${'ABCD'[k]}${x.q ? `. <span>${rich(o)}</span>` : ''}</button>`).join('')}</div></div>
        ${khoa ? '' : `<button type="button" class="kt-x" data-kttx="xoatn" data-i="${i}" aria-label="${T.xoaCau}">✕</button>`}</li>`).join('');
    const tl = b.tl.map((x, i) => `<li><div><b>${f(T.cauN, { n: i + 1 })}.</b> ${noiCau(x)}<label class="kt-diem">${T.diem} <input type="text" inputmode="decimal" size="4" data-diem="${i}" value="${so(x.d)}" ${khoa ? 'disabled' : ''}></label></div>
        ${khoa ? '' : `<button type="button" class="kt-x" data-kttx="xoatl" data-i="${i}" aria-label="${T.xoaCau}">✕</button>`}</li>`).join('');
    const themTN = khoa ? '' : `<div class="kt-them">
      <details data-mo="bank" ${mo('bank')}><summary>${T.tuNganHang}</summary>
        <div class="kt-hang"><label>${T.chonBai}${chon('bank', bai.map(s => [s.id, s.title]), bank)}</label><label>${T.soCau}<input type="number" min="1" max="20" data-tam="soNgau" value="${giaTri(b, 'soNgau', 5)}"></label></div>
        <div class="kt-nut"><button type="button" data-kttx="ngau">${T.themNgau}</button><button type="button" data-kttx="chonbank" aria-pressed="${!!b.xemBank}">${T.chonTung}</button></div>
        ${b.xemBank ? `<div class="kt-bank">${cau.map((q, i) => `<label><input type="checkbox" data-bank="${i}" ${b.tn.some(x => x.q === q[0]) ? 'checked disabled' : ''}><span>${rich(q[0])}</span></label>`).join('')}</div><div class="kt-nut"><button type="button" data-kttx="thembank">${T.themDaChon}</button></div>` : ''}</details>
      <details data-mo="mc" ${mo('mc')}><summary>${T.tuSoanTN}</summary>
        <label>${T.cauHoi}<textarea rows="2" data-tam="mcq">${giaTri(b, 'mcq')}</textarea></label>
        ${[0, 1, 2, 3].map(k => `<div class="kt-mc"><input type="radio" name="mcdung" data-tam="mcdung" value="${k}" aria-label="${f(T.phuongAn, { c: 'ABCD'[k] })}" ${String(b.tam.mcdung ?? 0) === String(k) ? 'checked' : ''}><b>${'ABCD'[k]}.</b><input type="text" data-tam="mc${k}" placeholder="${f(T.phuongAn, { c: 'ABCD'[k] })}" value="${giaTri(b, 'mc' + k)}"></div>`).join('')}
        <div class="kt-nut"><button type="button" data-kttx="themmc">${T.themCau}</button></div></details>
      <details data-mo="chuoi" ${mo('chuoi')}><summary>${T.dapAnTep}</summary>
        <label>${T.goChuoi}<input type="text" data-tam="chuoi" autocapitalize="characters" value="${giaTri(b, 'chuoi')}"></label>
        <div class="kt-nut"><button type="button" data-kttx="themchuoi">${T.themChuoi}</button></div></details></div>`;
    const themTL = khoa ? '' : `<div class="kt-them">
      <details data-mo="soanTL" ${mo('soanTL')}><summary>${T.tuSoanTL}</summary><div class="kt-soan-tl">${BaiLam.khung(`soan:${b.id}`, true, T.noiDungCau, { dau: T.noiDungCau, goi: T.goiCau })}</div>
        <div class="kt-nut"><button type="button" data-kttx="themtl">${T.themCau}</button></div></details>
      <details data-mo="sgk" ${mo('sgk')}><summary>${T.tuSGK}</summary>
        <div class="kt-hang"><label>${T.chonMuc}${chon('muc', muc.map(s => [s.id, s.title]), dangMuc?.id)}</label><label>${T.chonCau}${chon('cau', (dangMuc?.ex || []).map((e, i) => [i, `${tenBai(e)}${e.p ? ` (tr. ${e.p})` : ''}`]), b.tam.cau || 0)}</label></div>
        <div class="kt-nut"><button type="button" data-kttx="themsgk">${T.themBaiSGK}</button></div></details>
      <details data-mo="tltep" ${mo('tltep')}><summary>${T.tlTrongTep}</summary>
        <label>${T.soCauTL}<input type="number" min="1" max="10" data-tam="soTL" value="${giaTri(b, 'soTL', 1)}"></label>
        <div class="kt-nut"><button type="button" data-kttx="themtltep">${T.themCau}</button></div></details></div>`;
    const han = b.han ? new Date(b.han - new Date(b.han).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';
    trang(the(`<h2>${Art.icon('pen')}${b.moi ? T.taoDe : T.suaDe}</h2>${khoa ? `<p class="kt-canh">${f(T.daCoNop, { n: b.daNop })}</p>` : ''}
      <div class="kt-hang"><label>${T.tenDe}<input type="text" data-f="ten" maxlength="120" placeholder="${T.viDuTen}" value="${esc(b.ten)}"></label><label>${T.lopGiao}<input type="text" data-f="lop" list="kt-lop" maxlength="40" placeholder="${T.caLop}" value="${esc(b.lop)}"></label></div>
      <datalist id="kt-lop">${b.lops.map(x => `<option value="${esc(x)}"></option>`).join('')}</datalist>
      <div class="kt-hang"><label>${T.hanNop}<input type="datetime-local" data-f="han" value="${han}"></label><label>${T.thoiGian}<input type="number" min="0" max="180" data-f="phut" placeholder="${T.khongGioiHan}" value="${b.phut || ''}"></label></div>
      <label class="kt-chon"><input type="checkbox" data-f="xemDA" ${b.xemDA ? 'checked' : ''}> ${T.choXemDA}</label>
      <h3>📎 ${T.tepDe}</h3>${dsTep(b.tep, !khoa)}<ul class="tp-cho">${b.tepMoi.map(x => `<li>📎 ${esc(x.name)} <small>${T.choGui}</small></li>`).join('')}</ul>${khoa ? '' : nutTai(T.taiTepDe)}
      <h3>${T.phanTN}</h3>${b.tn.length ? `<label class="kt-diem">${T.diemCaPhan} <input type="text" inputmode="decimal" size="4" data-f="dtn" value="${so(b.dtn)}" ${khoa ? 'disabled' : ''}></label><p class="kt-nhac">${khoa ? '' : T.dapAnDung}</p><ol class="kt-ds">${tn}</ol>` : `<p class="kt-nhac">${T.chuaCoCau}</p>`}${themTN}
      <h3>${T.phanTL}</h3>${b.tl.length ? `<ol class="kt-ds">${tl}</ol>` : `<p class="kt-nhac">${T.chuaCoCau}</p>`}${themTL}
      <p class="kt-tong">${T.tongDiem} <b>${so(tongDiem(b))}</b> ${b.tl.length && !khoa ? `<button type="button" data-kttx="chia10">${T.chiaDeu}</button>` : ''}</p>
      <div class="kt-nut"><button type="button" class="h-btn solid" data-kttx="giaoluu">${b.cong ? T.luuDoi : T.giaoBai}</button>${b.cong ? '' : `<button type="button" data-kttx="luunhap">${T.luuNhap}</button>`}<button type="button" data-kttx="ds">${T.huy}</button></div><p class="kt-tt" role="status"></p>`, 'kt-soan'), true);
    goc().querySelectorAll('details[data-mo]').forEach(d => d.addEventListener('toggle', () => { b.mo[d.dataset.mo] = d.open; }));
    goc().scrollTop = cuon[0]; scrollTo(0, cuon[1]);
  }
  function nhapSoan(o) {
    const b = man.ban, k = o.dataset.f;
    if (k) {
      b[k] = k === 'han' ? (o.value ? new Date(o.value).getTime() : 0) : k === 'phut' ? Math.max(0, Math.round(+o.value || 0)) : k === 'xemDA' ? o.checked : k === 'dtn' ? docSo(o.value) ?? 0 : o.value;
      if (k === 'dtn') b.suaDtn = true;
    } else if (o.dataset.diem !== undefined) b.tl[+o.dataset.diem].d = docSo(o.value) ?? 0;
    else if (o.dataset.tam) b.tam[o.dataset.tam] = o.value;
    const t = goc().querySelector('.kt-tong b');
    if (t) t.textContent = so(tongDiem(b));
  }
  function themCau(v, nut) {
    const b = man.ban;
    if (v === 'dung') b.tn[+nut.dataset.i].dung = +nut.dataset.k;
    else if (v === 'xoatn') b.tn.splice(+nut.dataset.i, 1);
    else if (v === 'xoatl') b.tl.splice(+nut.dataset.i, 1);
    else if (v === 'chonbank') b.xemBank = !b.xemBank;
    else if (v === 'ngau' || v === 'thembank') {
      const bank = b.tam.bank || baiNganHang()[0].id, cau = TN[Art.lessonNo(bank)];
      const them = v === 'ngau' ? Games.u.shuffle(cau.filter(q => !b.tn.some(x => x.q === q[0]))).slice(0, Math.max(1, Math.round(+b.tam.soNgau || 5)))
        : [...goc().querySelectorAll('[data-bank]:checked:not(:disabled)')].map(x => cau[+x.dataset.bank]);
      b.tn.push(...them.map(tuNganHang));
      if (v === 'thembank') b.xemBank = false;
    } else if (v === 'themmc') {
      const q = (b.tam.mcq || '').trim(), o = [0, 1, 2, 3].map(k => (b.tam['mc' + k] || '').trim());
      if (!q || o.some(x => !x)) return bao(T.thieuMC);
      b.tn.push({ q, o, dung: +(b.tam.mcdung || 0), gt: '' });
      for (const k of ['mcq', 'mc0', 'mc1', 'mc2', 'mc3', 'mcdung']) delete b.tam[k];
    } else if (v === 'themchuoi') {
      for (const c of String(b.tam.chuoi || '').toUpperCase()) if ('ABCD'.includes(c)) b.tn.push({ q: '', o: ['A', 'B', 'C', 'D'], dung: 'ABCD'.indexOf(c), gt: '' });
      delete b.tam.chuoi;
    } else if (v === 'themtl') {
      BaiLam.dong();
      const hop = goc().querySelector('.kt-soan-tl .bl'), nd = BaiLam.noiDung(hop);
      if (rong(nd)) return;
      b.tl.push({ nd, d: 2 });
      BaiLam.xoaNhap(`soan:${b.id}`);
      hop.querySelector('.bl-vo').innerHTML = '';
    } else if (v === 'themsgk') {
      const muc = mucBaiTap(), s = muc.find(x => x.id === b.tam.muc) || muc[0], e = s.ex[+b.tam.cau || 0] || s.ex[0];
      b.tl.push({ q: e.q, fig: e.f ? JSON.stringify([].concat(e.f)) : undefined, d: 2 });
    } else if (v === 'themtltep') {
      const n = Math.min(10, Math.max(1, Math.round(+b.tam.soTL || 1)));
      for (let i = 0; i < n; i++) b.tl.push({ q: f(T.cauTrongTep, { n: b.tl.length + 1 }), d: 2 });
    } else if (v === 'chia10') {
      const con = Math.max(0, 10 - (b.tn.length ? +b.dtn || 0 : 0)), n = b.tl.length, moi = Math.floor(con / n * 4) / 4;
      b.tl.forEach((x, i) => { x.d = i < n - 1 ? moi : Math.round((con - moi * (n - 1)) * 100) / 100; });
    }
    veBan();
  }
  async function luuBan(cong) {
    const b = man.ban;
    if (!b.ten.trim()) return bao(T.thieuTen);
    if (!b.tn.length && !b.tl.length && !b.tep.length && !b.tepMoi.length) return bao(T.thieuCau);
    BaiLam.dong();
    khoaNut(true);
    try {
      const { ra, hong } = await taiLenNhieu(b.tepMoi, '*', bao);
      b.tep.push(...ra); b.tepMoi = [];
      if (hong) { veBan(); return bao(hong); }
      bao(T.dangLuu);
      const de = { ten: b.ten.trim(), lop: chuanLop(b.lop), han: b.han || 0, phut: b.phut || 0, xemDA: !!b.xemDA, dtn: b.tn.length ? +b.dtn || 0 : 0, tep: b.tep,
        tn: b.tn.map(({ q, o, fig }) => ({ q, o, fig })), tl: b.tl.map(({ q, nd, fig, d }) => ({ q, nd, fig, d: +d || 0 })), cong, tao: b.tao };
      await TaiKhoan.luuDe(b.id, de, { dung: b.tn.map(x => x.dung), gt: b.tn.map(x => x.gt || '') });
      for (const m of b.boTep) await TaiKhoan.xoaTep(m);
      BaiLam.xoaNhap(`soan:${b.id}`);
      toi({ t: 'ds', bao: b.cong && cong ? T.daLuuDoi : cong ? T.daGiao : T.daLuuNhap });
    } catch (e) { khoaNut(false); bao(loi(e)); }
  }
  async function xoaDeThat(id) {
    khoaNut(true);
    try {
      const [ds, nop, cham] = await Promise.all([TaiKhoan.dsDe('gv'), TaiKhoan.baiNop('gv', ['id', 'EQUAL', id]), TaiKhoan.diemCham('gv', ['id', 'EQUAL', id])]);
      const de = ds.find(d => d._id === id);
      await TaiKhoan.xoaDe(id, [...new Set([...nop, ...cham].map(x => x._id))], [...(de?.tep || []), ...cham.flatMap(c => c.tep || [])]);
      ve();
    } catch (e) { khoaNut(false); bao(loi(e)); }
  }

  /* ======== Giáo viên: chấm ======== */
  async function taiBang(id) {
    const [ds, da, nop, cham, lop] = await Promise.all([TaiKhoan.dsDe('gv'), TaiKhoan.dapAn(id), TaiKhoan.baiNop('gv', ['id', 'EQUAL', id]), TaiKhoan.diemCham('gv', ['id', 'EQUAL', id]), TaiKhoan.danhSach()]);
    const de = ds.find(d => d._id === id);
    if (!de) return null;
    const theoNop = new Map(nop.map(n => [n.uid, n])), theoCham = new Map(cham.map(c => [c._id, c]));
    const em = lop.filter(u => thuocLop(de.lop, u.cls)).map(u => ({ uid: u.uid, ten: u.name, lop: u.cls }));
    const co = new Set(em.map(x => x.uid));
    for (const n of nop) if (!co.has(n.uid)) em.push({ uid: n.uid, ten: n.ten, lop: n.lop });
    const hang = em.map(x => { const n = theoNop.get(x.uid); return { ...x, n, c: n && theoCham.get(n._id) }; })
      .sort((a, b) => String(a.lop).localeCompare(String(b.lop), 'vi') || xepTen(a.ten, b.ten));
    return { de: { ...de, tn: de.tn || [], tl: de.tl || [] }, da: da || { dung: [], gt: [] }, hang };
  }
  async function trangCham(ai, l) {
    const bang = await taiBang(man.id);
    if (l !== luot) return;
    if (!bang) return void trang(dau() + the(`<p>${T.khongCoDe}</p>`), true);
    man.bang = bang;
    const { de, da, hang } = bang, nop = hang.filter(h => h.n), cho = nop.filter(h => !h.n.cham);
    trang(the(`<div class="e-top"><div><h2>${esc(de.ten)}</h2><p>${nhanDe(de)}</p><p>${f(T.daNopX, { n: nop.length, m: hang.length, c: cho.length })}</p></div></div>
      <div class="kt-nut">${!de.tl.length && de.tn.length && cho.length ? `<button type="button" class="h-btn solid" data-kttx="chamhet">⚡ ${f(T.chamHet, { n: cho.length })}</button>` : ''}<button type="button" data-kttx="sodiem1">⬇️ ${T.taiBangDiem}</button></div><p class="kt-tt" role="status">${man.bao || ''}</p>
      ${hang.length ? `<div class="kt-bang"><table><thead><tr><th>${T.stt}</th><th>${T.hoTen}</th><th>${T.lop}</th><th>${T.nopLuc}</th><th>${T.tracNghiem}</th><th>${T.diemSo}</th><th></th></tr></thead><tbody>${hang.map((h, i) => `<tr${h.n ? '' : ' class="mo"'}>
        <td>${i + 1}</td><th scope="row">${esc(h.ten)}</th><td>${esc(h.lop)}</td><td>${h.n ? gio(h.n.luc) : T.chuaNop}</td><td>${h.n && de.tn.length ? `${diemTN(de, da, h.n).dung}/${de.tn.length}` : ''}</td><td>${h.n?.cham && h.c ? `<b>${so(h.c.diem)}</b>` : h.n ? `<span class="kt-the cho">${T.chuaCham}</span>` : ''}</td>
        <td>${h.n ? `<button type="button" data-kttx="mot" data-nop="${esc(h.n._id)}">${h.n.cham ? T.xemSua : T.cham}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : `<p>${T.khongCoEm}</p>`}`), true);
  }
  const ketCham = (de, da, n, dcau, nx, sua, tep) => {
    const tn = diemTN(de, da, n);
    return { diem: tron(tn.dtn + dcau.reduce((s, x) => s + x, 0)), dtn: tn.dtn, dcau, nx, sua, tep, ...(de.xemDA && de.tn.length ? { dung: da.dung, gt: da.gt } : {}) };
  };
  async function chamHet() {
    const { de, da, hang } = man.bang, cho = hang.filter(h => h.n && !h.n.cham);
    khoaNut(true);
    try {
      for (const [i, h] of cho.entries()) {
        bao(f(T.dangTra, { i: i + 1, n: cho.length }));
        await TaiKhoan.luuCham(h.n, ketCham(de, da, h.n, [], h.c?.nx || '', [], h.c?.tep || []));
      }
      man.bao = T.daTraBai; ve();
    } catch (e) { khoaNut(false); bao(loi(e)); }
  }
  async function trangMot(ai, l) {
    const bang = await taiBang(man.id);
    if (l !== luot) return;
    const h = bang?.hang.find(x => x.n?._id === man.nop);
    if (!h) return toi({ t: 'cham', id: man.id });
    const { de, da } = bang, n = h.n, c = h.c, tn = diemTN(de, da, n);
    Object.assign(man, { bang, h, tep: [...(c?.tep || [])], bo: [], moi: [] });
    trang(the(`<div class="e-top"><div><h2>${esc(h.ten)} · ${esc(h.lop)}</h2><p>${esc(de.ten)} · ${T.nopLuc} ${gio(n.luc)}${n.bd ? ` · ${f(T.lamTrong, { n: Math.max(1, Math.round((new Date(n.luc) - n.bd) / 60000)) })}` : ''}</p></div><p class="e-score"><b data-tong></b>/10</p></div>
      ${de.tn.length ? `<h3>${T.phanTN}: ${f(T.ketTN, { d: tn.dung, n: de.tn.length, x: so(tn.dtn), y: so(de.dtn) })}</h3><details><summary>${T.xemTungCau}</summary>${de.tn.map((x, i) => cauTN(x, i, n.chon?.[i], false, da.dung[i])).join('')}</details>` : ''}
      ${de.tep?.length ? `<details><summary>${T.tepDeHS}</summary>${dsTep(de.tep)}</details>` : ''}
      ${de.tl.length ? `<h3>${T.phanTL}</h3>${de.tl.map((x, i) => `<div class="kt-cau"><p><b>${f(T.cauN, { n: i + 1 })}</b> <small>(${f(T.diemX, { d: so(x.d) })})</small></p>${noiCau(x)}<p class="kt-nhan">${T.baiCuaHS}</p>${BaiLam.ve(n.tl?.[i]?.nd)}
        <label class="ch-diem">${f(T.diemCau, { d: so(x.d) })} <input type="text" inputmode="decimal" size="5" data-dc="${i}" value="${c?.dcau?.[i] !== undefined ? so(c.dcau[i]) : ''}"></label>
        <div class="ch-sua" data-i="${i}">${c?.sua?.[i]?.nd?.length ? BaiLam.khung(`sua:${n._id}:${i}`, true, h.ten, { dau: T.thaySua, init: c.sua[i].nd }) : `<button type="button" data-kttx="suacau" data-i="${i}">✏️ ${T.suaBai}</button>`}</div></div>`).join('')}` : ''}
      <label class="ch-nx">${T.nhanXetChung}<textarea rows="3" data-nx>${esc(c?.nx || '')}</textarea></label>
      <div class="ch-tep">${dsTep(man.tep, true)}<ul class="tp-cho"></ul>${nutTai(T.dinhBaiCham)}</div>
      <div class="kt-nut"><button type="button" class="h-btn solid" data-kttx="luucham">${T.luuTra}</button><button type="button" data-kttx="luutiep">${T.luuTiep}</button><button type="button" data-kttx="lamlai">${T.choLamLai}</button></div><p class="kt-tt" role="status">${man.bao || ''}</p>`, 'kt-mot'), 'bang');
    tinhTong();
  }
  const diemCacCau = de => de.tl.map((x, i) => docSo(goc().querySelector(`[data-dc="${i}"]`)?.value));
  function tinhTong() {
    const t = goc().querySelector('[data-tong]');
    if (!t || !man.h) return;
    const { de, da } = man.bang, dcau = diemCacCau(de);
    t.textContent = dcau.every(x => x !== null) ? so(tron(diemTN(de, da, man.h.n).dtn + dcau.reduce((s, x) => s + x, 0))) : '–';
  }
  async function luuMot(tiep) {
    const { de, da, hang } = man.bang, { n, c } = man.h, dcau = diemCacCau(de);
    if (dcau.some((d, i) => d === null || d < 0 || d > de.tl[i].d)) return bao(T.nhapDiemCau);
    BaiLam.dong();
    const sua = de.tl.map((x, i) => {
      const hop = goc().querySelector(`.ch-sua[data-i="${i}"] .bl`);
      if (!hop) return { nd: c?.sua?.[i]?.nd || [] };
      const v = BaiLam.noiDung(hop);
      return { nd: JSON.stringify(v) === JSON.stringify(n.tl?.[i]?.nd || []) ? [] : v };
    });
    khoaNut(true);
    try {
      const { ra, hong } = await taiLenNhieu(man.moi, n.uid, bao);
      man.tep.push(...ra); man.moi = [];
      bao(T.dangLuu);
      await TaiKhoan.luuCham(n, ketCham(de, da, n, dcau, goc().querySelector('[data-nx]').value.trim(), sua, man.tep));
      for (const m of man.bo) await TaiKhoan.xoaTep(m);
      de.tl.forEach((x, i) => BaiLam.xoaNhap(`sua:${n._id}:${i}`));
      n.cham = true;
      if (!tiep) return toi({ t: 'cham', id: man.id, bao: hong ? `${T.daTraBai} ${hong}` : T.daTraBai });
      const vt = hang.indexOf(man.h), sau = [...hang.slice(vt + 1), ...hang.slice(0, vt)].find(x => x.n && !x.n.cham);
      toi(sau ? { t: 'mot', id: man.id, nop: sau.n._id, bao: hong } : { t: 'cham', id: man.id, bao: T.hetBaiCho });
    } catch (e) { khoaNut(false); bao(loi(e)); }
  }

  /* ---- Bảng điểm Excel ---- */
  const o = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  function taiCSV(ten, hang) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\uFEFF' + hang.map(r => r.map(o).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = ten; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  const khongDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'de';
  async function taiSoDiem(chi) {
    bao(T.dangTai);
    try {
      const [de, cham, nop, lop] = await Promise.all([TaiKhoan.dsDe('gv'), TaiKhoan.diemCham('gv', ['loai', 'EQUAL', 'kt']), TaiKhoan.baiNop('gv', ['loai', 'EQUAL', 'kt']), TaiKhoan.danhSach()]);
      const ds = de.filter(d => chi ? d._id === chi : d.cong || nop.some(n => n.id === d._id)).sort((a, b) => a.tao - b.tao);
      const theoNop = new Map(nop.map(n => [`${n.uid}|${n.id}`, n])), theoCham = new Map(cham.map(c => [`${c.uid}|${c.id}`, c]));
      const lopDe = chi ? ds[0]?.lop : '';
      const em = lop.filter(u => thuocLop(lopDe, u.cls)).map(u => ({ uid: u.uid, ten: u.name, lop: u.cls }));
      const co = new Set(em.map(x => x.uid));
      for (const n of nop) if (!co.has(n.uid) && ds.some(d => d._id === n.id)) { co.add(n.uid); em.push({ uid: n.uid, ten: n.ten, lop: n.lop }); }
      em.sort((a, b) => String(a.lop).localeCompare(String(b.lop), 'vi') || xepTen(a.ten, b.ten));
      const diem = (u, d) => { const k = `${u.uid}|${d._id}`, c = theoCham.get(k), n = theoNop.get(k); return n && !n.cham ? T.chuaCham : c ? so(c.diem) : ''; };
      const tb = u => { const v = ds.map(d => theoCham.get(`${u.uid}|${d._id}`)?.diem).filter(x => x !== undefined); return v.length ? so(tron(v.reduce((s, x) => s + x, 0) / v.length)) : ''; };
      taiCSV(chi ? `bang-diem-${khongDau(ds[0]?.ten || '')}.csv` : 'so-diem-kiem-tra-thuong-xuyen.csv',
        [[T.stt, T.lop, T.hoTen, ...ds.map(d => d.ten), ...(chi ? [] : [T.diemTB])], ...em.map((u, i) => [i + 1, u.lop, u.ten, ...ds.map(d => diem(u, d)), ...(chi ? [] : [tb(u)])])]);
      bao(T.daTaiSo);
    } catch (e) { bao(loi(e)); }
  }

  /* ======== Học sinh ======== */
  const kNhap = id => `hh7.${Auth.key('kt')}.${id}`;
  const docNhap = id => { try { return JSON.parse(localStorage.getItem(kNhap(id))) || {}; } catch { return {}; } };
  const luuNhap = (id, v) => { try { localStorage.setItem(kNhap(id), JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };
  function xoaNhapDe(de) {
    try { localStorage.removeItem(kNhap(de._id)); } catch { /* trình duyệt chặn */ }
    (de.tl || []).forEach((_, i) => BaiLam.xoaNhap(`kt:${de._id}:${i}`));
  }
  async function taiCuaEm(ai) {
    const [de, nop, cham] = await Promise.all([TaiKhoan.dsDe(ai), TaiKhoan.baiNop(ai), TaiKhoan.diemCham(ai)]);
    const theo = ds => new Map(ds.filter(x => x.loai === 'kt').map(x => [x.id, x]));
    return { de, nop: theo(nop), cham: theo(cham) };
  }
  async function dsHS(ai, l) {
    const u = Auth.user(), { de, nop, cham } = await taiCuaEm(ai);
    if (l !== luot) return;
    const ds = de.filter(d => thuocLop(d.lop, u.cls) || nop.has(d._id)).sort((a, b) => b.tao - a.tao);
    const theHS = d => {
      const n = nop.get(d._id), c = n?.cham ? cham.get(d._id) : null, qua = d.han && d.han < Date.now();
      const nut = c ? T.xemKQ : n ? T.xemBaiNop : qua ? '' : docNhap(d._id).bd ? T.tiepTuc : T.lamBai;
      return `<article class="kt-de" data-id="${esc(d._id)}"><header><h3>${esc(d.ten)}</h3><span class="kt-the ${c ? 'xong' : n ? '' : 'cho'}">${c ? f(T.daTraX, { d: so(c.diem) }) : n ? T.daNopCho : qua ? T.quaHan : T.chuaLam}</span></header><p>${nhanDe(d)}</p>${nut ? `<div class="kt-nut"><button type="button" class="h-btn solid" data-kttx="bai">${nut}</button></div>` : ''}</article>`;
    };
    trang(dau() + the(`<h2>${Art.icon('pen')}${T.baiThayGiao}</h2>${ds.length ? ds.map(theHS).join('') : `<p>${T.chuaGiao}</p>`}`));
  }
  async function trangBai(ai, l) {
    const u = Auth.user(), { de, nop, cham } = await taiCuaEm(ai);
    if (l !== luot) return;
    const d = de.find(x => x._id === man.id);
    if (!d) return void trang(dau() + the(`<p>${T.khongCoDe}</p>`), true);
    man.de = d;
    const n = nop.get(d._id);
    if (n) return veKetQua(d, n, n.cham ? cham.get(d._id) : null);
    const chan = !thuocLop(d.lop, u.cls) ? f(T.deLopKhac, { l: esc(d.lop) }) : d.han && d.han < Date.now() ? T.quaHanDai : '';
    if (chan) return void trang(the(`<h2>${esc(d.ten)}</h2><p>${chan}</p>`), true);
    const nhap = docNhap(d._id);
    if (d.phut && !nhap.bd) return void trang(the(`<h2>${esc(d.ten)}</h2><p>${nhanDe(d)}</p><p>${f(T.batDauNhac, { n: d.phut })}</p><div class="kt-nut"><button type="button" class="h-btn solid" data-kttx="batdau">${T.batDau}</button></div>`), true);
    veLam(d, nhap);
  }
  function veLam(de, nhap) {
    const id = de._id, het = Math.min(de.phut ? nhap.bd + de.phut * 60000 : Infinity, de.han || Infinity);
    const el = trang(the(`<div class="e-top"><div><h2>${esc(de.ten)}</h2><p>${nhanDe(de)}</p></div>${de.phut ? `<p class="e-clock">${T.con} <b></b></p>` : ''}</div>
      ${de.tep?.length ? `<h3>📎 ${T.tepDeHS}</h3>${dsTep(de.tep)}` : ''}
      ${de.tn?.length ? `<h3>${T.phanTN} (${f(T.diemX, { d: so(de.dtn) })})</h3>${de.tn.map((x, i) => cauTN(x, i, nhap.chon?.[i], true)).join('')}` : ''}
      ${de.tl?.length ? `<h3>${T.phanTL}</h3>${de.tl.map((x, i) => `<div class="kt-cau"><p><b>${f(T.cauN, { n: i + 1 })}</b> <small>(${f(T.diemX, { d: so(x.d) })})</small></p>${noiCau(x)}${BaiLam.khung(`kt:${id}:${i}`, true, f(T.cauN, { n: i + 1 }), { dau: T.baiLamCuaEm })}</div>`).join('')}` : ''}
      <div class="kt-nut"><button type="button" class="h-btn solid" data-kttx="nopde">${T.nopBai}</button></div><p class="kt-tt" role="status"></p>`, 'kt-lam'), true);
    el.querySelectorAll('.kt-lam > .e-q input').forEach(r => r.addEventListener('change', () => { (nhap.chon ||= [])[+r.dataset.i] = +r.value; luuNhap(id, nhap); }));
    if (het < Infinity) {
      const dem = () => {
        const s = Math.max(0, Math.round((het - Date.now()) / 1000)), b = el.querySelector('.e-clock b');
        if (b) b.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        if (!s) { clearInterval(dong); nopDe(de, true); }
      };
      dong = setInterval(dem, 1000);
      dem();
    }
  }
  async function nopDe(de, tuDong) {
    const u = Auth.user(), nut = goc().querySelector('[data-kttx="nopde"]');
    if (!nut || nut.disabled) return;
    BaiLam.dong();
    const nhap = docNhap(de._id), chonTN = (de.tn || []).map((_, i) => nhap.chon?.[i] ?? -1);
    const hop = [...goc().querySelectorAll('.kt-cau .bl')];
    const tl = (de.tl || []).map((_, i) => ({ nd: hop[i] ? BaiLam.noiDung(hop[i]) : [] }));
    const trong = chonTN.filter(x => x < 0).length + tl.filter(x => rong(x.nd)).length;
    if (!tuDong && !nut.dataset.chac) { nut.dataset.chac = 1; nut.textContent = T.nopChac; bao(trong ? f(T.conTrong, { n: trong }) : T.nopXong); return; }
    nut.disabled = true; bao(T.dangNop);
    try {
      await TaiKhoan.nopBai(u.id, { loai: 'kt', id: de._id, ten: u.name, lop: u.cls, td: de.ten, chon: chonTN, tl, bd: nhap.bd || 0 });
      clearInterval(dong);
      xoaNhapDe(de);
      ve(); scrollTo(0, 0); goc().scrollTop = 0;
    } catch (e) { nut.disabled = false; bao(e.message === 'PERMISSION_DENIED' ? T.khongNop : loi(e)); }
  }
  function veKetQua(de, n, c) {
    trang(the(`<div class="e-top"><div><h2>${esc(de.ten)}</h2><p>${f(T.daNopLuc, { g: gio(n.luc) })}</p></div>${c ? `<p class="e-score"><b>${so(c.diem)}</b>/10</p>` : ''}</div>
      ${c ? `${c.nx ? `<p class="kt-nx"><b>${T.nhanXet}:</b> ${rich(c.nx)}</p>` : ''}${dsTep(c.tep)}` : `<p class="kt-canh">${T.choTra}</p>`}
      ${de.tep?.length ? `<h3>📎 ${T.tepDeHS}</h3>${dsTep(de.tep)}` : ''}
      ${de.tn?.length ? `<h3>${T.phanTN}${c ? `: ${so(c.dtn)}/${so(de.dtn)}` : ''}</h3>${de.tn.map((x, i) => cauTN(x, i, n.chon?.[i], false, c?.dung?.[i]) + (c?.gt?.[i] ? `<p class="e-why">${T.giaiThich}: ${rich(c.gt[i])}</p>` : '')).join('')}` : ''}
      ${de.tl?.length ? `<h3>${T.phanTL}</h3>${de.tl.map((x, i) => `<div class="kt-cau"><p><b>${f(T.cauN, { n: i + 1 })}</b> <small>(${c ? `${so(c.dcau?.[i] ?? 0)}/` : ''}${f(T.diemX, { d: so(x.d) })})</small></p>${noiCau(x)}<p class="kt-nhan">${T.baiEm}</p>${BaiLam.ve(n.tl?.[i]?.nd)}${c?.sua?.[i]?.nd?.length ? `<p class="kt-nhan">${T.thaySua}</p>${BaiLam.ve(c.sua[i].nd)}` : ''}</div>`).join('')}` : ''}`, 'kt-kq'), true);
  }

  /* ---- Bấm, gõ ---- */
  async function bam(b) {
    const v = b.dataset.kttx, id = b.closest('.kt-de')?.dataset.id;
    if (v === 'dangnhap') return Auth.open();
    if (v === 'lai') return ve();
    if (v === 'ds') return toi({ t: 'ds' });
    if (v === 'moi') return toi({ t: 'soan' });
    if (v === 'soan') return toi({ t: 'soan', id });
    if (v === 'cham') return toi({ t: 'cham', id });
    if (v === 'cham-lai') return toi({ t: 'cham', id: man.id });
    if (v === 'bai') return toi({ t: 'mo', id });
    if (v === 'mot') return toi({ t: 'mot', id: man.id, nop: b.dataset.nop });
    if (v === 'giao' || v === 'thuhoi') {
      khoaNut(true);
      try { await TaiKhoan.datCong(id, v === 'giao'); man.bao = v === 'giao' ? T.daGiao : ''; ve(); } catch (e) { khoaNut(false); bao(loi(e)); }
      return;
    }
    if (v === 'xoade') return void (bamHaiLan(b, T.xoaDeChac) && xoaDeThat(id));
    if (v === 'sodiem') return taiSoDiem();
    if (v === 'sodiem1') return taiSoDiem(man.id);
    if (v === 'chamhet') return chamHet();
    if (v === 'luucham' || v === 'luutiep') return luuMot(v === 'luutiep');
    if (v === 'lamlai') {
      if (!bamHaiLan(b, T.lamLaiChac)) return;
      khoaNut(true);
      try { await TaiKhoan.xoaNop(man.h.n._id, man.h.c?.tep || []); toi({ t: 'cham', id: man.id }); } catch (e) { khoaNut(false); bao(loi(e)); }
      return;
    }
    if (v === 'suacau') {
      const i = +b.dataset.i;
      b.parentElement.innerHTML = BaiLam.khung(`sua:${man.h.n._id}:${i}`, true, man.h.ten, { dau: T.thaySua, init: man.h.n.tl?.[i]?.nd });
      return;
    }
    if (v === 'batdau') { const nhap = docNhap(man.id); nhap.bd = Date.now(); luuNhap(man.id, nhap); return ve(); }
    if (v === 'nopde') return nopDe(man.de, false);
    if (v === 'giaoluu') return luuBan(true);
    if (v === 'luunhap') return luuBan(false);
    themCau(v, b);
  }
  let daNghe = false;
  function nghe() {
    if (daNghe) return;
    daNghe = true;
    const el = goc(), cuaMinh = () => el.querySelector('.kt-trang');
    ganTep(el);
    BaiLam.gan(el);
    el.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || !cuaMinh()) return;
      if (b.dataset.kttx) return void bam(b);
      if (b.dataset.tp !== 'xoa' || (man.t !== 'soan' && man.t !== 'mot')) return;
      const li = b.closest('.tp'), ds = man.t === 'soan' ? man.ban.tep : man.tep, bo = man.t === 'soan' ? man.ban.boTep : man.bo;
      if (!bamHaiLan(b, T.xoaChac)) return;
      const i = ds.findIndex(m => m.id === li.dataset.tep);
      if (i >= 0) bo.push(...ds.splice(i, 1));
      li.remove();
    });
    el.addEventListener('input', e => { if (!cuaMinh()) return; if (man.t === 'soan' && man.ban && !e.target.closest('.bl')) nhapSoan(e.target); else if (man.t === 'mot') tinhTong(); });
    el.addEventListener('change', e => {
      const x = e.target;
      if (!cuaMinh()) return;
      if (x.type === 'file') {
        if (man.t === 'soan') { man.ban.tepMoi.push(...x.files); veBan(); }
        else if (man.t === 'mot') { man.moi.push(...x.files); x.value = ''; el.querySelector('.ch-tep .tp-cho').innerHTML = man.moi.map(y => `<li>📎 ${esc(y.name)} <small>${T.choGui}</small></li>`).join(''); }
        return;
      }
      if (man.t === 'soan' && ['muc', 'bank'].includes(x.dataset.tam)) { man.ban.tam[x.dataset.tam] = x.value; if (x.dataset.tam === 'muc') man.ban.tam.cau = 0; veBan(); }
    });
  }

  return { open, stop };
})();
