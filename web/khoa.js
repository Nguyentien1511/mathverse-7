/* Khoá bản web MATHVERSE 7 (chỉ gắn vào website, không dùng trong bản làm việc).
   1. Bản sao đăng ở địa chỉ khác sẽ không chạy.
   2. Người xem không bôi đen, chép, bấm chuột phải hay lưu trang được; giáo viên đăng nhập thì không bị chặn.
   Đây là rào chắn, không phải bảo mật tuyệt đối: trình duyệt phải tải mã về mới chạy được. */
(() => {
  const CHINH = 'https://hesinhthaihoctaptoan7cva.github.io/';
  /* Địa chỉ được phép. Chuỗi rỗng là mở tệp trên máy (phòng tin học); IP nội bộ là mạng trong trường. */
  const HOP_LE = ['hesinhthaihoctaptoan7cva.github.io', 'nguyentien1511.github.io', 'mathverse-toan7.github.io', 'khohoclieusotoan7.netlify.app', 'localhost', '127.0.0.1', ''];
  const host = location.hostname, noiBo = /^(192\.168|10\.\d+|172\.(1[6-9]|2\d|3[01]))\.\d+\.\d+$/.test(host) || /\.local$/.test(host);
  if (!HOP_LE.includes(host) && !noiBo) {
    window.stop();
    document.documentElement.innerHTML = `<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bản sao không được phép</title></head>
      <body style="font:18px/1.6 system-ui,sans-serif;max-width:640px;margin:0 auto;padding:48px 20px;text-align:center;color:#14213d;background:#fff">
      <h1 style="font-size:26px">Đây là bản sao không được phép của MATHVERSE 7</h1>
      <p>Mời thầy cô và các em dùng trang chính thức:</p><p><a href="${CHINH}">${CHINH}</a></p>
      <p lang="en" style="color:#5b6785">This is an unauthorised copy. Please use the official site above.</p></body>`;
    throw new Error('ban sao');
  }

  const giaoVien = () => typeof Auth !== 'undefined' && Auth.user()?.role === 'gv';
  /* Ô nhập liệu luôn dùng bình thường (gõ tên, dán danh sách, chép mã kết quả khi trình duyệt chặn tự chép). */
  const oNhap = t => (t?.nodeType === 3 ? t.parentElement : t)?.closest?.('input, textarea, select, [contenteditable], math-field');
  for (const loai of ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart']) addEventListener(loai, e => { if (!oNhap(e.target) && !giaoVien()) e.preventDefault(); }, true);
  addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['s', 'u'].includes(String(e.key).toLowerCase()) && !giaoVien()) e.preventDefault(); }, true);

  const css = document.createElement('style');
  css.textContent = `html.khoa{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}html.khoa :is(input,textarea,select){-webkit-user-select:text;user-select:text}
    html.khoa button.copy{display:none}html.khoa img,html.khoa video{-webkit-user-drag:none}.h-ban-quyen{margin:6px 0 0;font-size:13px;opacity:.8}`;
  document.head.append(css);
  const dat = () => document.documentElement.classList.toggle('khoa', !giaoVien());
  document.documentElement.classList.add('khoa');
  addEventListener('hh7:user', dat);

  /* Ghi bản quyền ở chân trang và bỏ nút tải video. */
  const gan = () => {
    const chan = document.querySelector('.h-foot');
    if (chan && !chan.querySelector('.h-ban-quyen')) {
      const p = document.createElement('p'); p.className = 'h-ban-quyen';
      p.textContent = window.HH7_LANG === 'en' ? '© MATHVERSE 7 – Mr Nguyễn Văn Tiền. No copying or republishing without permission.' : '© MATHVERSE 7 – thầy Nguyễn Văn Tiền. Không sao chép, đăng lại khi chưa được phép.';
      chan.append(p);
    }
    document.querySelectorAll('video:not([controlslist])').forEach(v => v.setAttribute('controlslist', 'nodownload'));
  };
  addEventListener('DOMContentLoaded', () => { dat(); gan(); new MutationObserver(gan).observe(document.body, { childList: true, subtree: true }); });
})();
