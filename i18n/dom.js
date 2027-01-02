/* Chữ cố định trong index.html, bản tiếng Anh. Chạy trước các tệp của ứng dụng. */
(() => {
  const T = {
    'MATHVERSE 7 Nền tảng mô phỏng 3D Toán 7': 'MATHVERSE 7 – 3D Maths Lab for Grade 7',
    'Mở mục lục': 'Open the menu', 'Nền tảng mô phỏng 3D Toán 7': '3D maths lab for Grade 7',
    'Chế độ': 'Sections', 'Trang chủ': 'Home', 'Bài học': 'Lessons', 'Bài tập': 'Exercises', 'Lab 3D': '3D Lab', 'Trò chơi': 'Games', 'Học liệu': 'Resources', 'Kiểm tra': 'Tests', 'KT thường xuyên': 'Regular tests', 'Trợ lí AI': 'AI Tutor', 'Thống kê': 'Statistics',
    'Số câu đúng trên tổng số câu đã làm': 'Correct answers out of questions attempted', 'Đăng nhập': 'Sign in', 'Vẽ hình': 'Drawing', 'Đăng ký': 'Register', 'Trình chiếu': 'Present', 'Mục lục': 'Menu',
    'Trợ lí AI của thầy Tiền': "Mr. Tiền's AI tutor", 'Hỏi bài gợi mở': 'Guided help', 'Mô phỏng theo từng bài': 'Simulations by lesson', 'Mô hình': 'Model',
    'Mô hình 3D. Kéo để xoay, cuộn để phóng to, phím mũi tên để xoay.': '3D model. Drag to rotate, scroll to zoom, arrow keys to rotate.', 'Đang dựng mô hình 3D…': 'Building the 3D model…',
    'Phối cảnh': 'Perspective', 'Nhìn thẳng': 'Front view', 'Nhìn từ trên': 'Top view', 'Phóng to': 'Zoom in', 'Thu nhỏ': 'Zoom out', 'Xoay trái': 'Rotate left', 'Xoay phải': 'Rotate right', 'Tự xoay': 'Auto-rotate', 'Toàn màn hình': 'Full screen',
    'Chạy mô phỏng': 'Run simulation', 'Tốc độ': 'Speed', 'Rất chậm': 'Very slow', 'Chậm': 'Slow', 'Bình thường': 'Normal', 'Nhanh': 'Fast',
    'Công cụ': 'Tools', 'Khám phá': 'Explore', 'Luyện tập': 'Practice', 'Hỏi AI': 'Ask AI', 'Soạn bài': 'Lesson prep', 'Về mặc định': 'Reset',
    'Số đo trên mô hình': 'Measurements', 'Độ dài, diện tích làm tròn đến hàng phần trăm.': 'Lengths and areas are rounded to two decimal places.',
    'Hoạt động gợi ý': 'Suggested activities', 'Gợi ý': 'Hint', 'Xem trên mô hình': 'Show on the model', 'Câu khác': 'Another question', 'Kết quả theo mô hình': 'Results by model', 'Nhờ AI soạn 3 câu thực tế': 'Ask AI for 3 real-life questions',
    'Gợi mở – Không chép sẵn': 'Guided – no copy-ready answers', 'Socratic • Toán 7. Trợ lí có thể mở và điều khiển mô phỏng bên cạnh.': 'Socratic • Grade 7 maths. The tutor can open and control the simulation beside it.',
    'Trợ lí Socratic • MATHVERSE 7': 'Socratic tutor • MATHVERSE 7',
    'Chào em! Thầy đồng hành cùng em học Toán lớp 7. Thầy không đưa đáp án chép sẵn mà gợi mở từng bước. Em đang vướng ở đâu?': "Hello! I'm here to learn Grade 7 maths with you. I won't hand out answers to copy; I'll guide you step by step. Where are you stuck?",
    'Cách trả lời': 'Answer style', 'Gợi mở từng bước': 'Guide me step by step', 'Giải thích đầy đủ': 'Full explanation', 'Câu hỏi của em': 'Your question',
    'Ví dụ: đặt hộp thành hình lập phương cạnh 4 rồi khai triển': 'E.g. make the box a cube of edge 4, then unfold it', 'Gửi': 'Send', 'Dừng': 'Stop', 'Xoá hội thoại': 'Clear chat',
    'AI nhìn thấy số đo và có thể điều khiển mô hình. AI có thể sai, hãy đối chiếu với số đo.': 'The AI sees the measurements and can control the model. It can be wrong; check against the measurements.',
    'Loại tài liệu': 'Document type', 'Kế hoạch bài dạy (theo Công văn 5512)': 'Lesson plan (Official Letter 5512 format)', 'Phiếu học tập ba mức độ, có đáp án': 'Three-level worksheet with answers', 'Lỗi sai thường gặp và cách sửa': 'Common mistakes and fixes', 'Hoạt động trải nghiệm, dự án STEM': 'Hands-on activity, STEM project',
    'Thời lượng': 'Duration', '1 tiết (45 phút)': '1 period (45 minutes)', '2 tiết (90 phút)': '2 periods (90 minutes)', '15 phút': '15 minutes',
    'Đặc điểm lớp, yêu cầu thêm': 'About the class, extra requirements', 'Ví dụ: lớp 40 em, có một máy chiếu, nhiều em yếu phần tính diện tích': 'E.g. 40 students, one projector, many weak at area',
    'Soạn cho mô hình này': 'Write for this model', 'Sao chép': 'Copy', 'Giáo viên cần kiểm tra lại nội dung và số liệu trước khi dùng.': 'Teachers should check the content and figures before use.', 'Chọn bài': 'Choose a lesson'
  };
  const tr = s => { const k = s.replace(/\s+/g, ' ').trim(); return Object.hasOwn(T, k) ? s.replace(s.trim(), () => T[k]) : s; };
  document.title = tr(document.title);
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) if (!n.parentElement.closest('script,style')) n.data = tr(n.data);
  for (const a of ['title', 'aria-label', 'placeholder', 'alt', 'label']) document.body.querySelectorAll(`[${a}]`).forEach(e => e.setAttribute(a, tr(e.getAttribute(a))));
})();
