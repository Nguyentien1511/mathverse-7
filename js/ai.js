/* Trợ lí AI. Dùng năng lực "sample" của claude.ai; mở trang ở nơi khác thì các nút AI tự tắt.
   Muốn chạy trên máy chủ riêng: gán window.AI_BACKEND = async (input, opts) => ({text}) trước tệp này. */
const AI = {
  fn: null, ready: null, ctl: null, book: null,
  init() {
    this.ready = (async () => {
      this.fn = window.AI_BACKEND || (window.claude?.use ? await window.claude.use('sample').catch(() => null) : null);
      return !!this.fn;
    })();
    return this.ready;
  },
  explain(e) {
    const c = e?.code;
    if (e?.name === 'AbortError' || c === 'aborted' || c === 'cancelled') return 'Đã dừng.';
    if (c === 'not_granted') return 'AI chưa được cho phép trên trang này. Các mô hình và bài tập vẫn dùng bình thường.';
    if (c === 'rate_limited') return 'AI đang quá tải hoặc hết lượt dùng. Hãy thử lại sau ít phút.';
    return 'AI chưa trả lời được. Hãy thử lại.';
  },
  /** Mô tả mô hình hiện tại cho AI đọc. */
  context(lab) {
    const { sim, s, out } = lab.now();
    return `MÔ HÌNH ĐANG MỞ: ${sim.id} (${sim.name})\nTHAM SỐ: ${JSON.stringify(s)}\nSỐ ĐO: ${out.rows.map(r => r[0] + ' = ' + r[1]).join('; ')}\nNHẬN XÉT TRÊN MÀN HÌNH: ${out.note}\nTrong dữ liệu trên, ^ABC nghĩa là góc ABC.`;
  },
  /** Bài tập sách giáo khoa học sinh đang hỏi (đặt bởi reader.js), kèm dữ kiện hình và lời giải để AI không đoán. */
  exercise() {
    const x = this.book; if (!x) return '';
    return `\n\nBÀI TẬP HỌC SINH ĐANG HỎI (${/^\d/.test(x.n) ? 'bài' : 'mục'} ${x.n} trang ${x.p || '–'}, SGK Toán 7 Kết nối tri thức, đề tóm tắt): ${x.q}${x.f ? `\nHÌNH VẼ KÈM ĐỀ (mã vẽ: tên điểm và toạ độ, s = đoạn nối, a = góc, r = góc vuông, t = vạch bằng nhau): ${[].concat(x.f).map(f => typeof f === 'string' ? f : JSON.stringify(f)).join(' | ')}` : ''}\nLỜI GIẢI THAM KHẢO (dùng để hướng dẫn đúng theo cách trả lời đã chọn, không chép ngay khi đang gợi mở): ${x.a.join(' ')}\nKí hiệu ^ABC nghĩa là góc ABC.`;
  },
  catalog() {
    return SIMS.map(m => `- ${m.id}: ${m.name}. ` + m.params.filter(p => !p.tam).map(p => `${p.k} (${p.label}: ${p.opts ? Object.entries(p.opts).map(([k, v]) => k + '=' + v).join(', ') : p.check ? 'true/false' : p.min + '..' + p.max + ' ' + (p.unit || '')})`).join('; ')).join('\n');
  },
  rules: `Bạn là “Trợ lí AI của thầy Tiền”, trợ lí dạy Toán lớp 7 theo Chương trình GDPT 2018 của Việt Nam. Viết tiếng Việt chuẩn mực, thân thiện, ngắn gọn, dễ hiểu với học sinh 12-13 tuổi.
Chỉ dùng kiến thức trong phạm vi lớp 7: không dùng định lí Pythagore, tam giác đồng dạng, lượng giác. Dùng dấu phẩy thập phân. Kiểm tra lại mọi phép tính trước khi viết.
Viết mọi kí hiệu và công thức toán bằng LaTeX đặt giữa hai dấu $, theo cách viết của sách giáo khoa Việt Nam, ví dụ $\\widehat{xOy}=60^\\circ$, $\\Delta ABC=\\Delta DEF$, $a\\;//\\;b$, $AB\\perp CD$, $3{,}5\\,\\text{cm}$. Ngoài công thức là văn bản thuần: không dùng Markdown, không dùng emoji.`,
  tools(lab, onAct) {
    return [
      { name: 'dieu_khien_mo_hinh', description: 'Mở một mô hình 3D và/hoặc đặt tham số để minh hoạ cho học sinh. Trả về số đo sau khi đặt.',
        inputSchema: { type: 'object', properties: { mo_hinh: { type: 'string', enum: SIMS.map(m => m.id), description: 'Bỏ trống để giữ mô hình hiện tại' }, tham_so: { type: 'object', description: 'Các cặp khoá: giá trị trong danh mục tham số' } } },
        execute: input => { const r = lab.control(input?.mo_hinh, input?.tham_so); onAct(r.done); return { da_dat: r.done, bo_qua: r.skipped, luu_y: 'Thanh mô phỏng có thể đang chạy dần tới giá trị đã đặt.', trang_thai: AI.context(lab) }; } },
      { name: 'doc_so_do', description: 'Đọc tham số và số đo hiện tại của mô hình 3D.', inputSchema: { type: 'object', properties: {} }, execute: () => AI.context(lab) }];
  },
  chat(lab, history, mode, onText, onAct) {
    this.ctl = new AbortController();
    const how = mode === 'hint' ? 'CÁCH TRẢ LỜI: gợi mở. Không cho đáp án cuối ngay. Nêu một gợi ý, có thể điều khiển mô hình để học sinh quan sát, rồi kết thúc bằng đúng một câu hỏi dẫn dắt. Tối đa 90 từ. Nếu học sinh đã làm đúng thì xác nhận và chốt kiến thức.' : 'CÁCH TRẢ LỜI: giải thích đầy đủ từng bước, nêu căn cứ (định nghĩa, tính chất), tối đa 220 từ.';
    const sys = `${this.rules}\n${how}\nKhi minh hoạ giúp ích, hãy gọi dieu_khien_mo_hinh rồi mô tả điều học sinh nên nhìn. Câu hỏi ngoài Toán: nhẹ nhàng đưa về bài học.\n\nDANH MỤC MÔ HÌNH:\n${this.catalog()}\n\n${this.context(lab)}${this.exercise()}`;
    let h = history.slice(-10); while (h.length && h[0].role !== 'user') h = h.slice(1);
    const msgs = h.map((m, i) => ({ role: m.role, content: i ? m.content : `${sys}\n\nHỌC SINH: ${m.content}` }));
    return this.fn(msgs, { cache: false, signal: this.ctl.signal, onText: ({ text }) => onText(text), tools: this.tools(lab, onAct) });
  },
  async quiz(lab) {
    const { sim } = lab.now();
    const v = await this.fn.json(`${this.rules}\nSoạn 3 câu hỏi có bối cảnh thực tế ở Việt Nam cho chủ đề "${sim.name}", mức độ tăng dần, mỗi câu có 4 lựa chọn và đúng một đáp án đúng. Tính lại đáp án hai lần.\nRiêng phần này không dùng LaTeX hay dấu $: viết góc ABC là ^ABC, tam giác là ΔABC, song song là ∥, số đo góc là 60°.\nChỉ trả về JSON: [{"q":"đề bài","opts":["","","",""],"ans":0,"hint":"gợi ý ngắn","sol":"lời giải ngắn"}] với ans là chỉ số (từ 0) của đáp án đúng.`, { cache: false });
    const list = (Array.isArray(v) ? v : v?.questions || []).filter(x => x && typeof x.q === 'string' && Array.isArray(x.opts) && x.opts.length >= 2 && Number.isInteger(x.ans) && x.ans >= 0 && x.ans < x.opts.length);
    if (!list.length) throw {};
    return list.map(x => ({ q: x.q, opts: x.opts.map(String), ans: x.ans, hint: String(x.hint || ''), sol: String(x.sol || ''), set: {}, ai: true }));
  },
  plan(lab, type, time, note, onText) {
    this.ctl = new AbortController();
    const { sim } = lab.now(), kinds = {
      khbd: 'KẾ HOẠCH BÀI DẠY theo cấu trúc Phụ lục IV Công văn 5512/BGDĐT-GDTrH: I. Mục tiêu (kiến thức, năng lực, phẩm chất); II. Thiết bị dạy học và học liệu; III. Tiến trình dạy học với 4 hoạt động (Mở đầu; Hình thành kiến thức mới; Luyện tập; Vận dụng), mỗi hoạt động có a) Mục tiêu, b) Nội dung, c) Sản phẩm, d) Tổ chức thực hiện, kèm thời gian. Tổng thời gian phải khớp thời lượng.',
      phieu: 'PHIẾU HỌC TẬP gồm 3 mức: Nhận biết (3 câu), Thông hiểu (3 câu), Vận dụng (2 câu có bối cảnh thực tế); sau cùng là ĐÁP ÁN có lời giải ngắn.',
      sai: 'BẢNG LỖI SAI THƯỜNG GẶP: 5 lỗi, mỗi lỗi gồm biểu hiện, ví dụ bài làm sai, nguyên nhân, cách dùng mô hình 3D để sửa, câu hỏi kiểm tra lại.',
      duan: 'HOẠT ĐỘNG TRẢI NGHIỆM / DỰ ÁN STEM: tình huống, sản phẩm, vật liệu rẻ dễ kiếm, các bước, phân công nhóm, tiêu chí đánh giá có thang điểm 10.' };
    return this.fn(`${this.rules}\nNgười đọc là giáo viên Toán THCS. Soạn tài liệu sau cho chủ đề "${sim.name}", thời lượng ${time}.\n${kinds[type]}\nTích hợp cụ thể mô hình 3D "${sim.name}" (điều khiển được: ${sim.params.filter(p => !p.hidden).map(p => p.label).join(', ')}); nêu rõ thao tác ở từng bước. Hoạt động đã có trên mô hình: ${sim.steps.join(' ')}\nYêu cầu thêm của giáo viên: ${note || 'không có'}.\nTrình bày bằng văn bản thuần, đề mục đánh số, xuống dòng rõ ràng để dán vào Word.`,
      { cache: false, signal: this.ctl.signal, onText: ({ text }) => onText(text) });
  }
};
