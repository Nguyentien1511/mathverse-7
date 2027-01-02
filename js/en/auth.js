/* Tệp sinh tự động bởi i18n/build.mjs từ js/auth.js – đừng sửa trực tiếp. */
/* Tài khoản, phân quyền giáo viên – học sinh và nhật kí học tập.
   Dữ liệu nằm trong trình duyệt của máy này; chỉ gửi đi khi giáo viên bật gom kết quả (dong-bo.js).
   Đây là phân quyền giao diện cho lớp học, không phải bảo mật chống can thiệp. */
const Auth = (() => {
  const P = 'hh7.', SES = 'hh7.session', IDLE = 30 * 60000, LIMIT = 8000;
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(P + k)) ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch { return false; } };
  const del = k => { try { localStorage.removeItem(P + k); } catch { /* trình duyệt chặn */ } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const clean = s => String(s || '').normalize('NFC').trim().replace(/\s+/g, ' ');
  /* “Lớp 7A”, “lop 7a”, “Class 7A” đều là 7A: bỏ chữ “lớp” đứng ngay trước số. */
  const boChuLop = s => s.replace(/(^|[^\p{L}])(?:lớp|lop|class)[\s:.]*(?=\d)/giu, '$1');
  const cleanClass = s => boChuLop(clean(s)).replace(/\s/g, '').toLocaleUpperCase('vi');
  const idOf = (name, cls) => `${clean(name).toLocaleLowerCase('vi')}|${cleanClass(cls).toLocaleLowerCase('vi')}`;
  /* Đưa dấu thanh về cuối mỗi tiếng, để “Hoà” và “Hòa”, “Thuý” và “Thúy” được coi là một. */
  const chuan = id => id.normalize('NFD').split(/([ |])/).map(t => { const thanh = t.match(/[\u0300\u0301\u0303\u0309\u0323]/g); return thanh ? t.replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '') + thanh.join('') : t; }).join('').normalize('NFC');
  /** Mã của em này trong danh sách đang có: theo đúng chữ, theo tên đã được thầy cô gộp, rồi theo cách viết dấu. */
  function tim(a, name, cls) {
    const goc = idOf(name, cls), id = a.alias[goc] || goc;
    if (a.users[id]) return id;
    const c = chuan(id);
    return Object.keys(a.users).find(k => chuan(boChuLop(k)) === c) || id;
  }
  const validName = n => n.length >= 2 && n.length <= 50 && !/[|<>]/.test(n);
  const validClass = c => c.length >= 1 && c.length <= 10 && !/[|<>]/.test(c);

  /* Bản ghi cũ còn ghi “LỚP7A” thì đọc ra là 7A. */
  const accounts = () => {
    const a = get('acc', {}), users = a.users || {}, alias = Object.fromEntries(Object.entries(a.alias || {}).map(([k, v]) => [boChuLop(k), v]));
    for (const u of Object.values(users)) if (u.cls) u.cls = cleanClass(u.cls);
    return { teacher: a.teacher || null, users, alias };
  };
  const saveAccounts = a => set('acc', a);

  /* ---- Mật khẩu và mã PIN: chỉ lưu dạng băm ---- */
  const fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, '0'); };
  const hex = bytes => [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
  async function digest(method, salt, pw) {
    const text = `${salt}:${pw}`;
    if (method === 's' && globalThis.crypto?.subtle) return hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))));
    return fnv(text) + fnv(text + salt);
  }
  async function seal(pw) {
    const salt = hex(crypto.getRandomValues(new Uint8Array(8))), m = globalThis.crypto?.subtle ? 's' : 'f';
    return { m, salt, hash: await digest(m, salt, pw) };
  }
  const opens = async (sealed, pw) => !!sealed && await digest(sealed.m, sealed.salt, pw) === sealed.hash;
  let fails = 0, lockedUntil = 0;
  const wait = () => lockedUntil > Date.now() ? `Too many wrong attempts. Wait ${Math.ceil((lockedUntil - Date.now()) / 1000)} seconds and try again.` : '';
  const wrong = msg => { if (++fails >= 5) { fails = 0; lockedUntil = Date.now() + 30000; return wait(); } return msg; };

  /* ---- Phiên đăng nhập: giữ trong thẻ trình duyệt, đóng thẻ là hết ---- */
  let me = null;
  try { me = JSON.parse(sessionStorage.getItem(SES)); } catch { /* trình duyệt chặn */ }
  if (me && (Date.now() - me.input > IDLE || (me.role === 'hs' && !accounts().users[me.id]))) me = null;
  if (me) me.tick = Date.now();
  if (me?.cls) me.cls = cleanClass(me.cls);
  const keepSession = () => { try { if (me) sessionStorage.setItem(SES, JSON.stringify(me)); else sessionStorage.removeItem(SES); } catch { /* trình duyệt chặn */ } };
  const emit = msg => dispatchEvent(new CustomEvent('hh7:user', { detail: { msg } }));

  /* ---- Nhật kí của học sinh: [thời điểm, loại, đối tượng, giá trị] ---- */
  const events = id => get('ev.' + id, []);
  const saveEvents = (id, list) => set('ev.' + id, list.slice(-LIMIT));
  const hoSo = () => ({ id: me.id, name: me.name, cls: me.cls });
  const tell = (name, detail) => dispatchEvent(new CustomEvent(name, { detail }));
  /* Chưa đăng nhập mà làm bài thì bài không được ghi: nhắc em (chỉ khi thầy cô đang gom kết quả). */
  let lanNhac = 0;
  function nhacKhach() {
    if (typeof Sync === 'undefined' || !Sync.on || Date.now() - lanNhac < 3 * 60000) return;
    lanNhac = Date.now();
    document.getElementById('nhac')?.remove();
    const d = document.createElement('div'); d.id = 'nhac'; d.setAttribute('role', 'alert');
    d.innerHTML = '<p>You are not signed in, so this work is <b>not recorded for your teacher</b>. Sign in and tick it again.</p><div><button type="button" data-vao>Sign in now</button><button type="button" data-bo>Later</button></div>';
    d.onclick = e => { if (e.target.closest('[data-vao]')) { d.remove(); open('hs'); } else if (e.target.closest('[data-bo]')) d.remove(); };
    document.body.append(d);
  }
  function log(type, a, b) {
    if (!me && ((type === 'd' && b) || type === 't')) return nhacKhach();
    if (me?.role !== 'hs') return;
    const list = events(me.id);
    list.push(b === undefined ? [Date.now(), type, a] : [Date.now(), type, a, b]);
    saveEvents(me.id, list);
    tell('hh7:log', { who: hoSo(), e: list[list.length - 1] });
  }
  /* Mục em đang xem trong app: ghi mỗi mục (mỗi mô hình) một lần trong một lượt truy cập. */
  let dangXem = '';
  function xem(muc) {
    dangXem = muc;
    if (me?.role !== 'hs' || !muc || events(me.id).some(e => e[1] === 'v' && e[2] === muc && e[0] >= me.start)) return;
    const list = events(me.id); list.push([Date.now(), 'v', muc]); saveEvents(me.id, list);
    tell('hh7:log', { who: hoSo(), e: list[list.length - 1], quiet: true }); // gửi cùng đợt sau, khỏi tốn một lần gửi riêng
  }
  /* Thời gian học: chỉ tính lúc trang đang hiện và có thao tác trong 3 phút gần nhất. */
  function count() {
    const now = Date.now();
    if (me.seen !== false && now - me.input < 180000) me.sec += Math.min(now - me.tick, 15000) / 1000;
    me.tick = now; me.seen = document.visibilityState === 'visible';
    if (me.role === 'hs') {
      const list = events(me.id), ev = [...list].reverse().find(e => e[1] === 'in' && e[0] === me.start);
      if (ev && ev[3] !== Math.round(me.sec)) { ev[3] = Math.round(me.sec); saveEvents(me.id, list); tell('hh7:log', { who: hoSo(), e: ev, quiet: true }); }
    }
    keepSession();
  }
  function begin(who) {
    document.getElementById('nhac')?.remove();
    if (me) count();
    const now = Date.now();
    me = { ...who, start: now, sec: 0, tick: now, input: now, seen: true };
    if (me.role === 'hs') { const list = events(me.id); list.push([now, 'in', '', 0]); saveEvents(me.id, list); tell('hh7:login', { who: hoSo(), all: list }); }
    keepSession(); emit(); xem(dangXem);
  }
  /* ---- Ghi nhớ đăng nhập (máy riêng của em): còn đến khi em bấm Đăng xuất ---- */
  const remembered = () => { const r = get('nho', null), u = r && accounts().users[r.id]; return u && (coTK() ? u.tk && TaiKhoan.cua(r.id) : u.pin) ? { role: 'hs', id: r.id, name: u.name, cls: u.cls, keep: true } : null; };
  /* Quay lại sau hơn 30 phút là một lượt truy cập mới; không vẽ lại trang đang làm dở. */
  function visit() {
    const now = Date.now();
    Object.assign(me, { start: now, sec: 0, tick: now, input: now, seen: true });
    const list = events(me.id); list.push([now, 'in', '', 0]); saveEvents(me.id, list); tell('hh7:login', { who: hoSo(), all: list });
    keepSession(); xem(dangXem);
  }
  /* Mở lại trang trên máy đã ghi nhớ: mở thêm thẻ hay tải lại trong 30 phút không đếm thành lượt mới. */
  function resume(who) {
    const last = [...events(who.id)].reverse().find(e => e[1] === 'in'), now = Date.now();
    if (!last || now - (last[0] + (last[3] || 0) * 1000) > IDLE) return begin(who);
    me = { ...who, start: last[0], sec: last[3] || 0, tick: now, input: now, seen: true };
    keepSession(); emit();
  }
  function logout(msg) {
    if (!me) return;
    count(); me = null; keepSession(); emit(msg);
  }
  const tick = () => { if (!me) return; if (Date.now() - me.input > IDLE && !me.keep) logout('Signed out automatically after a period of inactivity.'); else count(); };
  setInterval(tick, 10000);
  for (const t of ['pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(t, () => { if (!me) return; if (me.keep && Date.now() - me.input > IDLE) visit(); else me.input = Date.now(); }, { capture: true, passive: true });
  addEventListener('pagehide', tick); document.addEventListener('visibilitychange', tick);

  /* ---- Tài khoản thầy cô cấp (Google Firebase) ---- */
  const coTK = () => typeof TaiKhoan !== 'undefined' && TaiKhoan.on;
  const loiTK = (m, gv) => {
    const sai = gv ? 'Wrong email or password.' : 'Wrong account or password.';
    const chuaBat = 'Email/Password sign-in is not enabled in Firebase.';
    return ({ INVALID_LOGIN_CREDENTIALS: sai, INVALID_PASSWORD: sai, EMAIL_NOT_FOUND: sai, INVALID_EMAIL: sai, MISSING_PASSWORD: sai, USER_DISABLED: 'This account has been disabled.',
      TOO_MANY_ATTEMPTS_TRY_LATER: 'Too many attempts. Wait a few minutes and try again.', mang: 'Could not connect. Check the network and try again.', OPERATION_NOT_ALLOWED: chuaBat, PASSWORD_LOGIN_DISABLED: chuaBat, CONFIGURATION_NOT_FOUND: chuaBat,
      NOT_FOUND: gv ? 'The Firestore database has not been created in Firebase.' : 'This account has no profile. Tell your teacher.',
      PERMISSION_DENIED: gv ? 'This account is not set as the teacher in the security rules.' : 'This account is not allowed yet. Tell your teacher.' })[m] || `Could not sign in (${m}).`;
  };
  async function loginTaiKhoan(code, pw, keep) {
    const ma = String(code).toLowerCase().replace(/[^a-z0-9._-]/g, ''), mk = pw.trim();
    if (!ma) return 'Enter your account, for example 7A01.';
    if (!mk) return 'Enter your password.';
    let s;
    try {
      /* Mật khẩu được phát toàn chữ thường: gõ nhầm chữ hoa vẫn vào được. */
      s = await TaiKhoan.vaoHocSinh(ma, mk).catch(e => {
        if (mk === mk.toLowerCase() || !/^(INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD)$/.test(e.message)) throw e;
        return TaiKhoan.vaoHocSinh(ma, mk.toLowerCase());
      });
    } catch (e) { return loiTK(e.message); }
    return vaoHoc(s, keep);
  }
  /* Google đã nhận tài khoản: ghi vào máy này rồi vào học. */
  function vaoHoc(s, keep) {
    const name = clean(s.name), cls = cleanClass(s.cls), a = accounts(), id = tim(a, name, cls);
    a.users[id] = { ...a.users[id], name, cls, tk: s.code, created: a.users[id]?.created || Date.now() };
    if (!saveAccounts(a)) return 'The browser is blocking storage, so you cannot sign in.';
    TaiKhoan.giu(id, s);
    if (keep) set('nho', { id }); else del('nho');
    begin({ role: 'hs', id, name, cls, keep });
    return '';
  }
  /* Người dùng tự đăng ký tài khoản (kể cả người không có trong danh sách lớp). */
  let moDK = null; // giáo viên có cho đăng ký không: true, false, 'luat-cu'; null là chưa hỏi
  const TEN_DN = /^(?!.*\.\.)[a-z0-9][a-z0-9._-]{1,18}[a-z0-9]$/;
  async function dangKyTK(name, cls, tk, pw, again, keep) {
    name = clean(name); cls = cleanClass(cls); tk = String(tk).trim().toLowerCase(); pw = pw.trim();
    if (!validName(name) || name.length > 40) return 'Enter your full name (40 characters at most).';
    if (cls && !validClass(cls)) return 'The class name is too long. Example: 7A.';
    if (!TEN_DN.test(tk)) return 'A username has 3 to 20 characters: letters without accents, digits, dots or dashes.';
    if (pw.length < 6) return 'The password needs at least 6 characters.';
    if (pw !== again.trim()) return 'The two passwords do not match.';
    let s;
    try { s = await TaiKhoan.dangKy({ tk, password: pw, name, cls }); }
    catch (e) {
      if (e.message === 'EMAIL_EXISTS') return 'This username is taken. Choose another one.';
      if (/^(PERMISSION_DENIED|ADMIN_ONLY_OPERATION)$/.test(e.message)) return 'Registration is not open. Tell your teacher.';
      if (/^TOO_MANY/.test(e.message)) return 'Too many registrations at once. Wait a few minutes and try again.';
      return loiTK(e.message);
    }
    const msg = vaoHoc(s, keep);
    if (!msg) emit('You are registered. Enjoy your learning!');
    return msg;
  }
  async function loginGiaoVienTK(email, pw) {
    const em = String(email).trim().toLowerCase();
    if (!em || !pw) return 'Enter your email and password.';
    try { await TaiKhoan.vaoGiaoVien(em, pw); } catch (e) { return loiTK(e.message, true); }
    del('nho'); begin({ role: 'gv' }); return '';
  }

  /* ---- Đăng nhập ---- */
  async function loginStudent(name, cls, pin, create = false, keep = false) {
    name = clean(name); cls = cleanClass(cls);
    if (!validName(name)) return 'Please enter your full name.';
    if (!validClass(cls)) return 'Please enter your class, e.g. 7A.';
    if (!/^\d{4}$/.test(pin)) return 'The PIN is exactly 4 digits.';
    if (wait()) return wait();
    const a = accounts(), id = tim(a, name, cls), u = a.users[id];
    if (u?.pin) { if (!await opens(u.pin, pin)) return wrong('Wrong PIN. If you forgot it, ask your teacher to reset it.'); }
    else {
      if (!create && !u) return 'new';
      a.users[id] = { ...u, name: u?.name || name, cls: u?.cls || cls, pin: await seal(pin), created: u?.created || Date.now() };
      if (!saveAccounts(a)) return 'The browser is blocking storage, so you cannot sign in.';
    }
    if (keep) set('nho', { id }); else del('nho');
    fails = 0; begin({ role: 'hs', id, name: a.users[id].name, cls: a.users[id].cls, keep });
    return '';
  }
  /* Đăng ký: tên chưa có mã PIN (mới, hoặc có sẵn trong danh sách lớp) thì tạo tài khoản rồi vào học luôn. */
  async function registerStudent(name, cls, pin, again, keep, chao = 'You are registered. Enjoy your learning!') {
    const n = clean(name), c = cleanClass(cls);
    if (validName(n) && validClass(c) && (a => a.users[tim(a, n, c)]?.pin)(accounts())) return 'This name is already registered in this class. Choose “Sign in”.';
    if (/^\d{4}$/.test(pin) && pin !== again) return 'The two PINs do not match.';
    const msg = await loginStudent(name, cls, pin, true, keep);
    if (!msg) emit(chao);
    return msg;
  }
  async function loginTeacher(pw) {
    if (wait()) return wait();
    if (!await opens(accounts().teacher, pw)) return wrong('Wrong password.');
    fails = 0; del('nho'); begin({ role: 'gv' }); return '';
  }
  /* Tạo mật khẩu lần đầu, hoặc đổi khi giáo viên đang đăng nhập. */
  async function setTeacher(pw, again) {
    const a = accounts();
    if (a.teacher && me?.role !== 'gv') return 'Sign in as a teacher to change the password.';
    if (pw.length < 6) return 'The password needs at least 6 characters.';
    if (pw !== again) return 'The two entries do not match.';
    a.teacher = await seal(pw);
    if (!saveAccounts(a)) return 'The browser is blocking storage, so the password was not created.';
    if (me?.role !== 'gv') begin({ role: 'gv' });
    return '';
  }

  /* ---- Quản lí của giáo viên ---- */
  const wipeKeys = start => { try { Object.keys(localStorage).filter(k => k.startsWith(P + start)).forEach(k => localStorage.removeItem(k)); } catch { /* trình duyệt chặn */ } };
  function removeStudent(id) {
    if (me?.role !== 'gv') return;
    const a = accounts(); delete a.users[id]; saveAccounts(a); del('ev.' + id); wipeKeys(`u.${id}.`);
  }
  function resetPin(id) {
    if (me?.role !== 'gv') return;
    const a = accounts(); if (a.users[id]) { delete a.users[id].pin; saveAccounts(a); }
  }
  const wipeStudents = () => { const a = accounts(); a.users = {}; saveAccounts(a); wipeKeys('ev.'); wipeKeys('u.'); del('nho'); };
  function wipe() { if (me?.role === 'gv') { wipeStudents(); if (coTK()) TaiKhoan.quenMoc(); } }
  /* Quên mật khẩu: chỉ đặt lại được khi xoá luôn dữ liệu học sinh trên máy. */
  function forgetTeacher() { wipeStudents(); const a = accounts(); a.teacher = null; saveAccounts(a); logout(); }
  /* Danh sách lớp thầy cô đưa lên: tạo sẵn tài khoản chưa có mã PIN; em nào đã có thì giữ nguyên. */
  function importRoster(list) {
    if (me?.role !== 'gv') return null;
    const a = accounts();
    let added = 0, had = 0, bad = 0;
    /* tu: tài khoản người dùng tự đăng ký, không thuộc danh sách lớp. Xét sau để em đã có trong danh sách không bị đánh dấu. */
    for (const [rawName, rawCls, tu] of [...list].sort((x, y) => (x[2] ? 1 : 0) - (y[2] ? 1 : 0))) {
      const name = clean(rawName), cls = cleanClass(rawCls), id = tim(a, name, cls);
      if (!validName(name) || !validClass(cls)) bad++;
      else if (a.users[id]) { if (!tu) a.users[id].ds = 1; else if (!a.users[id].ds) a.users[id].tu = 1; had++; }
      else { a.users[id] = { name, cls, created: Date.now(), ...(tu ? { tu: 1 } : { ds: 1 }) }; added++; }
    }
    return saveAccounts(a) ? { added, had, bad } : null;
  }
  /* Gộp kết quả học sinh gửi từ máy khác (dữ liệu đã kiểm tra ở report.js). */
  function merge(name, cls, list) {
    if (me?.role !== 'gv') return null;
    name = clean(name); cls = cleanClass(cls);
    if (!validName(name) || !validClass(cls)) return null;
    const a = accounts(), id = tim(a, name, cls);
    if (!a.users[id]) { a.users[id] = { name, cls, created: Date.now() }; saveAccounts(a); }
    else ({ name, cls } = a.users[id]);
    const seen = new Map(events(id).map(e => [`${e[0]}|${e[1]}|${e[2]}`, e]));
    for (const e of list) {
      const k = `${e[0]}|${e[1]}|${e[2]}`, old = seen.get(k);
      if (!old || (e[1] === 'in' && (e[3] || 0) > (old[3] || 0))) seen.set(k, e);
    }
    saveEvents(id, [...seen.values()].sort((x, y) => x[0] - y[0]));
    return { id, name, cls };
  }

  /* Gộp tài khoản from vào to: việc đã làm dồn lại, sau này kết quả gửi dưới tên cũ cũng vào to. */
  function gop(from, to) {
    if (me?.role !== 'gv') return false;
    const a = accounts();
    if (from === to || !a.users[from] || !a.users[to]) return false;
    const seen = new Map();
    for (const e of [...events(to), ...events(from)]) { const k = `${e[0]}|${e[1]}|${e[2]}`, old = seen.get(k); if (!old || (e[1] === 'in' && (e[3] || 0) > (old[3] || 0))) seen.set(k, e); }
    if (!saveEvents(to, [...seen.values()].sort((x, y) => x[0] - y[0]))) return false;
    for (const k of Object.keys(a.alias)) if (a.alias[k] === from) a.alias[k] = to;
    a.alias[from] = to; delete a.users[from]; saveAccounts(a); del('ev.' + from);
    return true;
  }

  /* ---- Hộp đăng nhập ---- */
  let role = 'hs', mode = 'in', lanDau = false; // mode: 'in' đăng nhập, 'up' đăng ký; lanDau: em đăng nhập lần đầu trên máy này
  const field = (id, label, attrs) => `<label for="${id}">${label}</label><input id="${id}" ${attrs}>`;
  function draw() {
    const d = document.getElementById('login'), a = accounts();
    const head = t => `<header><h2>${t}</h2><button type="button" data-x aria-label="Close">×</button></header>`;
    if (me) {
      d.innerHTML = `${head('Account')}<p class="who"><b>${me.role === 'gv' ? 'Teacher' : esc(me.name)}</b>${me.role === 'gv' ? '' : ` · Class ${esc(me.cls)}`}</p>
        <div class="btns"><button type="button" class="main" data-go="tk">${me.role === 'gv' ? 'View statistics' : 'View my results'}</button><button type="button" data-out>Sign out</button></div>`;
      return;
    }
    const tabs = `<div class="roles" role="group" aria-label="Role"><button type="button" data-role="hs" aria-pressed="${role === 'hs'}">Student</button><button type="button" data-role="gv" aria-pressed="${role === 'gv'}">Teacher</button></div>`;
    const tk = coTK(), dong = moDK === false || moDK === 'luat-cu', mau = tk && role === 'hs' && mode === 'up' && !dong; // đang hiện mẫu đăng ký
    const modes = role === 'hs' && !(tk && dong) ? `<div class="roles modes-in" role="group" aria-label="Sign in or register"><button type="button" data-mode="in" aria-pressed="${mode === 'in' || lanDau}">Sign in</button><button type="button" data-mode="up" aria-pressed="${mode === 'up' && !lanDau}">Register</button></div>` : '';
    const pin = (id, label, auto) => field(id, label, `type="password" inputmode="numeric" autocomplete="${auto}" maxlength="4"`);
    const title = tk ? (mau ? 'Register' : 'Sign in') : role === 'gv' ? (a.teacher ? 'Sign in' : 'Teacher registration') : mode === 'up' && !lanDau ? 'Register' : 'Sign in';
    const lan = role === 'hs' && lanDau ? '<p class="lg-lan">This is your first time on this device. Check your name and class, enter your PIN again, then press “Start learning”.</p>' : '';
    const ghiNho = `<label class="lg-keep"><input type="checkbox" id="lg-keep"${a.teacher ? '' : ' checked'}> Keep me signed in on this device</label><p class="small">On a shared device, untick this.</p>`;
    const oTK = nhan => field('lg-tk', nhan, 'autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20"' + (mau ? '' : ' placeholder="7A01"'));
    const oMK = (id, nhan, auto) => field(id, nhan, `type="password" autocomplete="${auto}" autocapitalize="none" maxlength="40"`);
    const thongBao = tk && role === 'hs' && mode === 'up' && dong ? '<p class="small">Registration is not open. Use an issued account or tell your teacher.</p>' : '';
    const capSan = () => mau
      ? `${field('lg-name', 'Full name', 'autocomplete="name" maxlength="40"')}${field('lg-class', 'Class (leave empty if none)', 'autocomplete="off" maxlength="10" placeholder="7A"')}${oTK('Username (letters without accents, digits)')}${oMK('lg-mk', 'Password (at least 6 characters)', 'new-password')}${oMK('lg-mk2', 'Repeat password', 'new-password')}<p class="small"><b>Your teacher can see this password</b> and your learning activity. Do not use your Facebook or game password.</p>
         ${ghiNho}`
      : role === 'hs'
      ? `${thongBao}${oTK('Username or issued account')}${oMK('lg-mk', 'Password', 'current-password')}
         ${ghiNho}<p class="small">Use the account your teacher issued, or one you registered yourself. Forgot the password? Ask your teacher.</p><p class="small">Your name, class and learning activity (sign-ins, work, scores) are sent to your teacher.</p>`
      : `${field('lg-em', 'Teacher email', 'type="email" autocomplete="username" autocapitalize="none"')}${field('lg-pw', 'Password', 'type="password" autocomplete="current-password"')}<button type="button" class="lg-quen" data-quen>Forgot the password? Send a reset email</button>`;
    const body = tk ? capSan() : role === 'hs'
      ? `${field('lg-name', 'Full name', 'autocomplete="off" maxlength="50"')}${field('lg-class', 'Class', 'autocomplete="off" maxlength="10" placeholder="7A"')}${pin('lg-pin', '4-digit PIN', 'off')}${mode === 'up' ? pin('lg-pin2', 'Repeat the PIN', 'off') : ''}
         <label class="lg-keep"><input type="checkbox" id="lg-keep"${a.teacher ? '' : ' checked'}> Keep me signed in on this device</label><p class="small">Untick this on a device you share with others.</p>
         <p class="small">${lanDau ? 'Your work still counts under this name.' : mode === 'up' ? 'Choose your own PIN and remember it for next time.' : 'Not registered yet? Choose “Register”. Registered on another device? Just sign in with the same name and class.'}</p>${Sync.on ? '<p class="small">Your name, class and study activity (sign-ins, work, scores) are sent to your teacher.</p>' : ''}`
      : a.teacher
        ? `${field('lg-pw', 'Teacher password', 'type="password" autocomplete="current-password"')}<details><summary>Forgot the password</summary><p class="small">Resetting the password deletes all student accounts and results on this device. To go ahead, type XOA in the box below.</p><input id="lg-xoa" autocomplete="off" aria-label="Type XOA to confirm"><button type="button" data-forget>Delete everything and reset</button></details>`
        : `<p class="small">This device has no teacher password yet. Teachers should create one before students use it.</p>${field('lg-pw', 'New password (at least 6 characters)', 'type="password" autocomplete="new-password"')}${field('lg-pw2', 'Repeat password', 'type="password" autocomplete="new-password"')}`;
    d.innerHTML = `${head(title)}${tabs}${modes}${lan}${body}<p class="err" role="alert"></p>
      <div class="btns"><button type="button" class="main" data-ok>${tk ? (mau ? 'Register' : 'Sign in') : role === 'gv' ? (a.teacher ? 'Sign in' : 'Create password') : lanDau ? 'Start learning' : mode === 'up' ? 'Register' : 'Sign in'}</button><button type="button" data-x>${Sync.on && role === 'hs' ? 'Study without signing in (not counted for your teacher)' : 'Study without signing in'}</button></div>`;
  }
  function open(as, how) {
    let d = document.getElementById('login');
    if (!d) {
      d = document.createElement('dialog'); d.id = 'login'; d.setAttribute('aria-label', 'Sign in'); document.body.append(d);
      const val = id => d.querySelector('#' + id)?.value ?? '';
      d.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); d.querySelector('.main').click(); } });
      d.addEventListener('click', async e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.dataset.x !== undefined) d.close();
        else if (t.dataset.role) { role = t.dataset.role; lanDau = false; draw(); d.querySelector('input')?.focus(); }
        else if (t.dataset.mode) {
          /* Đổi giữa đăng nhập và đăng ký vẫn giữ những gì em vừa gõ. */
          const ids = coTK() ? ['lg-tk', 'lg-mk', 'lg-name', 'lg-class'] : ['lg-name', 'lg-class', 'lg-pin'], kept = ids.map(val), tich = d.querySelector('#lg-keep')?.checked;
          mode = t.dataset.mode; lanDau = false; draw(); ids.forEach((id, i) => { const f = d.querySelector('#' + id); if (f) f.value = kept[i]; });
          if (tich !== undefined) d.querySelector('#lg-keep').checked = tich;
          (d.querySelector(mode === 'up' && !coTK() && kept.every(Boolean) ? '#lg-pin2' : 'input'))?.focus();
        }
        else if (t.dataset.out !== undefined) { d.close(); const hs = me?.role === 'hs'; if (hs) del('nho'); else if (coTK()) TaiKhoan.bo(); role = 'hs'; logout(hs ? 'Signed out. Your results have been saved.' : undefined); }
        else if (t.dataset.go) { d.close(); location.hash = 'tk'; }
        else if (t.dataset.forget !== undefined) { if (/^x[oó]a$/i.test(val('lg-xoa').trim())) { forgetTeacher(); draw(); } else d.querySelector('.err').textContent = 'Nothing was deleted. Type XOA in the box above and press again.'; }
        else if (t.dataset.quen !== undefined) {
          const em = val('lg-em').trim().toLowerCase(), bao = d.querySelector('.err');
          if (!em) { bao.textContent = 'Enter the email first, then press again.'; return; }
          try { await TaiKhoan.quenMatKhau(em); bao.textContent = 'If this email is the teacher account, a password reset email has been sent.'; }
          catch (e) { bao.textContent = loiTK(e.message, true); }
        }
        else if (t.dataset.ok !== undefined) {
          if (t.disabled) return;
          t.disabled = true;
          const keep = !!d.querySelector('#lg-keep')?.checked, chu = t.textContent;
          const dk = !!d.querySelector('#lg-mk2'); // đang ở mẫu đăng ký tài khoản
          if (coTK()) t.textContent = dk ? 'Registering…' : 'Signing in…';
          const msg = coTK() ? (role === 'gv' ? await loginGiaoVienTK(val('lg-em'), val('lg-pw'))
            : dk ? await dangKyTK(val('lg-name'), val('lg-class'), val('lg-tk'), val('lg-mk'), val('lg-mk2'), keep) : await loginTaiKhoan(val('lg-tk'), val('lg-mk'), keep))
            : role === 'gv' ? (accounts().teacher ? await loginTeacher(val('lg-pw')) : await setTeacher(val('lg-pw'), val('lg-pw2')))
            : mode === 'up' ? await registerStudent(val('lg-name'), val('lg-class'), val('lg-pin'), val('lg-pin2'), keep, lanDau ? 'Signed in. Enjoy your learning!' : undefined)
            : await loginStudent(val('lg-name'), val('lg-class'), val('lg-pin'), false, keep);
          t.disabled = false; t.textContent = chu;
          if (msg === 'new') {
            /* Em đăng nhập ở máy khác (ở nhà…): máy chưa có tài khoản. Không chặn, chỉ hỏi lại mã PIN rồi cho vào học. */
            const ids = ['lg-name', 'lg-class', 'lg-pin'], kept = ids.map(val);
            mode = 'up'; lanDau = true; draw(); ids.forEach((id, i) => { d.querySelector('#' + id).value = kept[i]; });
            d.querySelector('#lg-keep').checked = keep; d.querySelector('#lg-pin2').focus();
          }
          else if (msg) d.querySelector('.err').textContent = msg;
          else d.close();
        }
      });
    }
    if (as) role = as;
    mode = how || 'in'; lanDau = false;
    draw();
    if (!d.open) d.showModal();
    /* Hỏi xem giáo viên có đang cho đăng ký không; khác lần trước thì vẽ lại, giữ chữ đã gõ. */
    if (coTK() && !me) TaiKhoan.dangKyMo().then(m => {
      if (m === moDK || !d.open || me) { moDK = m; return; }
      const giu = [...d.querySelectorAll('input')].map(i => [i.id, i.type === 'checkbox' ? i.checked : i.value]), o = document.activeElement?.id;
      moDK = m; draw();
      for (const [id, v] of giu) { const i = id && d.querySelector('#' + id); if (i) { if (i.type === 'checkbox') i.checked = v; else i.value = v; } }
      if (o) d.querySelector('#' + o)?.focus();
    });
  }

  /* ---- Nút tài khoản trên thanh đầu trang ---- */
  function header(msg) {
    const b = document.getElementById('account'), tk = document.querySelector('#modes [data-m=tk]');
    b.textContent = !me ? 'Sign in' : me.role === 'gv' ? 'Teacher' : me.name.split(' ').slice(-2).join(' ');
    b.title = !me ? 'Sign in as student or teacher' : me.role === 'gv' ? 'Signed in as teacher' : `${me.name}, class ${me.cls}`;
    b.classList.toggle('on', !!me);
    document.getElementById('register').hidden = !!me;
    tk.hidden = !me; tk.querySelector('span').textContent = me?.role === 'gv' ? 'Statistics' : 'Results';
    if (msg) { const n = document.getElementById('toast'); n.textContent = msg; n.hidden = false; setTimeout(() => n.hidden = true, 6000); }
  }
  addEventListener('hh7:user', e => header(e.detail?.msg));
  addEventListener('DOMContentLoaded', () => {
    header();
    document.getElementById('account').onclick = () => open();
    document.getElementById('register').onclick = () => open('hs', 'up');
    if (!me) { const r = remembered(); if (r) resume(r); }
    /* Máy đã có giáo viên (máy dùng cho lớp): mời đăng nhập một lần khi mở trang. */
    let asked = false;
    try { asked = sessionStorage.getItem('hh7.asked'); sessionStorage.setItem('hh7.asked', '1'); } catch { asked = true; }
    /* Trang đã bật gom kết quả: máy riêng của học sinh cũng được mời đăng nhập. */
    if (!me && !asked && (accounts().teacher || Sync.on)) open('hs');
  });

  return {
    user: () => me, isTeacher: () => me?.role === 'gv',
    /* Tiến độ, điểm và kỉ lục tách riêng theo từng người; khách dùng khoá cũ. */
    key: k => me?.role === 'hs' ? `u.${me.id}.${k}` : me?.role === 'gv' ? `gv.${k}` : k,
    users: () => accounts().users, events, log, open, logout, setTeacher, removeStudent, resetPin, wipe, merge, importRoster, gop, chuan, xem, fnv, esc,
    lop: cleanClass
  };
})();
