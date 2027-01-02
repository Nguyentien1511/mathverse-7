// Trích các đoạn chữ tiếng Việt (chuỗi, mảnh chuỗi mẫu, biểu thức chính quy) trong một tệp JS.
import { parse } from 'acorn';

export const VI = /[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i;
/* Từ tiếng Việt không dấu hay gặp trong chuỗi ngắn. */
const PLAIN = /(^|[^\p{L}])(STT|Sai|sai|Sao|sao|Xem|xem|cho|Cho|Em|em|Nam|Tam|tam|Hai|hai|Ba|ba|trang|Trang|Xong|xong|Vui|Tim|tim|Lan|lan|Kho|kho|Sang|sang|Xanh|xanh|Vang|Chia|chia|Chung|chung|Trong|trong|Sau|sau|Thu|thu|Qua|qua|Ta|ta|Bao|bao|Khi|khi|Ra|Vi|vi|Theo|theo|Anh|anh|Chi|chi|Gian|Nay|nay|Hay|hay|Con|con|Dung|dung|Phim|phim|Cao|cao|Xoay|xoay|Tia|tia|Thanh|thanh)([^\p{L}]|$)/u;
const wanted = s => VI.test(s) || PLAIN.test(s);

/** Trả về các đoạn theo thứ tự xuất hiện: { kind: dấu nháy | '`' | '/', start, end, raw }. */
export function literals(code) {
  const ast = parse(code, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowHashBang: true });
  const out = [];
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal' && typeof n.value === 'string') { if (wanted(n.value)) out.push({ kind: code[n.start], start: n.start + 1, end: n.end - 1, raw: code.slice(n.start + 1, n.end - 1) }); }
    else if (n.type === 'Literal' && n.regex) { if (VI.test(n.regex.pattern)) out.push({ kind: '/', start: n.start, end: n.end, raw: code.slice(n.start, n.end) }); }
    else if (n.type === 'TemplateElement') { if (wanted(n.value.cooked ?? '')) out.push({ kind: '`', start: n.start, end: n.end, raw: code.slice(n.start, n.end) }); }
    for (const [k, v] of Object.entries(n)) if (k !== 'type' && v && typeof v === 'object') (Array.isArray(v) ? v : [v]).forEach(walk);
  })(ast);
  return out.sort((a, b) => a.start - b.start);
}
