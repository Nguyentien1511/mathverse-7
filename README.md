# MATHVERSE 7 — mã nguồn

Nền tảng mô phỏng 3D Toán 7 (Kết nối tri thức với cuộc sống): 37 bài học, mỗi bài một mô phỏng, bài tập có lời giải, trò chơi, STEM, trắc nghiệm, thống kê học sinh, hai thứ tiếng Việt – Anh.

Trang dạy: https://nguyentien1511.github.io/mathverse-7/ (nhánh `gh-pages`, là kết quả dựng từ nhánh này).

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html`, `css/`, `js/`, `img/`, `vendor/` | Trang web. Mở `index.html` là chạy được |
| `js/sgk/`, `js/tn/` | Bài học, bài tập, câu trắc nghiệm |
| `js/sims*.js` | Mô phỏng theo bài |
| `js/cau-hinh.js` | Nơi gom kết quả học sinh (Google Biểu mẫu hoặc Apps Script) |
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

Trang đã dựng nằm ở `dist/repo-ai/public/`. Đưa thư mục này lên nhánh `gh-pages` (giữ tệp `.nojekyll`) để cập nhật link dạy.

## Lưu ý

- Không ghi khoá API, mã lớp, mã giáo viên hay dữ liệu học sinh vào kho (kho đang công khai).
- Video, ảnh học sinh không nằm trong kho.
- © thầy Nguyễn Văn Tiền. Giữ mọi quyền, xem `LICENSE`.
