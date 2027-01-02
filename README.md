# MATHVERSE 7 — mã nguồn

Nền tảng mô phỏng 3D Toán 7 (Kết nối tri thức với cuộc sống): 37 bài học, mỗi bài một mô phỏng, bài tập có lời giải, trò chơi, STEM, trắc nghiệm, thống kê học sinh, hai thứ tiếng Việt – Anh.

Trang dạy: https://hesinhthaihoctaptoan7cva.github.io/ (kho `hesinhthaihoctaptoan7cva/hesinhthaihoctaptoan7cva.github.io`, nhánh `main`).
Địa chỉ cũ https://nguyentien1511.github.io/mathverse-7/ (nhánh `gh-pages` của kho này) vẫn chạy, dùng chung dữ liệu.
Cả hai là kết quả dựng từ nhánh này; khoá trang (`web/khoa.js`) phải nhận cả hai tên miền.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html`, `css/`, `js/`, `img/`, `vendor/` | Trang web. Mở `index.html` là chạy được |
| `js/sgk/`, `js/tn/` | Bài học, bài tập, câu trắc nghiệm |
| `js/sims*.js` | Mô phỏng theo bài |
| `js/nop-bai.js`, `js/kiem-tra.js` | Nộp và chấm bài tập, Kiểm tra thường xuyên, tệp thầy cô gửi. Dữ liệu ở Firestore; luật bảo mật nằm trong `huong-dan-tai-khoan.html` (sửa luật thì phải dán lại vào Firebase). Tệp được cắt thành phần dưới 1 MB trong bộ sưu tập `tep`, mỗi tệp tối đa 5 MB |
| `js/cau-hinh.js` | Tài khoản học sinh (Google Firebase) và các cách gom kết quả cũ. Mã `apiKey` ở đây là mã công khai của trang |
| `i18n/` | Bảng dịch và trình dựng bản tiếng Anh (`js/en/` được sinh ra từ đây, không sửa tay) |
| `web/` | Phần chỉ dùng cho bản web: khoá trang, quyền riêng tư, hàm AI cho Netlify |
| `tools/` | Lệnh dựng trang |

## Dựng lại trang web

Cần Node.js, Python 3 và Playwright (`npm install playwright`, chỉ để vẽ biểu tượng).

```bash
cd i18n && npm install && cd ..
python3 tools/build-web.py
node tools/icons.js
python3 tools/build-ai.py
```

Trang đã dựng nằm ở `dist/repo-ai/public/`. Để cập nhật link dạy, chép thư mục này vào nhánh `main` của kho địa chỉ mới và nhánh `gh-pages` của kho này (giữ tệp `.nojekyll`).
Đẩy được lên kho mới khi ứng dụng Claude GitHub đã được cài cho tổ chức `hesinhthaihoctaptoan7cva`.

## Lưu ý

- Không ghi khoá API bí mật, mật khẩu, mã lớp, mã giáo viên hay dữ liệu học sinh vào kho (kho đang công khai).
- Video, ảnh học sinh không nằm trong kho.
- © thầy Nguyễn Văn Tiền. Giữ mọi quyền, xem `LICENSE`.
