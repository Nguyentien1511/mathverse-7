/* Đọc danh sách lớp thầy cô đưa lên: tệp Excel (.xlsx), CSV, văn bản hoặc chữ dán từ Excel.
   Tệp chỉ được đọc trong trình duyệt, không gửi đi đâu.
   Kết quả: { list: [[họ tên, lớp]], skipped: số dòng bỏ qua, noClass: số em chưa biết lớp }. */
const Roster = (() => {
  const MAX = 2000;
  const tidy = s => String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim().replace(/^'(?=[=+\-@])/, '');
  const fold = s => tidy(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

  /* ---- Chữ: CSV, hoặc các ô dán từ Excel ---- */
  function decode(bytes) {
    if (bytes[0] === 0xFF && bytes[1] === 0xFE) return new TextDecoder('utf-16le').decode(bytes);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { return new TextDecoder('windows-1258').decode(bytes); }
  }
  function textRows(text) {
    text = text.replace(/^\uFEFF/, '');
    const head = text.split(/\r?\n/).slice(0, 8).join('\n'), times = c => head.split(c).length - 1;
    const sep = times('\t') ? '\t' : times(';') && times(';') >= times(',') ? ';' : times(',') ? ',' : '\t';
    const rows = []; let row = [], cell = '', quoted = false;
    for (let i = 0; i < text.length && rows.length < MAX + 50; i++) {
      const c = text[i];
      if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
      else if (c === '"' && !cell) quoted = true;
      else if (c === sep) { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }

  /* ---- Excel .xlsx là một tệp nén zip chứa các tệp XML ---- */
  async function unzip(buf) {
    const v = new DataView(buf), u8 = new Uint8Array(buf), files = new Map();
    let end = buf.byteLength - 22;
    while (end >= 0 && v.getUint32(end, true) !== 0x06054b50) end--;
    if (end < 0) throw new Error('zip');
    let at = v.getUint32(end + 16, true);
    for (let i = v.getUint16(end + 10, true); i > 0 && v.getUint32(at, true) === 0x02014b50; i--) {
      const method = v.getUint16(at + 10, true), size = v.getUint32(at + 20, true), n = v.getUint16(at + 28, true), local = v.getUint32(at + 42, true);
      const start = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true);
      files.set(new TextDecoder().decode(u8.subarray(at + 46, at + 46 + n)), { method, data: u8.subarray(start, start + size) });
      at += 46 + n + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
    }
    return async name => {
      const f = files.get(name);
      if (!f) return null;
      return f.method ? new Response(new Blob([f.data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(f.data);
    };
  }
  const xml = s => new DOMParser().parseFromString(s, 'application/xml');
  const tags = (node, name) => [...node.getElementsByTagNameNS('*', name)];
  const words = el => tags(el, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('');
  const column = ref => [...(/^[A-Z]+/.exec(ref)?.[0] || 'A')].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
  /* Đọc mọi trang tính đang hiện: nhiều trường để mỗi lớp một trang. */
  async function xlsxSheets(buf) {
    const read = await unzip(buf), book = await read('xl/workbook.xml');
    if (!book) throw new Error('xlsx');
    const target = new Map(tags(xml(await read('xl/_rels/workbook.xml.rels') || '<r/>'), 'Relationship').map(r => [r.getAttribute('Id'), r.getAttribute('Target') || '']));
    const sharedXml = await read('xl/sharedStrings.xml'), shared = sharedXml ? tags(xml(sharedXml), 'si').map(words) : [];
    const out = [];
    for (const sheet of tags(xml(book), 'sheet')) {
      if (/hidden/i.test(sheet.getAttribute('state') || '')) continue;
      const path = target.get(sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || sheet.getAttribute('r:id')) || '';
      const data = await read(path.startsWith('/') ? path.slice(1) : `xl/${path}`);
      if (!data) continue;
      const rows = tags(xml(data), 'row').slice(0, MAX + 50).map(r => {
        const row = [];
        for (const c of tags(r, 'c')) {
          const type = c.getAttribute('t'), value = tags(c, 'v')[0]?.textContent ?? '';
          row[c.getAttribute('r') ? column(c.getAttribute('r')) : row.length] = type === 's' ? shared[+value] ?? '' : type === 'inlineStr' ? words(c) : value;
        }
        return Array.from(row, x => x ?? '');
      });
      out.push({ name: sheet.getAttribute('name') || '', rows });
    }
    return out;
  }

  /* ---- Tìm cột họ tên và cột lớp ---- */
  const CLASS = /^\d{1,2} ?\p{L}\d{0,2}$/u;
  /* “Lớp 7A” cũng là 7A. */
  const boChuLop = s => s.replace(/(^|[^\p{L}])(?:lớp|lop|class)[\s:.]*(?=\d)/giu, '$1');
  const FULL = /^(ho (va )?ten( hoc sinh)?|ho, ?ten|ten hoc sinh|hoc sinh|full ?name|student( name)?|name)$/;
  const NOT_A_PERSON = /^(giao vien|gvcn|tong |nguoi lap|hieu truong|danh sach|truong |so giao duc|phong giao duc|cong hoa|doc lap)/;
  const isName = s => s.length >= 2 && s.length <= 50 && /\p{L}/u.test(s) && !/[\d:|<>@]/.test(s) && !CLASS.test(s);
  /* Có dòng tiêu đề: nhận cột “Họ và tên”, hoặc hai cột “Họ đệm” và “Tên”. */
  function byHeader(rows) {
    for (let i = 0; i < Math.min(rows.length, 15); i++) {
      const head = rows[i].map(fold), find = re => head.findIndex(x => re.test(x));
      const full = find(FULL), family = find(/^(ho( va)?( ten)? dem|ho)$/), given = find(/^ten$/), cls = find(/^(lop|class)$/);
      if (family >= 0 && given >= 0) return { row: i, name: [family, given], cls };
      if (full >= 0 || given >= 0) return { row: i, name: [full >= 0 ? full : given], cls };
    }
    return null;
  }
  /* Không có dòng tiêu đề: cột có nhiều tên người nhất, cột có nhiều tên lớp nhất. */
  function byContent(rows) {
    const width = Math.max(0, ...rows.map(r => r.length));
    const count = test => Array.from({ length: width }, (_, c) => rows.filter(r => test(tidy(r[c]))).length);
    const top = list => list.length && Math.max(...list) ? list.indexOf(Math.max(...list)) : -1;
    const long = top(count(s => isName(s) && s.includes(' ')));
    return { row: -1, name: [long >= 0 ? long : top(count(isName))], cls: top(count(s => CLASS.test(boChuLop(s)))) };
  }
  function students(sheets, typed) {
    const list = [], seen = new Set();
    let skipped = 0, noClass = 0;
    for (const sheet of sheets) {
      const rows = sheet.rows.filter(r => r.some(x => tidy(x)));
      if (!rows.length) continue;
      const col = byHeader(rows) || byContent(rows);
      /* Lớp ghi ở tiêu đề phía trên (“Danh sách lớp 7A1”) hoặc ở tên trang tính. */
      const title = /l(?:ớ|o)p\s*:?\s*(\d{1,2} ?\p{L}\d{0,2})(?![\p{L}\d])/iu.exec(rows.slice(0, col.row + 1).map(r => r.map(tidy).join(' ')).join(' '))?.[1];
      const tab = /^(?:l(?:ớ|o)p\s*)?(\d{1,2} ?\p{L}\d{0,2})$/iu.exec(tidy(sheet.name))?.[1];
      for (const r of rows.slice(col.row + 1)) {
        const name = tidy(col.name.map(c => r[c] ?? '').join(' ')).replace(/^\d+\s*[.)-]\s*/, '');
        if (!name) continue;
        if (!isName(name) || FULL.test(fold(name)) || NOT_A_PERSON.test(fold(name))) { skipped++; continue; }
        const cls = boChuLop(tidy(col.cls >= 0 ? r[col.cls] : '') || title || tab || tidy(typed));
        if (!cls) { noClass++; continue; }
        const key = `${name}|${cls.replace(/\s/g, '')}`.toLocaleLowerCase('vi');
        if (!seen.has(key) && list.length < MAX) { seen.add(key); list.push([name, cls.replace(/\s/g, '').toLocaleUpperCase('vi')]); }
      }
    }
    return { list, skipped, noClass };
  }

  async function fromFile(file, typed) {
    if (file.size > 5e6) throw new Error('to');
    const buf = await file.arrayBuffer(), u8 = new Uint8Array(buf);
    if (u8[0] === 0x50 && u8[1] === 0x4B) return students(await xlsxSheets(buf), typed);
    if (u8[0] === 0xD0 && u8[1] === 0xCF) throw new Error('xls');
    return students([{ name: file.name.replace(/\.\w+$/, ''), rows: textRows(decode(u8)) }], typed);
  }
  return { fromFile, fromText: (text, typed) => students([{ name: '', rows: textRows(text) }], typed) };
})();
