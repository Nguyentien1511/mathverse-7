/* Kí hiệu toán.
   Dữ liệu viết giản lược ("^xOy = 60°", "ΔABC = ΔDEF", "a ∥ b").
   M.tex()  đổi thành LaTeX đặt trong $…$ (dán vào Word rồi bấm Toggle TeX của MathType được),
   M.html() dựng phần $…$ bằng KaTeX, M.copyText() lấy lại mã $…$ từ nội dung đang hiển thị. */
const M = (() => {
  const EN = typeof window !== 'undefined' && window.HH7_LANG === 'en';
  const STOP = new Set('SGK AI STEM THCS GDPT CV GT KL BGD GDĐT OK PDF II III IV VI VII VIII IX XI SSS SAS ASA NOT OPEN EN US VI'.split(' '));
  /* Tiếng Anh: mạo từ "a", "A" đầu câu và vài từ (On, At, By, It, I) trông giống tên điểm, tên đường, tên tia. */
  const AFTER = /^(?:and|or|is|are|at|in|on|of|to|by|with|so|then|nor|from|meets|cuts|lies|be|does|do|has|have|will|would|not|must|can|cannot|but|if|as|than|into|through|cm|dm|mm|km)$/;
  const english = (word, before, after) => {
    const next = after.match(/^\s+([A-Za-z]+)/)?.[1], lower = !!next && /^[a-z]{2,}$/.test(next);
    const start = /(?:^|[.!?;:“"()→–—]|\n)\s*$/.test(before);
    if (word === 'a' && /^\s+(?:[“"…]|\d)/.test(after)) return !/(?:\b(?:lines?|rays?|sides?|edge|width|length|radius)|[⊥∥+−·=<>×]|\/\/)\s*$/.test(before);
    if (word === 'a') return lower && !AFTER.test(next) && !/(?:\b(?:lines?|rays?)|[⊥∥+−·=<>×]|\/\/)\s*$/.test(before)
      && !/^\s+(?:parallel|perpendicular)\s+to\s+[a-z]′?(?![A-Za-z]|\s+[a-z]{2})/.test(after);
    if (word === 'A') return start && ((lower && !AFTER.test(next)) || /^\s+\d/.test(after));
    if (word === 'On') return /^(?:the|a|line|ray|side|this|that|which|its|each|both)$/.test(next || '');
    if (word === 'At') return lower ? next !== 'bisects' : /^[A-Z]$/.test(next || '') && start;
    if (word === 'By') return /^(?:the|a|which|Euclid|definition)$/.test(next || '');
    if (word === 'It') return lower;
    if (word === 'I') return /^(?:think|guess|am|was|can|could|will|would|have)$/.test(next || '');
    return false;
  };
  const UNIT = new Set(['cm', 'dm', 'mm', 'km', 'm']);
  const OPS = { '=': '=', '≠': '\\ne', '<': '<', '>': '>', '≤': '\\le', '≥': '\\ge', '≈': '\\approx', '+': '+', '−': '-', '·': '\\cdot', '×': '\\times', '∥': '\\;//\\;', '⊥': '\\perp', '∈': '\\in', '⇒': '\\Rightarrow', '→': '\\to', ':': ':', '/': '/' };
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const CAPS = /^(?:[A-Z][′'₀-₉]*)+$/, RAY = /^(?:[A-Z][xyzmt]|On|[a-z]′?[A-Z][a-z])′?$/, LINE = /^(?:xx′|yy′|zz′|tt′|x′y′|xy|mn|uv|pq|mt)$/, PROD = /^(?:ab|bc|ac|ah|bh|ch)$/, VAR = /^[a-dhkmnpqtuvxyz]′?$/;
  const NAME = "(?:(?:[A-Z][′'₀-₉]*){1,3}|[a-z]′?[A-Z][a-z]′?|[a-dhkmnpqtuvxyz])(?![\\p{L}\\p{M}\\d′'₀-₉)])";
  const conv = w => w.replace(/′/g, "'").replace(/[₀-₉]+/g, d => `_{${[...d].map(c => SUB.indexOf(c)).join('')}}`);

  /* "góc A" → ^A, "hai góc A, B" → hai góc ^A, ^B. */
  const angles = s => s
    .replace(new RegExp(`((?:[Hh]ai|[Bb]a|[Cc]ác|[Bb]ốn) góc )(${NAME}(?:(?:, | và )${NAME})+)`, 'gu'), (_, head, list) => head + list.replace(new RegExp(NAME, 'gu'), n => STOP.has(n) ? n : '^' + n))
    .replace(new RegExp(`(?<![\\p{L}])[Gg]óc (bẹt )?(${NAME})`, 'gu'), (all, flat, n) => STOP.has(n) ? all : flat ? `góc bẹt ^${n}` : `^${n}`);

  /* "S xung quanh" → Sxq như sách giáo khoa. */
  const areas = s => s.replace(/(?<![\p{L}])S (xung quanh|toàn phần|đáy)(?![\p{L}])/gu, (_, k) => k === 'xung quanh' ? 'Sxq' : k === 'toàn phần' ? 'Stp' : 'Sđáy');

  function tokens(s) {
    const re = /(\b[cg]\.[cg]\.[cg]\b|\b3D\b|(?:Hình|hình|Bài|bài|Chương|chương|trang|tr\.|tập|mục|Câu|câu|Luyện tập|Vận dụng|Thực hành|lớp|Toán|Figures?|figures?|Lessons?|lessons?|Chapters?|chapters?|pages?|p\.|Exercises?|exercises?|Questions?|questions?|Practice|Application|Activity|Task|Grade|Math) (?:\d+(?:\.\d+)*[a-d]?|[IVX]+)(?![\p{L}\d])|(?<![\p{L}])y tế)|([\^Δ△])?(?:(\d{1,3}(?: \d{3})+(?![\d,])|\d+(?:,\d+)?(?:\.\d+)*)|((?:\p{L}\p{M}*[′'₀-₉]*)+))|([ \t]+)|(\/\/)|([^])/gu;
    const out = []; let m, depth = 0;
    const push = (k, raw, tex = raw, strong = false, more) => out.push({ k, raw, tex, strong, ...more });
    const last = () => { for (let i = out.length - 1; i >= 0; i--) if (out[i].k !== 'sp') return out[i]; };
    while ((m = re.exec(s))) {
      const [raw, keep, pre = '', num, word, sp, par, sym] = m;
      if (keep) push('t', keep);
      else if (sp) push('sp', sp);
      else if (par) push('op', par, OPS['∥']);
      else if (num) {
        if (pre) push('t', pre);
        if (num.includes('.') && !(EN && /^\d+\.\d+$/.test(num))) push('t', num); else push('m', num, num.replace(',', '{,}').replace(/ /g, '\\,'), false, { num: true });
      } else if (word) {
        const prev = last();
        if (pre === '^') push('m', raw, `\\widehat{${conv(word)}}`, true);
        else if (EN && !pre && english(word, s.slice(0, m.index), s.slice(re.lastIndex))) push('t', word);
        else if (pre) { if (CAPS.test(word)) push('m', raw, `\\Delta ${conv(word)}`, true); else { push('t', pre); push('t', word); } }
        else if ((UNIT.has(word) || word === 'l') && prev?.num) { while (out.at(-1).k === 'sp') out.pop(); Object.assign(prev, { raw: prev.raw + ' ' + word, tex: `${prev.tex}\\,\\text{${word}}`, strong: true, num: false, unit: true }); }
        else if (UNIT.has(word) && /[²³]/.test(s[re.lastIndex] || '')) { if (out.at(-1)?.raw === '/') { out.at(-1).k = 't'; push('t', word + s[re.lastIndex++]); } else push('m', word, `\\text{${word}}`, true, { unit: true }); }
        else if (UNIT.has(word) && word !== 'm') push('t', word);
        else if (/^S(?:xq|tp|đáy)$/.test(word)) push('m', word, `S_{\\text{${word.slice(1)}}}`, true);
        // "AI" là đoạn thẳng khi đứng cạnh phép tính, còn lại là trí tuệ nhân tạo.
        else if ((word === 'AI' || PROD.test(word)) && (prev?.num || prev?.k === 'op' || /^\s*(?:[<≤=>≥+−]|là đường)/.test(s.slice(re.lastIndex)))) push('m', word, word, true);
        else if (VAR.test(word) && s[re.lastIndex] === ')' && depth === 0) { push('t', word + ')'); re.lastIndex++; }
        else if ((CAPS.test(word) && !STOP.has(word)) || (RAY.test(word) && !['Em', 'Ta'].includes(word)) || LINE.test(word) || VAR.test(word)) push('m', word, conv(word), true);
        else push('t', word);
      } else if (sym === '°' || sym === '%') { const p = out.at(-1); if (p?.k === 'm') Object.assign(p, { raw: p.raw + sym, tex: p.tex + (sym === '°' ? '^\\circ' : '\\%'), strong: true, num: false }); else push('t', sym); }
      else if (sym === '²' || sym === '³') { const p = out.at(-1); if (p?.k === 'm' || p?.k === 'close') Object.assign(p, { raw: p.raw + sym, tex: `${p.tex}^${sym === '²' ? 2 : 3}`, strong: true }); else push('t', sym); }
      else if (sym === '⅔' || sym === '½') push('m', sym, sym === '⅔' ? '\\frac{2}{3}' : '\\frac{1}{2}', true, { frac: true });
      else if (sym === '?' && last()?.raw === '=') push('m', sym, '{?}', false, { gap: true });
      else if (sym === '|') push('m', sym, '|');
      else if (sym === '(') { depth++; push('open', sym); }
      else if (sym === ')') { depth--; push('close', sym); }
      else if (sym === '\n') { depth = 0; push('t', sym); }
      // ":" là phép chia khi có khoảng trắng phía trước; "/" là phân số khi viết liền ("19 / 54 khối" là chữ).
      else if (OPS[sym] && !(sym === ':' && out.at(-1)?.k !== 'sp') && !(sym === '/' && out.at(-1)?.k === 'sp')) push('op', sym, OPS[sym]);
      else push('t', raw);
    }
    return out;
  }

  /* Một đoạn liền các kí hiệu → một công thức, hoặc giữ nguyên nếu chỉ là số, dấu câu. */
  function emit(run) {
    const stack = [], lone = new Set();
    run.forEach((x, i) => { if (x.k === 'open') stack.push(i); else if (x.k === 'close' && stack.pop() === undefined) lone.add(i); });
    stack.forEach(i => lone.add(i));
    if (lone.size) { const i = Math.min(...lone); return emit(run.slice(0, i)) + run[i].raw + emit(run.slice(i + 1)); }
    let a = 0, b = run.length;
    const lead = i => run[i].k === 'sp' || (run[i].k === 'op' && !(run[i].raw === '−' && run[i + 1]?.k === 'm'));
    while (a < b && lead(a)) a++;
    while (b > a && (run[b - 1].k === 'sp' || run[b - 1].k === 'op')) b--;
    const body = run.slice(a, b), head = run.slice(0, a).map(x => x.raw).join(''), tail = run.slice(b).map(x => x.raw).join('');
    const hasM = body.some(x => x.k === 'm'), ok = hasM && (body.some(x => x.strong) || body.some(x => x.k === 'op'));
    if (!ok) return head + body.map(x => x.raw).join('') + tail;
    const t = body.filter(x => x.k !== 'sp');
    for (let i = 1; i < t.length - 1; i++) if (t[i].raw === '/' && t[i - 1].num && t[i + 1].num) t.splice(i - 1, 3, { tex: `\\frac{${t[i - 1].tex}}{${t[i + 1].tex}}` });
    return `${head}$${t.map(x => x.tex).join(' ').replace(/ (\^)/g, '$1')}$${tail}`;
  }

  function plain(s) {
    const t = tokens(angles(areas(s))); let out = '', run = [];
    const flush = () => { if (run.length) out += emit(run); run = []; };
    t.forEach((x, i) => {
      if (x.k === 't') { flush(); out += x.raw; return; }
      if (x.k === 'sp') {
        const p = run.at(-1), n = t[i + 1];
        if (p && n && !p.gap && !((p.num || p.frac) && n.strong) && (p.k === 'm' || p.k === 'close') && (n.k === 'm' || n.k === 'open')) { flush(); out += x.raw; return; }
      }
      run.push(x);
    });
    flush(); return out;
  }

  const EXPLICIT = /(\$\$[^$]+\$\$|\$[^$\n]+\$)/;
  const tex = s => String(s ?? '').replace(/\\\[([\s\S]+?)\\\]/g, '$$$$$1$$$$').replace(/\\\(([\s\S]+?)\\\)/g, '$$$1$$').split(EXPLICIT).map((p, i) => i % 2 ? p : plain(p)).join('');

  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const cache = new Map();
  const draw = (src, display) => {
    const key = (display ? 'D' : 'i') + src;
    if (!cache.has(key)) { if (cache.size > 6000) cache.clear(); cache.set(key, katex.renderToString(src, { displayMode: display, throwOnError: false, strict: 'ignore' })); }
    return cache.get(key);
  };
  const html = s => {
    if (typeof katex === 'undefined') return esc(String(s ?? ''));
    const p = tex(s).split(EXPLICIT);
    let out = '';
    for (let i = 0; i < p.length; i += 2) {
      let text = p[i];
      const f = p[i + 1];
      if (f === undefined) return out + esc(text);
      const block = f.startsWith('$$'), body = block ? f.slice(2, -2) : f.slice(1, -1);
      /* Công thức ngắn đi liền với dấu ngoặc, dấu câu cạnh nó để dấu không rớt sang dòng khác. */
      const short = !block && body.length <= 60;
      const open = short ? (text.match(/[(“]+$/)?.[0] || '') : '', close = short ? (p[i + 2]?.match(/^[.,;:!?)\]”°%]+/)?.[0] || '') : '';
      out += esc(text.slice(0, text.length - open.length));
      out += open || close ? `<span class="nb">${esc(open)}${draw(body, block)}${esc(close)}</span>` : draw(body, block);
      if (close) p[i + 2] = p[i + 2].slice(close.length);
    }
    return out;
  };
  const set = (el, s) => { el.innerHTML = html(s); return el; };

  /* Chữ của một khối trên trang, công thức trả về dạng $…$. */
  const BLOCK = /^(P|LI|H1|H2|H3|DIV|SECTION|ARTICLE|SUMMARY|DETAILS|OL|UL|HEADER|PRE|DL|DT|DD)$/;
  function copyText(root) {
    const walk = n => {
      if (n.nodeType === 3) return n.textContent;
      if (n.nodeType !== 1 || /^(BUTTON|INPUT|LABEL|NAV|SELECT|TEXTAREA)$/.test(n.tagName) || n.matches('.bl, .nb, .nb-ds, .tl-bai, .tl-khung')) return ''; // bài làm, điểm chấm, tệp kèm không chép theo đề
      if (n.tagName.toLowerCase() === 'svg') return EN ? '\n[Figure]\n' : '\n[Hình vẽ]\n';
      if (n.classList.contains('katex') || n.classList.contains('katex-display')) { const a = n.querySelector('annotation'); return a ? `$${a.textContent}$` : ''; }
      const t = [...n.childNodes].map(walk).join('');
      return BLOCK.test(n.tagName) || n.classList.contains('ytach') ? `\n${n.tagName === 'LI' ? '- ' : ''}${t}\n` : t;
    };
    return walk(root).replace(/[ \t]*\n[ \t]*/g, '\n').replace(/\n{2,}/g, '\n').trim();
  }
  return { tex, html, set, copyText };
})();
