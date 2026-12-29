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
  const cleanClass = s => clean(s).replace(/\s/g, '').toLocaleUpperCase('vi');
  const idOf = (name, cls) => `${clean(name).toLocaleLowerCase('vi')}|${cleanClass(cls).toLocaleLowerCase('vi')}`;
  const validName = n => n.length >= 2 && n.length <= 50 && !/[|<>]/.test(n);
  const validClass = c => c.length >= 1 && c.length <= 10 && !/[|<>]/.test(c);

  const accounts = () => { const a = get('acc', {}); return { teacher: a.teacher || null, users: a.users || {} }; };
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
  const keepSession = () => { try { if (me) sessionStorage.setItem(SES, JSON.stringify(me)); else sessionStorage.removeItem(SES); } catch { /* trình duyệt chặn */ } };
  const emit = msg => dispatchEvent(new CustomEvent('hh7:user', { detail: { msg } }));

  /* ---- Nhật kí của học sinh: [thời điểm, loại, đối tượng, giá trị] ---- */
  const events = id => get('ev.' + id, []);
  const saveEvents = (id, list) => set('ev.' + id, list.slice(-LIMIT));
  const hoSo = () => ({ id: me.id, name: me.name, cls: me.cls });
  const tell = (name, detail) => dispatchEvent(new CustomEvent(name, { detail }));
  function log(type, a, b) {
    if (me?.role !== 'hs') return;
    const list = events(me.id);
    list.push(b === undefined ? [Date.now(), type, a] : [Date.now(), type, a, b]);
    saveEvents(me.id, list);
    tell('hh7:log', { who: hoSo(), e: list[list.length - 1] });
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
    if (me) count();
    const now = Date.now();
    me = { ...who, start: now, sec: 0, tick: now, input: now, seen: true };
    if (me.role === 'hs') { const list = events(me.id); list.push([now, 'in', '', 0]); saveEvents(me.id, list); tell('hh7:login', { who: hoSo(), all: list }); }
    keepSession(); emit();
  }
  function logout(msg) {
    if (!me) return;
    count(); me = null; keepSession(); emit(msg);
  }
  const tick = () => { if (!me) return; if (Date.now() - me.input > IDLE) logout('Signed out automatically after a period of inactivity.'); else count(); };
  setInterval(tick, 10000);
  for (const t of ['pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(t, () => { if (me) me.input = Date.now(); }, { capture: true, passive: true });
  addEventListener('pagehide', tick); document.addEventListener('visibilitychange', tick);

  /* ---- Đăng nhập ---- */
  async function loginStudent(name, cls, pin, create = false) {
    name = clean(name); cls = cleanClass(cls);
    if (!validName(name)) return 'Please enter your full name.';
    if (!validClass(cls)) return 'Please enter your class, e.g. 7A.';
    if (!/^\d{4}$/.test(pin)) return 'The PIN is exactly 4 digits.';
    if (wait()) return wait();
    const a = accounts(), id = idOf(name, cls), u = a.users[id];
    if (u?.pin) { if (!await opens(u.pin, pin)) return wrong('Wrong PIN. If you forgot it, ask your teacher to reset it.'); }
    else {
      if (!create && !u) return 'new';
      a.users[id] = { name: u?.name || name, cls: u?.cls || cls, pin: await seal(pin), created: u?.created || Date.now() };
      if (!saveAccounts(a)) return 'The browser is blocking storage, so you cannot sign in.';
    }
    fails = 0; begin({ role: 'hs', id, name: a.users[id].name, cls: a.users[id].cls });
    return '';
  }
  async function loginTeacher(pw) {
    if (wait()) return wait();
    if (!await opens(accounts().teacher, pw)) return wrong('Wrong password.');
    fails = 0; begin({ role: 'gv' }); return '';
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
  const wipeStudents = () => { const a = accounts(); a.users = {}; saveAccounts(a); wipeKeys('ev.'); wipeKeys('u.'); };
  function wipe() { if (me?.role === 'gv') wipeStudents(); }
  /* Quên mật khẩu: chỉ đặt lại được khi xoá luôn dữ liệu học sinh trên máy. */
  function forgetTeacher() { wipeStudents(); const a = accounts(); a.teacher = null; saveAccounts(a); logout(); }
  /* Danh sách lớp thầy cô đưa lên: tạo sẵn tài khoản chưa có mã PIN; em nào đã có thì giữ nguyên. */
  function importRoster(list) {
    if (me?.role !== 'gv') return null;
    const a = accounts();
    let added = 0, had = 0, bad = 0;
    for (const [rawName, rawCls] of list) {
      const name = clean(rawName), cls = cleanClass(rawCls), id = idOf(name, cls);
      if (!validName(name) || !validClass(cls)) bad++;
      else if (a.users[id]) had++;
      else { a.users[id] = { name, cls, created: Date.now() }; added++; }
    }
    return saveAccounts(a) ? { added, had, bad } : null;
  }
  /* Gộp kết quả học sinh gửi từ máy khác (dữ liệu đã kiểm tra ở report.js). */
  function merge(name, cls, list) {
    if (me?.role !== 'gv') return null;
    name = clean(name); cls = cleanClass(cls);
    if (!validName(name) || !validClass(cls)) return null;
    const a = accounts(), id = idOf(name, cls);
    if (!a.users[id]) { a.users[id] = { name, cls, created: Date.now() }; saveAccounts(a); }
    const seen = new Map(events(id).map(e => [`${e[0]}|${e[1]}|${e[2]}`, e]));
    for (const e of list) {
      const k = `${e[0]}|${e[1]}|${e[2]}`, old = seen.get(k);
      if (!old || (e[1] === 'in' && (e[3] || 0) > (old[3] || 0))) seen.set(k, e);
    }
    saveEvents(id, [...seen.values()].sort((x, y) => x[0] - y[0]));
    return { id, name, cls };
  }

  /* ---- Hộp đăng nhập ---- */
  let role = 'hs';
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
    const body = role === 'hs'
      ? `${field('lg-name', 'Full name', 'autocomplete="off" maxlength="50"')}${field('lg-class', 'Class', 'autocomplete="off" maxlength="10" placeholder="7A"')}${field('lg-pin', '4-digit PIN', 'type="password" inputmode="numeric" autocomplete="off" maxlength="4"')}
         <p class="small">The first time, choose your own PIN. Use the same PIN afterwards.</p>${Sync.on ? '<p class="small">Your name, class and study activity (sign-ins, work, scores) are sent to your teacher.</p>' : ''}`
      : a.teacher
        ? `${field('lg-pw', 'Teacher password', 'type="password" autocomplete="current-password"')}<details><summary>Forgot the password</summary><p class="small">Resetting the password deletes all student accounts and results on this device.</p><button type="button" data-forget>Delete data and reset</button></details>`
        : `<p class="small">This device has no teacher password yet. Teachers should create one before students use it.</p>${field('lg-pw', 'New password (at least 6 characters)', 'type="password" autocomplete="new-password"')}${field('lg-pw2', 'Repeat password', 'type="password" autocomplete="new-password"')}`;
    d.innerHTML = `${head('Sign in')}${tabs}${body}<p class="err" role="alert"></p>
      <div class="btns"><button type="button" class="main" data-ok>${role === 'gv' && !a.teacher ? 'Create password' : 'Sign in'}</button><button type="button" data-x>Study without signing in</button></div>`;
  }
  function open(as) {
    let d = document.getElementById('login');
    if (!d) {
      d = document.createElement('dialog'); d.id = 'login'; d.setAttribute('aria-label', 'Sign in'); document.body.append(d);
      let fresh = false; // đang chờ xác nhận tạo tài khoản mới
      const val = id => d.querySelector('#' + id)?.value ?? '';
      d.addEventListener('input', () => { fresh = false; const b = d.querySelector('[data-ok]'); if (b && b.dataset.new) { delete b.dataset.new; b.textContent = 'Sign in'; d.querySelector('.err').textContent = ''; } });
      d.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); d.querySelector('.main').click(); } });
      d.addEventListener('click', async e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.dataset.x !== undefined) d.close();
        else if (t.dataset.role) { role = t.dataset.role; fresh = false; draw(); d.querySelector('input')?.focus(); }
        else if (t.dataset.out !== undefined) { d.close(); logout(); }
        else if (t.dataset.go) { d.close(); location.hash = 'tk'; }
        else if (t.dataset.forget !== undefined) { if (t.dataset.sure) { forgetTeacher(); draw(); } else { t.dataset.sure = 1; t.textContent = 'Press again to delete'; } }
        else if (t.dataset.ok !== undefined) {
          t.disabled = true;
          const msg = role === 'hs' ? await loginStudent(val('lg-name'), val('lg-class'), val('lg-pin'), fresh) : accounts().teacher ? await loginTeacher(val('lg-pw')) : await setTeacher(val('lg-pw'), val('lg-pw2'));
          t.disabled = false;
          if (msg === 'new') { fresh = true; t.dataset.new = 1; t.textContent = 'Create new account'; d.querySelector('.err').textContent = 'This device has no account with that name in that class. Check your name and class; if correct, press “Create new account”.'; }
          else if (msg) d.querySelector('.err').textContent = msg;
          else d.close();
        }
      });
    }
    if (as) role = as;
    draw();
    if (!d.open) d.showModal();
  }

  /* ---- Nút tài khoản trên thanh đầu trang ---- */
  function header(msg) {
    const b = document.getElementById('account'), tk = document.querySelector('#modes [data-m=tk]');
    b.textContent = !me ? 'Sign in' : me.role === 'gv' ? 'Teacher' : me.name.split(' ').slice(-2).join(' ');
    b.title = !me ? 'Sign in as student or teacher' : me.role === 'gv' ? 'Signed in as teacher' : `${me.name}, class ${me.cls}`;
    b.classList.toggle('on', !!me);
    tk.hidden = !me; tk.querySelector('span').textContent = me?.role === 'gv' ? 'Statistics' : 'Results';
    if (msg) { const n = document.getElementById('toast'); n.textContent = msg; n.hidden = false; setTimeout(() => n.hidden = true, 6000); }
  }
  addEventListener('hh7:user', e => header(e.detail?.msg));
  addEventListener('DOMContentLoaded', () => {
    header();
    document.getElementById('account').onclick = () => open();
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
    users: () => accounts().users, events, log, open, logout, setTeacher, removeStudent, resetPin, wipe, merge, importRoster, fnv, esc
  };
})();
