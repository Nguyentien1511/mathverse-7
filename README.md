# MATHVERSE 7 — Nền tảng mô phỏng 3D Hình học Toán 7

Website học Hình học lớp 7 (sách Kết nối tri thức, chương III, IV, IX, X): bài học, bài tập có lời giải, 13 mô hình 3D,
trò chơi, dự án STEM, học liệu song ngữ, đề kiểm tra và Trợ lí AI (Claude API).

- **Đưa lên mạng:** xem [HUONG-DAN.md](HUONG-DAN.md).
- `public/` là trang web; `netlify/functions/ai.mjs` là hàm máy chủ gọi AI.
- Nút **VI | EN**: bản tiếng Anh trong `public/js/en/` được sinh tự động. Sửa chữ thì sửa `public/js/` và `i18n/en/`,
  rồi chạy `cd i18n && npm install && npm run build`.
- Không ghi khoá API hay mã lớp vào kho này: khai báo ở mục Environment variables của Netlify.
