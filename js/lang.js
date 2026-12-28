/* Ngôn ngữ giao diện: 'vi' (mặc định) hoặc 'en'. Đổi bằng nút VI | EN; địa chỉ có ?lang=en cũng được.
   Bản tiếng Anh của các tệp nằm trong js/en/, sinh bởi i18n/build.mjs. */
(() => {
  /* Trình duyệt cũ trên một số tivi tương tác chưa có hai hàm này. */
  if (!Object.hasOwn) Object.hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  if (!Array.prototype.at) Object.defineProperty(Array.prototype, 'at', { value(i) { return this[i < 0 ? this.length + i : i]; }, configurable: true, writable: true });
  const ok = v => v === 'vi' || v === 'en' ? v : null;
  const read = () => { try { return ok(localStorage.getItem('hh7.lang')); } catch { return null; } };
  /* Khi trình duyệt chặn bộ nhớ, window.name vẫn giữ được lựa chọn qua lần tải lại. */
  const write = v => { try { localStorage.setItem('hh7.lang', v); } catch { window.name = `hh7.lang=${v}`; } };
  const asked = ok(new URLSearchParams(location.search).get('lang'));
  if (asked) write(asked);
  const lang = asked || read() || ok((window.name.match(/^hh7\.lang=(\w+)$/) || [])[1]) || 'vi';
  window.HH7_LANG = lang;
  document.documentElement.lang = lang;

  /* Tên mục trong bài là khoá lưu tiến độ nên giữ nguyên trong dữ liệu; chỉ đổi khi hiển thị. */
  const NAMES = { 'Luyện tập': 'Practice', 'Vận dụng': 'Application', 'HĐ': 'Activity ', 'Câu hỏi': 'Question', 'Thực hành': 'Task', 'Tranh luận': 'Debate', 'Thử thách nhỏ': 'Mini challenge' };
  window.HH7_NAME = n => lang === 'en' ? String(n).replace(new RegExp(`^(${Object.keys(NAMES).join('|')})`), k => NAMES[k]) : String(n);

  window.HH7_LOAD = files => {
    /* Tranh, cấu hình và phần gửi nhận không có chữ hiển thị nên dùng chung một bản. */
    const dir = f => lang === 'en' && !['art', 'cau-hinh', 'dong-bo'].includes(f) && !f.startsWith('tn/') ? 'js/en/' : 'js/'; // câu trắc nghiệm chỉ có tiếng Việt
    for (const f of lang === 'en' ? ['dom', ...files] : files) document.write(`<script src="${dir(f)}${f}.js"><\/script>`);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const b = document.getElementById('lang');
    if (!b) return;
    b.querySelector(`[data-l="${lang}"]`).classList.add('on');
    b.setAttribute('aria-label', lang === 'en' ? 'Tiếng Việt – chuyển sang tiếng Việt' : 'English – switch to English');
    b.title = lang === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English';
    b.addEventListener('click', () => {
      write(lang === 'en' ? 'vi' : 'en');
      const u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); location.replace(u); } else location.reload();
    });
  });
})();
