/* Tệp sinh tự động bởi i18n/build.mjs từ js/bai-lam.js – đừng sửa trực tiếp. */
/* Khung "Bài làm của em" dưới mỗi bài tập: gõ chữ như viết vở, chèn công thức bằng bộ gõ toán MathLive (chỉ tải khi cần).
   Bài làm lưu ngay trên máy, tách theo tài khoản, dưới dạng [chữ, {m: công thức}] chứ không lưu mã HTML. */
const BaiLam = (() => {
  const EN = typeof window !== 'undefined' && window.HH7_LANG === 'en';
  const T = {
    tieuDe: 'Your work', lamBai: '✏️ Work on it here', goi: 'Tap here and type your solution…',
    xoa: 'Clear my work', xoaChac: 'Tap again to clear', daLuu: 'Saved on this device', khongLuu: 'Not saved: the browser is blocking storage',
    goCT: '∑ Type a formula', suaCT: 'Tap to edit the formula', congCu: 'Maths typing tools', oCT: 'Formula box',
    meo: 'Type / for a fraction, ^ for a power, sqrt for a root; press → to leave a box. Press Enter to add it to your work.',
    dua: 'Add to my work', capNhat: 'Update', boCT: 'Delete formula', banPhim: 'Maths keyboard', dong: 'Close',
    dangMo: 'Opening the formula editor…', loiMo: 'The formula editor did not open. Check your connection and try again.', hinh: 'Shapes, sets'
  };
  /* Nút mẫu công thức: [hình trên nút, mẫu đưa vào ô gõ, tên] và các kí hiệu chèn thẳng vào dòng chữ. */
  const MAU = [
    ['\\frac{a}{b}', '\\frac{#?}{#?}', 'Fraction'], ['x^{n}', '#?^{#?}', 'Power'], ['\\sqrt{x}', '\\sqrt{#?}', 'Square root'],
    ['|x|', '\\left|#?\\right|', 'Absolute value'], ['\\widehat{ABC}', '\\widehat{#?}', 'Angle symbol']
  ];
  const KI_HIEU = ['·', ':', '≠', '≈', '≤', '≥', '±', '°', '∈', '∉', '⊂', 'ℕ', 'ℤ', 'ℚ', 'ℝ', 'π', 'Δ', '⊥', '∥', '⇒', '⇔'];

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const kho = () => 'hh7.' + Auth.key('bailam');
  const docKho = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };

  /* MathLive viết vài lệnh mà KaTeX không có: đổi sang lệnh tương đương trước khi vẽ. */
  const chuan = t => t.replace(/\\placeholder(\[[^\]]*\])?(\{[^}]*\})?/g, '\\square ').replace(/\\mleft/g, '\\left').replace(/\\mright/g, '\\right')
    .replace(/\\differentialD/g, '{d}').replace(/\\exponentialE/g, '{e}').replace(/\\imaginaryI/g, '{i}');
  const katexHTML = t => typeof katex === 'undefined' ? esc(t) : katex.renderToString(chuan(t), { throwOnError: false, strict: 'ignore' });
  const chipHTML = (t, xem) => `<span class="bl-ct" contenteditable="false" data-tex="${esc(t)}"${xem ? '' : ` title="${T.suaCT}"`}>${katexHTML('\\displaystyle ' + t)}</span>`;
  const chuoi = (d, xem) => (Array.isArray(d) ? d : []).map(x => typeof x === 'string' ? esc(x).replace(/\n/g, '<br>') : chipHTML(String(x?.m || ''), xem)).join('');
  const sangHTML = d => chuoi(d) + (Array.isArray(d) && d.length && typeof d.at(-1) !== 'string' ? '&#8203;' : '');

  /* Đọc nội dung ô viết thành mảng để lưu. */
  function noiDung(vo) {
    const ra = [];
    const chu = s => { if (!s) return; if (typeof ra.at(-1) === 'string') ra[ra.length - 1] += s; else ra.push(s); };
    const di = n => {
      for (const c of n.childNodes) {
        if (c.nodeType === 3) chu(c.data.replace(/\u00a0/g, ' ').replace(/\u200b/g, ''));
        else if (c.nodeName === 'BR') chu('\n');
        else if (c.classList?.contains('bl-ct')) ra.push({ m: c.dataset.tex });
        else { if (/^(DIV|P|LI)$/.test(c.nodeName) && ra.length && !(typeof ra.at(-1) === 'string' && ra.at(-1).endsWith('\n'))) chu('\n'); di(c); }
      }
    };
    di(vo);
    while (typeof ra.at(-1) === 'string') { const s = ra.at(-1).replace(/\s+$/, ''); if (s) { ra[ra.length - 1] = s; break; } ra.pop(); }
    return ra;
  }

  /* opt.dau: tên ô; opt.init: nội dung điền sẵn khi chưa gõ gì; opt.goi: dòng gợi ý. */
  const khung = (key, mo, ten, opt = {}) => {
    const nhap = docKho(kho())[key], d = nhap || opt.init || [], an = !mo && !d.length, dau = opt.dau || T.tieuDe;
    return `<div class="bl${an ? ' dong' : ''}" data-bl="${esc(key)}">${an ? `<button type="button" class="bl-mo">${T.lamBai}</button>` : ''}<div class="bl-than">
      <div class="bl-dau"><b>${dau}</b><span class="bl-tt" aria-live="polite"></span><button type="button" class="bl-xoa"${nhap ? '' : ' hidden'}>${T.xoa}</button></div>
      <div class="bl-vo" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${dau}: ${esc(ten)}" data-goi="${opt.goi || T.goi}" spellcheck="false">${sangHTML(d)}</div>
      <div class="bl-nut"><button type="button" class="bl-ct-moi">${T.goCT}</button></div></div></div>`;
  };
  const ve = d => `<div class="bl-xem">${chuoi(d, true)}</div>`;
  const xoaNhap = key => { const k = kho(), tat = docKho(k); if (key in tat) { delete tat[key]; try { localStorage.setItem(k, JSON.stringify(tat)); } catch { /* trình duyệt chặn */ } } };

  /* ---- Lưu ---- */
  let cho = null, hen = 0;
  const trangThai = (box, s) => { box.querySelector('.bl-tt').textContent = s; };
  function luuNgay() {
    if (!cho) return;
    const { vo, k } = cho, box = vo.closest('.bl'); cho = null; clearTimeout(hen);
    const d = noiDung(vo), tat = docKho(k);
    if (d.length) tat[box.dataset.bl] = d; else delete tat[box.dataset.bl];
    try { localStorage.setItem(k, JSON.stringify(tat)); trangThai(box, d.length ? T.daLuu : ''); } catch { trangThai(box, T.khongLuu); }
    box.querySelector('.bl-xoa').hidden = !d.length;
  }
  /* Giữ khoá của người đang học ngay lúc gõ, để đổi tài khoản không ghi nhầm sang người khác. */
  const luu = vo => { if (cho && cho.vo !== vo) luuNgay(); clearTimeout(hen); cho = { vo, k: kho() }; hen = setTimeout(luuNgay, 400); };

  /* ---- Con trỏ và việc chèn ---- */
  let chon = null; // chỗ con trỏ đứng lần cuối trong một ô viết
  function veCho(vo) {
    let r = chon && chon.vo === vo && vo.contains(chon.r.startContainer) ? chon.r : null;
    vo.focus({ preventScroll: true });
    if (!r) { r = document.createRange(); r.selectNodeContents(vo); r.collapse(false); }
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    return r;
  }
  const chenChu = (vo, s) => { veCho(vo); document.execCommand('insertText', false, s); };
  function chenCT(vo, tex) {
    const r = veCho(vo); r.deleteContents();
    const t = document.createElement('template'); t.innerHTML = chipHTML(tex);
    const chip = t.content.firstChild, sau = document.createTextNode('\u200b');
    r.insertNode(chip); chip.after(sau);
    r.setStart(sau, 1); r.collapse(true);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r); chon = { vo, r: r.cloneRange() };
    luu(vo);
  }

  /* ---- Bộ gõ công thức ---- */
  let hua = null, bang = null, mf = null, dich = null;
  function caiDat() {
    MathfieldElement.soundsDirectory = null; MathfieldElement.fontsDirectory = null; // chữ toán dùng chung phông KaTeX đã nạp
    MathfieldElement.decimalSeparator = EN ? '.' : ',';
    const k = window.mathVirtualKeyboard, p = (latex, insert, width) => ({ latex, insert, ...(width ? { width } : {}) }), S = '[separator-5]';
    const cuoi = ['[left]', '[right]', '[backspace]', '[return]'];
    k.layouts = [
      { label: '123', rows: [
        ['7', '8', '9', ':', S, p('\\frac{\\Box}{\\Box}', '\\frac{#@}{#?}'), p('x^{\\Box}', '#@^{#?}')],
        ['4', '5', '6', '\\cdot', S, p('\\sqrt{\\Box}', '\\sqrt{#0}'), p('x^2', '#@^2')],
        ['1', '2', '3', '-', S, p('(\\Box)', '\\left(#0\\right)'), p('|x|', '\\left|#0\\right|')],
        ['0', '[.]', '=', '+', S, ...cuoi]] },
      { label: T.hinh, rows: [
        [p('\\widehat{ABC}', '\\widehat{#0}', 1.5), '\\Delta', '\\perp', '\\parallel', p('\\Box^\\circ', '#@^{\\circ}'), '\\pi', '\\%', '\\pm'],
        ['\\in', '\\notin', '\\subset', '\\mathbb{N}', '\\mathbb{Z}', '\\mathbb{Q}', '\\mathbb{R}', '\\approx'],
        ['<', '>', '\\le', '\\ge', '\\ne', '\\Rightarrow', '\\Leftrightarrow'],
        ['x', 'y', 'A', 'B', 'C', S, ...cuoi]] },
      'alphabetic'];
    /* Bàn phím toán che phần dưới màn hình nên chừa thêm chỗ để cuộn ô gõ lên trên. */
    k.addEventListener('geometrychange', () => {
      const h = k.visible ? k.boundingRect.height : 0;
      document.body.classList.toggle('bl-kb', h > 0);
      document.body.style.setProperty('--kb', h + 'px');
      if (h && bang?.isConnected) bang.scrollIntoView({ block: 'center' });
    });
  }
  const taiBoGo = () => hua ||= new Promise((xong, loi) => {
    if (window.MathfieldElement) return xong();
    const s = document.createElement('script'); s.src = 'vendor/mathlive/mathlive.min.js';
    s.onload = () => xong(); s.onerror = () => { s.remove(); loi(new Error('mathlive')); };
    document.head.append(s);
  }).then(caiDat).catch(e => { hua = null; throw e; });

  function dongBang() {
    if (!bang) return;
    window.mathVirtualKeyboard?.hide();
    document.body.classList.remove('bl-kb');
    bang.remove(); bang = mf = dich = null;
  }
  async function moBang(box, mau, chip) {
    const vo = box.querySelector('.bl-vo');
    if (!window.MathfieldElement) trangThai(box, T.dangMo);
    try { await taiBoGo(); } catch { return trangThai(box, T.loiMo); }
    if (!box.isConnected) return;
    trangThai(box, ''); dongBang();
    bang = document.createElement('div'); bang.className = 'bl-bang';
    bang.innerHTML = `<div class="bl-o"></div><p class="bl-meo">${T.meo}</p><div class="bl-nut">
      <button type="button" class="bl-chen">${chip ? T.capNhat : T.dua}</button>${chip ? `<button type="button" class="bl-bo-ct">${T.boCT}</button>` : ''}
      <button type="button" class="bl-kb-nut">${T.banPhim}</button><button type="button" class="bl-dong">${T.dong}</button></div>`;
    mf = new MathfieldElement(); mf.className = 'bl-mf'; mf.setAttribute('aria-label', T.oCT);
    bang.querySelector('.bl-o').append(mf);
    vo.after(bang); // ngay dưới ô viết để em vẫn thấy bài mình đang làm
    dich = { vo, chip: chip || null };
    mf.menuItems = [];
    if (chip) mf.value = chip.dataset.tex; else if (mau) mf.insert(mau, { selectionMode: 'placeholder' });
    /* Enter hoặc phím ↵ trên bàn phím toán: đưa vào bài. Rời ô cũng phát "change" nên phải xét còn đang gõ không. */
    mf.addEventListener('change', () => { if (document.activeElement === mf) setTimeout(xong, 0); });
    mf.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); dongBang(); veCho(vo); } });
    mf.focus();
    bang.scrollIntoView({ block: 'nearest' });
  }
  function xong() {
    if (!mf || !dich) return;
    const tex = mf.value.trim(), { vo, chip } = dich;
    /* Còn trơ khung mẫu, chưa điền gì thì coi như bỏ trống. */
    const rong = !tex.replace(/\\placeholder(\[[^\]]*\])?(\{[^}]*\})?/g, '').replace(/\\(d?frac|sqrt|widehat|left|right)/g, '').replace(/[{}^_|\s()]/g, '');
    dongBang();
    if (!vo.isConnected) return;
    if (rong) return void veCho(vo);
    if (chip?.isConnected) { chip.dataset.tex = tex; chip.innerHTML = katexHTML('\\displaystyle ' + tex); veCho(vo); luu(vo); } else chenCT(vo, tex);
  }

  /* ---- Thanh công cụ: hiện dưới ô viết từ lần đầu em bấm vào ô đó ---- */
  let cc = null;
  function thanhCongCu(box) {
    if (box.querySelector('.bl-cc')) return;
    if (!cc) {
      cc = document.createElement('div'); cc.className = 'bl-cc'; cc.setAttribute('role', 'toolbar'); cc.setAttribute('aria-label', T.congCu);
      cc.innerHTML = MAU.map(([xem, , ten], i) => `<button type="button" data-mau="${i}" title="${ten}" aria-label="${ten}">${katexHTML(xem)}</button>`).join('')
        + KI_HIEU.map(k => `<button type="button" data-ki="${k}">${k}</button>`).join('');
    }
    box.querySelector('.bl-than > .bl-nut').after(cc.cloneNode(true));
  }

  function xoa(box, b) {
    if (!b.dataset.chac) {
      b.dataset.chac = 1; b.textContent = T.xoaChac;
      return void setTimeout(() => { delete b.dataset.chac; b.textContent = T.xoa; }, 4000);
    }
    delete b.dataset.chac; b.textContent = T.xoa;
    const vo = box.querySelector('.bl-vo');
    if (dich?.vo === vo) dongBang();
    vo.innerHTML = ''; chon = null; luu(vo); luuNgay();
  }

  const daGan = new WeakSet();
  function gan(page) {
    if (!page || daGan.has(page)) return;
    daGan.add(page);
    const oViet = e => e.target.closest?.('.bl-vo');
    page.addEventListener('focusin', e => { const vo = oViet(e); if (vo) thanhCongCu(vo.closest('.bl')); });
    page.addEventListener('focusout', e => { if (oViet(e)) luuNgay(); });
    /* Xuống dòng và dán chỉ thêm chữ thường, không kéo theo khung, màu của nơi khác. */
    page.addEventListener('beforeinput', e => { if (oViet(e) && e.inputType === 'insertParagraph') { e.preventDefault(); document.execCommand('insertLineBreak'); } });
    page.addEventListener('paste', e => { if (!oViet(e)) return; e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
    page.addEventListener('drop', e => { if (oViet(e)) e.preventDefault(); });
    page.addEventListener('input', e => {
      const vo = oViet(e); if (!vo) return;
      if (e.inputType?.startsWith('delete') && !vo.textContent.trim() && !vo.querySelector('.bl-ct')) vo.innerHTML = '';
      luu(vo);
    });
    /* Bấm nút công cụ không làm mất con trỏ trong ô viết. */
    page.addEventListener('mousedown', e => { if (e.target.closest('.bl-cc button, .bl-ct-moi, .bl-ct')) e.preventDefault(); });
    page.addEventListener('click', e => {
      const box = e.target.closest('.bl'); if (!box) return;
      const vo = box.querySelector('.bl-vo'), ct = e.target.closest('.bl-ct');
      if (ct) return void moBang(box, '', ct);
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('bl-mo')) { box.classList.remove('dong'); b.remove(); vo.focus(); }
      else if (b.classList.contains('bl-ct-moi')) moBang(box, '');
      else if (b.dataset.mau !== undefined) moBang(box, MAU[+b.dataset.mau][1]);
      else if (b.dataset.ki) chenChu(vo, b.dataset.ki);
      else if (b.classList.contains('bl-chen')) xong();
      else if (b.classList.contains('bl-dong')) { dongBang(); veCho(vo); }
      else if (b.classList.contains('bl-bo-ct')) { const c = dich?.chip; dongBang(); c?.remove(); veCho(vo); luu(vo); }
      else if (b.classList.contains('bl-kb-nut') && mf) { const k = window.mathVirtualKeyboard; mf.focus(); if (k.visible) k.hide(); else k.show(); }
      else if (b.classList.contains('bl-xoa')) xoa(box, b);
    });
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('selectionchange', () => {
      const s = getSelection(); if (!s.rangeCount) return;
      const r = s.getRangeAt(0), n = r.startContainer, vo = (n.nodeType === 1 ? n : n.parentElement)?.closest('.bl-vo');
      if (vo) chon = { vo, r: r.cloneRange() };
    });
    document.addEventListener('DOMContentLoaded', () => { const p = document.getElementById('page'); if (p) gan(p); });
    addEventListener('pagehide', luuNgay);
  }

  return { khung, ve, gan, xoaNhap, noiDung: box => noiDung(box.querySelector('.bl-vo')), dong: () => { luuNgay(); dongBang(); } };
})();
