# Đưa MATHVERSE 7 lên mạng, có trợ lí AI

**Không dùng được cách kéo thả app.netlify.com/drop**: trợ lí AI cần hàm máy chủ, Netlify chỉ dựng hàm khi nối với GitHub.

## 1. Đưa mã lên GitHub
1. Đăng nhập github.com (tạo tài khoản nếu chưa có) → **New repository** → đặt tên `mathverse-7` → **Create repository**.
2. Trên trang kho vừa tạo, bấm **uploading an existing file**.
3. Giải nén tệp zip, chọn **toàn bộ những gì bên trong** (`public`, `netlify`, `netlify.toml`, `package.json`, tệp này) kéo thả vào trình duyệt Chrome → **Commit changes**.

## 2. Nối Netlify
1. app.netlify.com → **Add new project** → **Import an existing project** → **GitHub** → chọn `mathverse-7`.
2. Giữ nguyên các ô Netlify tự điền → **Deploy**. Hãy tạo trang mới, đừng đè lên `khohoclieusotoan7`.

## 3. Lấy khoá Claude API (trả phí)
1. Thầy cô (từ 18 tuổi) đăng ký tại https://platform.claude.com, nạp tiền, đặt **giới hạn chi tiêu hằng tháng** rồi tạo API key.
2. Đọc điều kiện khi cho trẻ em dùng: https://support.claude.com/en/articles/9307344

## 4. Khai báo trên Netlify
Vào trang trên Netlify → **Project configuration** → **Environment variables**, thêm:

| Tên | Giá trị |
|---|---|
| `ANTHROPIC_API_KEY` | khoá vừa tạo (đánh dấu là giá trị bí mật) |
| `MA_LOP` | mã cho học sinh, ví dụ một câu ngắn khó đoán |
| `MA_GIAO_VIEN` | mã riêng của thầy cô, khác mã lớp, ít nhất 10 kí tự |
| `ANTHROPIC_MODEL` | (không bắt buộc) mặc định `claude-opus-5-6`; `claude-haiku-5-5` rẻ hơn nhiều |
| `MAX_MOI_NGAY` | (không bắt buộc) số câu tối đa mỗi ngày, mặc định 500 |

Sau đó vào **Deploys** → **Trigger deploy** để áp dụng.

## 5. Kiểm tra
- Mở trang → **Trợ lí AI** → hỏi thử → nhập mã lớp.
- Xem nhật kí tại `<địa chỉ trang>/nhat-ki.html` bằng mã giáo viên.

## Trách nhiệm khi cho học sinh dùng
- Chỉ phát mã cho học sinh của mình; đổi mã khi lộ.
- Xem nhật kí thường xuyên, nhất là mục viền đỏ.
- Xin phép phụ huynh và nhà trường trước khi dùng; đọc lại trang `quyen-rieng-tu.html` và sửa cho đúng với trường.
