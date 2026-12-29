/* Tệp sinh tự động bởi i18n/build.mjs từ js/ai.js – đừng sửa trực tiếp. */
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
    if (e?.name === 'AbortError' || c === 'aborted' || c === 'cancelled') return 'Stopped.';
    if (c === 'not_granted') return 'AI has not been allowed on this page. Models and exercises still work.';
    if (c === 'rate_limited') return 'The AI is busy or out of turns. Try again in a few minutes.';
    return 'The AI could not answer. Please try again.';
  },
  /** Mô tả mô hình hiện tại cho AI đọc. */
  context(lab) {
    const { sim, s, out } = lab.now();
    return `OPEN MODEL: ${sim.id} (${sim.name})\nPARAMETERS: ${JSON.stringify(s)}\nMEASUREMENTS: ${out.rows.map(r => r[0] + ' = ' + r[1]).join('; ')}\nNOTE ON SCREEN: ${out.note}\nIn the data above, ^ABC means angle ABC.`;
  },
  /** Bài tập sách giáo khoa học sinh đang hỏi (đặt bởi reader.js), kèm dữ kiện hình và lời giải để AI không đoán. */
  exercise() {
    const x = this.book; if (!x) return '';
    return `\n\nTHE EXERCISE THE STUDENT IS ASKING ABOUT (${/^\d/.test(x.n) ? 'exercise' : 'item'} ${x.n} page ${x.p || '–'}, Grade 7 Math textbook, Connecting Knowledge series, summarised prompt): ${x.q}${x.f ? `\nFIGURE WITH THE PROMPT (drawing code: point names and coordinates, s = segment, a = angle, r = right angle, t = equal marks): ${[].concat(x.f).map(f => typeof f === 'string' ? f : JSON.stringify(f)).join(' | ')}` : ''}\nREFERENCE SOLUTION (use it to guide correctly according to the chosen answer style; do not copy it straight away while giving hints): ${x.a.join(' ')}\nThe notation ^ABC means angle ABC.`;
  },
  catalog() {
    return SIMS.map(m => `- ${m.id}: ${m.name}. ` + m.params.filter(p => !p.tam).map(p => `${p.k} (${p.label}: ${p.opts ? Object.entries(p.opts).map(([k, v]) => k + '=' + v).join(', ') : p.check ? 'true/false' : p.min + '..' + p.max + ' ' + (p.unit || '')})`).join('; ')).join('\n');
  },
  rules: `You are “Mr. Tiền's AI tutor”, teaching Grade 7 following Vietnam's 2018 curriculum. Reply in clear, friendly, concise English suitable for 12–13 year olds, adding the Vietnamese term in brackets for key concepts.
Use only Grade 7 knowledge: no Pythagorean theorem, no similar triangles, no trigonometry. Use a decimal point. Check every calculation before writing.
Write all mathematical symbols and formulas in LaTeX between two $ signs, for example $\\widehat{xOy}=60^\\circ$, $\\Delta ABC=\\Delta DEF$, $a\\;//\\;b$, $AB\\perp CD$, $3.5\\,\\text{cm}$. Outside formulas use plain text: no Markdown, no emoji.`,
  tools(lab, onAct) {
    return [
      { name: 'dieu_khien_mo_hinh', description: 'Open a 3D model and/or set parameters to illustrate for the student. Returns the measurements after setting.',
        inputSchema: { type: 'object', properties: { mo_hinh: { type: 'string', enum: SIMS.map(m => m.id), description: 'Leave empty to keep the current model' }, tham_so: { type: 'object', description: 'Key: value pairs from the parameter catalogue' } } },
        execute: input => { const r = lab.control(input?.mo_hinh, input?.tham_so); onAct(r.done); return { da_dat: r.done, bo_qua: r.skipped, luu_y: 'The simulation may still be moving towards the values you set.', trang_thai: AI.context(lab) }; } },
      { name: 'doc_so_do', description: 'Read the parameters and measurements of the current 3D model.', inputSchema: { type: 'object', properties: {} }, execute: () => AI.context(lab) }];
  },
  chat(lab, history, mode, onText, onAct) {
    this.ctl = new AbortController();
    const how = mode === 'hint' ? 'ANSWER STYLE: guided. Do not give the final answer at once. Give one hint, control the model for the student to observe if useful, then end with exactly one guiding question. At most 90 words. If the student is already right, confirm and sum up the idea.' : 'ANSWER STYLE: full explanation step by step with reasons (definitions, properties), at most 220 words.';
    const sys = `${this.rules}\n${how}\nWhen an illustration helps, call dieu_khien_mo_hinh and then say what the student should look at. For questions outside math, gently lead back to the lesson.\n\nMODEL CATALOGUE:\n${this.catalog()}\n\n${this.context(lab)}${this.exercise()}`;
    let h = history.slice(-10); while (h.length && h[0].role !== 'user') h = h.slice(1);
    const msgs = h.map((m, i) => ({ role: m.role, content: i ? m.content : `${sys}\n\nSTUDENT: ${m.content}` }));
    return this.fn(msgs, { cache: false, signal: this.ctl.signal, onText: ({ text }) => onText(text), tools: this.tools(lab, onAct) });
  },
  async quiz(lab) {
    const { sim } = lab.now();
    const v = await this.fn.json(`${this.rules}\nWrite 3 questions with real-life Vietnamese contexts on the topic "${sim.name}", increasing in difficulty, each with 4 options and exactly one correct answer. Check the answers twice.\nFor this part do not use LaTeX or $ signs: write angle ABC as ^ABC, triangle as ΔABC, parallel as ∥, angle measure as 60°.\nReturn JSON only: [{"q":"question","opts":["","","",""],"ans":0,"hint":"short hint","sol":"short solution"}] where ans is the index (from 0) of the correct option.`, { cache: false });
    const list = (Array.isArray(v) ? v : v?.questions || []).filter(x => x && typeof x.q === 'string' && Array.isArray(x.opts) && x.opts.length >= 2 && Number.isInteger(x.ans) && x.ans >= 0 && x.ans < x.opts.length);
    if (!list.length) throw {};
    return list.map(x => ({ q: x.q, opts: x.opts.map(String), ans: x.ans, hint: String(x.hint || ''), sol: String(x.sol || ''), set: {}, ai: true }));
  },
  plan(lab, type, time, note, onText) {
    this.ctl = new AbortController();
    const { sim } = lab.now(), kinds = {
      khbd: 'LESSON PLAN following Appendix IV of Official Letter 5512/BGDĐT-GDTrH: I. Objectives (knowledge, competences, qualities); II. Teaching equipment and materials; III. Teaching procedure with 4 activities (Warm-up; New knowledge; Practice; Application), each with a) Objective, b) Content, c) Product, d) Organisation, with timing. The total time must match the duration.',
      phieu: 'STUDENT WORKSHEET with 3 levels: Recall (3 questions), Understanding (3 questions), Application (2 real-life questions); finally an ANSWER KEY with short solutions.',
      sai: 'TABLE OF COMMON MISTAKES: 5 mistakes, each with how it shows, an example of wrong work, the cause, how to use the 3D model to fix it, and a follow-up check question.',
      duan: 'EXPERIENTIAL ACTIVITY / STEM PROJECT: situation, product, cheap available materials, steps, group roles, assessment criteria on a 10-point scale.' };
    return this.fn(`${this.rules}\nThe reader is a teacher of lower secondary math. Prepare the following document for the topic "${sim.name}", duration ${time}.\n${kinds[type]}\nIntegrate the 3D model "${sim.name}" (controls: ${sim.params.filter(p => !p.hidden).map(p => p.label).join(', ')}) concretely; state the operation at each step. Activities already on the model: ${sim.steps.join(' ')}\nTeacher's extra requirements: ${note || 'none'}.\nPresent as plain text with numbered headings and clear line breaks so it can be pasted into Word.`,
      { cache: false, signal: this.ctl.signal, onText: ({ text }) => onText(text) });
  }
};
