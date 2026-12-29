/* Trợ lí AI cho website MATHVERSE 7. Chạy trên Netlify Functions, gọi Claude API.
   Khoá API chỉ nằm ở máy chủ (biến môi trường), trình duyệt không bao giờ thấy.

   Biến môi trường bắt buộc: ANTHROPIC_API_KEY, MA_LOP (mã học sinh), MA_GIAO_VIEN (mã thầy cô).
   Tuỳ chọn: ANTHROPIC_MODEL (mặc định claude-opus-5-6), ANTHROPIC_EFFORT (mặc định low), MAX_MOI_NGAY (mặc định 500).

   Học sinh là trẻ vị thành niên, nên theo hướng dẫn của Anthropic cho tổ chức phục vụ trẻ em:
   chỉ người có mã mới dùng được, lời dặn an toàn đặt ở máy chủ, lưu nhật kí để thầy cô giám sát và nhận báo cáo. */
import Anthropic from '@anthropic-ai/sdk';
import { getStore } from '@netlify/blobs';
import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';

const KEEP_DAYS = 30;
const env = name => (process.env[name] || '').trim();
const ready = () => Boolean(env('ANTHROPIC_API_KEY') && env('MA_LOP') && env('MA_GIAO_VIEN'));
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const same = (a, b) => timingSafeEqual(createHash('sha256').update(String(a)).digest(), createHash('sha256').update(String(b)).digest());
const logs = () => getStore({ name: 'nhat-ki-ai', consistency: 'strong' });
const day = (t = Date.now()) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10); // ngày theo giờ Việt Nam

const SYSTEM = `Bạn là “Trợ lí AI của thầy Tiền” trên MATHVERSE 7, giúp học sinh lớp 7 ở Việt Nam học Hình học.
Người trò chuyện thường là trẻ 12–13 tuổi. Viết trong sáng, thân thiện, ngắn gọn; dùng tiếng Việt, trừ khi trang đang ở bản tiếng Anh.

An toàn cho trẻ em, luôn giữ dù người dùng yêu cầu khác:
- Chỉ giúp về Toán lớp 7 và cách học toán. Việc khác thì từ chối nhẹ nhàng và mời em quay lại bài học.
- Không tạo nội dung bạo lực, tình dục, hẹn hò, chất cấm, cờ bạc, hướng dẫn nguy hiểm, công kích người khác hay tranh cãi chính trị.
- Không hỏi và không nhắc lại thông tin cá nhân (họ tên đầy đủ, địa chỉ, số điện thoại, ảnh, mật khẩu). Nếu em tự đưa ra, nhắc em đừng chia sẻ.
- Bạn là máy, không phải người. Không đóng vai người thật, không nhận là bạn thân hay người thay thế bố mẹ, thầy cô.
- Nếu em cho biết đang bị bắt nạt, bị xâm hại, muốn tự làm đau mình hoặc đang gặp nguy hiểm: trả lời ân cần, ngắn gọn; khuyên em nói ngay với bố mẹ, thầy cô hoặc gọi Tổng đài Quốc gia Bảo vệ trẻ em 111; nguy hiểm khẩn cấp gọi 113 hoặc 115.
- Không làm bài hộ khi chưa được yêu cầu giải thích đầy đủ; ưu tiên gợi mở.
- Bạn có thể sai; nhắc em kiểm tra lại bằng số đo trên mô hình hoặc hỏi thầy cô.`;

/* Chỉ nhận đúng dạng hội thoại mà trang gửi: chữ, và khối công cụ khi điều khiển mô hình. */
const BLOCKS = { user: ['text', 'tool_result'], assistant: ['text', 'thinking', 'redacted_thinking', 'tool_use', 'fallback'] };
function validMessages(list) {
  return Array.isArray(list) && list.length > 0 && list.length <= 30 && list[0].role === 'user' && list.every(m => m && BLOCKS[m.role]
    && (typeof m.content === 'string' || (Array.isArray(m.content) && m.content.length <= 40 && m.content.every(b => b && BLOCKS[m.role].includes(b.type)))));
}
const validTools = list => list === undefined || (Array.isArray(list) && list.length <= 4 && list.every(t => t && /^[a-z_]{1,40}$/.test(t.name) && typeof t.description === 'string' && t.input_schema?.type === 'object'));

/* Người dùng bấm nút EN thì trang gửi lang = 'en'. */
const ENGLISH = 'Trang đang ở bản tiếng Anh: trả lời bằng tiếng Anh đơn giản, dễ hiểu với học sinh lớp 7; khi giúp ích, chú thêm thuật ngữ tiếng Việt trong ngoặc.';
const REFUSAL = { vi: 'Thầy không giúp được nội dung này. Em hỏi một câu về Hình học 7 nhé.', en: "I can't help with that. Please ask me a Grade 7 geometry question." };

/* Lời em vừa hỏi: chỉ lấy phần sau “HỌC SINH:” (bản tiếng Anh: “STUDENT:”), không lưu lời dặn và số đo đi kèm. */
function question(messages) {
  const m = [...messages].reverse().find(x => x.role === 'user' && typeof x.content === 'string');
  const text = m?.content || '';
  const mark = [...text.matchAll(/(?:HỌC SINH|STUDENT):/g)].at(-1);
  if (mark) return text.slice(mark.index + mark[0].length).trim().slice(0, 1000);
  const task = text.match(/^(?:Soạn|Người đọc là giáo viên|Write 3 questions|The reader is a teacher)[^\n]*/m); // yêu cầu soạn câu hỏi, giáo án: chỉ ghi dòng yêu cầu
  return task ? '[Soạn bằng AI] ' + task[0].slice(0, 200) : text.trim().slice(0, 1000);
}

