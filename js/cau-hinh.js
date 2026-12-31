/* Địa chỉ nhận kết quả học tập: URL “/exec” của Apps Script gắn với Google Trang tính của giáo viên
   (cách tạo ở huong-dan-thong-ke.html). Để trống: số liệu chỉ lưu trên từng máy. */
const HH7_MAY_CHU = '';

/* Cách dễ hơn, không cần Apps Script: dán vào đây “đường liên kết được điền sẵn” của một Google Biểu mẫu
   có đúng một câu hỏi dạng đoạn văn. Học sinh tự gửi kết quả vào biểu mẫu; thầy cô chép cột câu trả lời
   rồi dán vào trang Thống kê. */
const HH7_BIEU_MAU = 'https://docs.google.com/forms/d/e/1FAIpQLSfRbcPoE6Z22sn-2cy-Y_7dJgJKJ-QV3iTDW7TWitVBKJbyfQ/viewform?usp=pp_url&entry.1731224124=thu';

/* Kết quả gửi đi được mã hoá bằng khoá công khai này. Khoá riêng đã khoá bằng mã xem, chỉ giáo viên giữ.
   Đặt HH7_KHOA = null nếu muốn gửi không mã hoá. */
const HH7_KHOA = {
  cong: 'BH/Q5nIG/qX5Moowj2oLtm3dBzrmtLMLbx1xtZbIgAiP4WhXhyKg8kc61M/63aHOvjQGuXuEj0mWxnu586DPGiE=',
  muoi: 'Q7UBgeYvkSV7ptWtgBXumw==',
  iv: 'R3w0dSE66eIAxzTr',
  rieng: 'qciM8LQEvGS4kLGvXugJcE42fdRwfEMmUJAsBodSuTes4i5V4vgRVzEbIGldGYSa4KLIWIVNki1igxnTSDDhLSshqaxgglA15UkvK6axlBugLaRTW7QsMA+pJwmZUExFhax/r4W5XNja1swkN5WvMuH2B+NTh6H1nobE63aJuBV5RJGCcKwacvjzydhOmHelBUZ0l5cWW6Ud/g=='
};
/* Tài khoản học sinh do thầy cô cấp (Google Firebase). Để null thì học sinh tự đăng ký như trước.
   Điền dạng: { apiKey: '…', projectId: '…' } (mã công khai của Firebase, quyền đọc ghi do luật bảo mật quyết định). */
const HH7_FIREBASE = { apiKey: 'AIzaSyCM_w6sIY7_ac2_uiNJith5FQ2ZnUjErc4', projectId: 'mathverse7-cbb3c' };
