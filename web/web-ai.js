/* Chỉ dùng trên website riêng: nối trợ lí AI qua hàm máy chủ /api/ai.
   Hỏi mã lớp một lần mỗi phiên, cho báo cáo câu trả lời, nói rõ đây là AI. */
(() => {
  const URL_AI = '/api/ai', KEY = 'hh7.ai-code';
  let lastId = null;
  const code = () => { try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; } };
  const keep = v => { try { v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY); } catch { /* trình duyệt chặn lưu */ } };
  const fail = (c, message = c) => Object.assign(new Error(message), { code: c });

  /* Hộp nhập mã lớp. Trả về mã, hoặc null nếu bỏ qua. */
  function askCode(wrong) {
    return new Promise(resolve => {
      const d = document.createElement('dialog');
      d.id = 'ai-code';
      d.innerHTML = `<form method="dialog"><h2>Mã dùng trợ lí AI</h2><p>${wrong ? 'Mã chưa đúng. Em nhập lại.' : 'Nhập mã lớp thầy cô đã cho.'}</p>
        <input type="password" autocomplete="off" aria-label="Mã lớp" required maxlength="60">
        <p class="small">Em đang trò chuyện với AI, không phải người thật. Đừng gửi tên, địa chỉ, số điện thoại. Thầy cô xem được câu hỏi và câu trả lời. <a href="quyen-rieng-tu.html" target="_blank" rel="noopener">Quyền riêng tư</a></p>
        <div class="btns"><button value="ok" type="submit">Vào</button><button value="no" formnovalidate>Để sau</button></div></form>`;
      document.body.append(d);
      d.addEventListener('close', () => { const v = d.returnValue === 'ok' ? d.querySelector('input').value.trim() : null; d.remove(); resolve(v); });
      d.showModal();
    });
  }
  async function needCode(wrong) {
    const v = await askCode(wrong);
    if (!v) throw fail('no_code');
    keep(v);
  }

  /* Một lượt gọi máy chủ; chữ về tới đâu báo tới đó. */
  async function request(payload, signal, onDelta) {
    for (let attempt = 0; ; attempt++) {
      if (!code()) await needCode(attempt > 0);
      const r = await fetch(URL_AI, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...payload, code: code(), lang: window.HH7_LANG }), signal });
      if (r.status === 401) { keep(''); await needCode(true); continue; }
      if (r.status === 429) throw fail('rate_limited');
      if (!r.ok) throw fail('upstream');
      if (!r.headers.get('content-type')?.includes('ndjson')) return r.json();
      const reader = r.body.getReader(), decoder = new TextDecoder();
      let buffer = '', done = null;
      for (;;) {
        const chunk = await reader.read();
        buffer += decoder.decode(chunk.value || new Uint8Array(), { stream: !chunk.done });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        for (const line of lines.filter(Boolean)) {
          const m = JSON.parse(line);
          if (m.error) throw fail(m.error);
          if (m.delta) onDelta?.(m.delta);
          if (m.replace !== undefined) onDelta?.(m.replace, true);
          if (m.done) done = m;
        }
        if (chunk.done) break;
      }
      if (!done) throw fail('upstream');
      return done;
    }
  }

  /* Cùng kiểu gọi với trợ lí của claude.ai, để js/ai.js dùng được nguyên vẹn. */
  async function backend(input, opts = {}) {
    let messages = typeof input === 'string' ? [{ role: 'user', content: input }] : input.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content }));
    const tools = opts.tools?.map(t => ({ name: t.name, description: t.description, input_schema: t.inputSchema }));
    let text = '';
    const onDelta = (d, replace) => { text = replace ? d : text + d; opts.onText?.({ text }); };
    for (let round = 0; round < 4; round++) {
      const r = await request({ messages, tools }, opts.signal, onDelta);
      lastId = r.id || lastId;
      if (r.stop_reason !== 'tool_use') break;
      const results = [];
      for (const block of r.content.filter(b => b.type === 'tool_use')) {
        const tool = opts.tools.find(t => t.name === block.name);
        try { results.push({ type: 'tool_result', tool_use_id: block.id, content: JSON.stringify(await tool.execute(block.input)) }); }
        catch (e) { results.push({ type: 'tool_result', tool_use_id: block.id, content: 'Không thực hiện được: ' + e.message, is_error: true }); }
      }
      messages = [...messages, { role: 'assistant', content: r.content }, { role: 'user', content: results }];
      if (text) text += '\n\n';
    }
    showReport();
    return { text: text.trim() || 'Thầy chưa trả lời được câu này, em hỏi lại cách khác nhé.' };
  }
  backend.json = async prompt => {
    const { text } = await backend(prompt);
    const start = text.search(/[[{]/), end = Math.max(text.lastIndexOf(']'), text.lastIndexOf('}'));
    if (start < 0 || end < start) throw fail('upstream');
    return JSON.parse(text.slice(start, end + 1));
  };

  function showReport() {
    const b = document.getElementById('ai-report');
    if (b && lastId) { b.hidden = false; b.disabled = false; b.textContent = 'Báo cáo câu trả lời vừa rồi'; }
  }

  /* Lời nhắc và nút báo cáo trong khung trợ lí. */
  function decorate() {
    const panel = document.getElementById('p-ai'), log = document.getElementById('log');
    const note = document.createElement('p');
    note.className = 'small ai-note';
    note.innerHTML = 'Em đang trò chuyện với <b>AI (Claude)</b>, không phải người thật; AI có thể sai. Đừng gửi thông tin cá nhân. Thầy cô xem được nhật kí hỏi đáp. <a href="quyen-rieng-tu.html" target="_blank" rel="noopener">Quyền riêng tư</a> · <a href="nhat-ki.html" target="_blank" rel="noopener">Nhật kí cho giáo viên</a>';
    panel.querySelector('.ai-head').after(note);
    const report = document.createElement('button');
    report.type = 'button'; report.id = 'ai-report'; report.className = 'quiet'; report.hidden = true;
    report.onclick = async () => {
      report.disabled = true;
      try { await request({ kind: 'report', id: lastId }); report.textContent = 'Đã gửi báo cáo cho thầy cô'; }
      catch { report.disabled = false; report.textContent = 'Chưa gửi được, bấm lại'; }
    };
    log.after(report);
    document.getElementById('aiclear').addEventListener('click', () => { report.hidden = true; lastId = null; });
  }

  /* Thay cách kết nối của AI: chỉ bật khi máy chủ đã được cấu hình khoá và mã. */
  AI.init = function () {
    this.ready = fetch(URL_AI, { headers: { accept: 'application/json' } }).then(r => r.ok ? r.json() : null).catch(() => null).then(s => {
      if (!s?.ready) return false;
      this.fn = backend; decorate(); return true;
    });
    return this.ready;
  };
  const explain = AI.explain;
  AI.explain = e => ({ no_code: 'Em cần mã lớp để hỏi trợ lí AI. Bấm Gửi lại khi đã có mã.', not_configured: 'Trợ lí AI chưa được cấu hình đúng. Em báo thầy cô nhé.', daily_limit: 'Trợ lí AI đã hết lượt của hôm nay.', too_long: 'Cuộc trò chuyện dài quá. Bấm Xoá hội thoại rồi hỏi lại.' })[e?.code] || explain.call(AI, e);
})();