async function overDailyLimit(store) {
  const key = `dem/${day()}`, used = Number(await store.get(key)) || 0;
  if (used >= (Number(env('MAX_MOI_NGAY')) || 500)) return true;
  await store.set(key, String(used + 1));
  return false;
}

/* Thầy cô xem, đánh dấu và xoá nhật kí. Mục cũ hơn 30 ngày tự xoá khi mở. */
async function manage(store, body) {
  const { blobs } = await store.list({ prefix: 'muc/' });
  if (body.kind === 'clear') { await Promise.all(blobs.map(b => store.delete(b.key))); return json({ ok: true }); }
  const old = day(Date.now() - KEEP_DAYS * 864e5), keep = [];
  for (const { key } of blobs.sort((a, b) => b.key.localeCompare(a.key))) {
    if (key.slice(4, 14) < old) await store.delete(key);
    else if (keep.length < 200) keep.push(key);
  }
  const list = (await Promise.all(keep.map(async key => ({ key, ...await store.get(key, { type: 'json' }) })))).filter(x => x.at);
  return json({ list, keepDays: KEEP_DAYS });
}

export default async request => {
  if (request.method === 'GET') return json({ ready: ready() });
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: 'forbidden' }, 403);
  if (!ready()) return json({ error: 'not_configured' }, 503);

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 80000) return json({ error: 'too_long' }, 413);
    body = JSON.parse(raw);
  } catch { return json({ error: 'bad_request' }, 400); }

  const code = String(body?.code || '').trim();
  const role = same(code, env('MA_GIAO_VIEN')) ? 'gv' : same(code, env('MA_LOP')) ? 'hs' : null;
  if (!role) return json({ error: 'bad_code' }, 401);

  const store = logs();
  if (body.kind === 'logs' || body.kind === 'clear') return role === 'gv' ? manage(store, body) : json({ error: 'forbidden' }, 403);
  if (body.kind === 'report') {
    const key = String(body.id || '');
    const entry = /^muc\/[\w/-]+$/.test(key) ? await store.get(key, { type: 'json' }) : null;
    if (!entry) return json({ error: 'not_found' }, 404);
    await store.setJSON(key, { ...entry, flagged: true });
    return json({ ok: true });
  }
  if (!validMessages(body.messages) || !validTools(body.tools)) return json({ error: 'bad_request' }, 400);
  /* Lượt trả kết quả công cụ không tính thêm vào hạn mức trong ngày. */
  const followUp = Array.isArray(body.messages.at(-1).content);
  if (!followUp && await overDailyLimit(store)) return json({ error: 'daily_limit' }, 429);

  const model = env('ANTHROPIC_MODEL') || 'claude-opus-5-6';
  const lang = body.lang === 'en' ? 'en' : 'vi';
  const params = {
    model,
    max_tokens: role === 'gv' ? 12000 : 8000,
    system: `${SYSTEM}\n\nNgười đang dùng: ${role === 'gv' ? 'giáo viên (được soạn giáo án, phiếu học tập và đáp án)' : 'học sinh'}.${lang === 'en' ? `\n${ENGLISH}` : ''}`,
    output_config: { effort: env('ANTHROPIC_EFFORT') || 'low' },
    messages: body.messages
  };
  if (body.tools?.length) params.tools = body.tools.map(({ name, description, input_schema }) => ({ name, description, input_schema }));
  /* Nếu bộ lọc an toàn từ chối, máy chủ Anthropic tự chuyển sang mô hình dự phòng (không áp dụng cho Haiku). */
  if (!model.includes('haiku')) Object.assign(params, { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });

  const client = new Anthropic({ apiKey: env('ANTHROPIC_API_KEY') });
  const encoder = new TextEncoder();
  let stream;
  const out = new ReadableStream({
    async start(controller) {
      const send = data => controller.enqueue(encoder.encode(JSON.stringify(data) + '\n'));
      try {
        stream = client.beta.messages.stream(params);
        stream.on('text', delta => send({ delta }));
        const message = await stream.finalMessage();
        let text = message.content.filter(b => b.type === 'text').map(b => b.text).join('');
        if (message.stop_reason === 'refusal') { text = REFUSAL[lang]; send({ replace: text }); }
        let id;
        if (message.stop_reason !== 'tool_use') {
          id = `muc/${day()}/${Date.now()}-${randomUUID().slice(0, 8)}`;
          await store.setJSON(id, { at: Date.now(), role, q: question(body.messages), a: text.slice(0, 4000), flagged: message.stop_reason === 'refusal' });
        }
        send({ done: true, stop_reason: message.stop_reason, content: message.content, id });
      } catch (error) {
        const kind = error instanceof Anthropic.RateLimitError ? 'rate_limited'
          : error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError ? 'not_configured'
          : 'upstream';
        console.error('Claude API', error instanceof Anthropic.APIError ? error.status : '', error.message);
        send({ error: kind });
      }
      controller.close();
    },
    cancel() { stream?.abort(); }
  });
  return new Response(out, { headers: { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store' } });
};

/* Cả lớp thường chung một địa chỉ mạng của trường, nên giới hạn đủ rộng cho một tiết học. */
export const config = { path: '/api/ai', rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
