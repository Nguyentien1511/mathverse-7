// Dựng bản tiếng Anh js/en/ từ mã tiếng Việt và bảng dịch i18n/en/*.json.  Chạy: npm install && npm run build
// Sửa chữ tiếng Việt trong mã thì sửa cả khoá tương ứng trong i18n/en/, rồi chạy lại. Thêm --missing để xem chỗ chưa dịch.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'acorn';
import { literals, VI } from './extract.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '..');
/* Gốc mã: bản làm việc có js/, bản triển khai có public/js/. */
const BASE = existsSync(join(ROOT, 'public/js')) ? join(ROOT, 'public') : ROOT;

const escape = (s, q) => q === '`'
  ? s.replace(/(\\*)(`|\$\{)/g, (m, b, c) => b.length % 2 ? m : `${b}\\${c}`)
  : s.replace(new RegExp(`(\\\\*)${q}`, 'g'), (m, b) => b.length % 2 ? m : `${b}\\${q}`);

const must = (s, re, to) => { if (!re.test(s)) throw new Error(`không tìm thấy chỗ cần thay: ${re}`); return s.replace(re, to); };

let bad = 0;
for (const name of readdirSync(join(HERE, 'en')).sort()) {
  const { file, map } = JSON.parse(readFileSync(join(HERE, 'en', name), 'utf8'));
  /* web-ai.js chỉ có trên website: khi làm việc nằm ở web/, khi triển khai nằm ở public/js/. */
  const extra = file.startsWith('web/'), deployed = extra && BASE !== ROOT;
  const rel = deployed ? `js/${file.slice(4)}` : file, source = join(extra && !deployed ? ROOT : BASE, rel);
  if (!existsSync(source)) { console.log('bỏ qua (không có tệp):', file); continue; }
  const code = readFileSync(source, 'utf8');
  let out = '', at = 0, done = 0;
  const missing = [];
  for (const x of literals(code)) {
    if (!Object.hasOwn(map, x.raw)) { if (VI.test(x.raw)) missing.push(x.raw); continue; }
    out += code.slice(at, x.start) + (x.kind === '/' ? map[x.raw] : escape(map[x.raw], x.kind));
    at = x.end; done++;
  }
  out += code.slice(at);
  /* Hai chỗ không dịch từng chữ được: ô chữ (soạn riêng bằng tiếng Anh) và tên ngắn của chương IV. */
  if (file === 'js/games/dau-truong.js') out = must(out, /const KEYS = \[[\s\S]*?\n {6}\];\n/, () => readFileSync(join(HERE, 'keys.en.js'), 'utf8'));
  if (file === 'js/noi-dung.js') out = out.replace(/"short": "Tam giác bằng nhau"/, '"short": "Congruent triangles"');
  /* Bản tiếng Anh: bảng thuật ngữ chỉ hiện tiếng Anh (bỏ cột tiếng Việt và định nghĩa bị lặp). */
  if (file === 'js/pages.js') {
    out = must(out, /<b>\$\{esc\(t\.vi\)\}<\/b>/, () => '');
    out = must(out, /<b>\$\{esc\(x\.vi\)\}<\/b>/, () => '');
    out = must(out, /\$\{t\.defEn \? `[^`]*` : ''\}/, () => '');
  }
  if (file === 'js/reader.js') {
    out = must(out, /a\.vi\.localeCompare\(b\.vi, 'vi'\)/, () => 'a.en.localeCompare(b.en)');
    out = must(out, /<th>[^<]*<\/th><th>[^<]*<\/th><th>([^<]*)<\/th><\/tr>\$\{rows\.map/, (m, chuong) => `<th>Term</th><th>${chuong}</th></tr>\${rows.map`);
    out = must(out, /<th>\$\{esc\(t\.vi\)\}<\/th><td lang="en">\$\{esc\(t\.en\)\}<\/td>/, () => '<th>${esc(t.en)}</th>');
    out = must(out, /<dt>\$\{esc\(t\.vi\)\} <span lang="en">\(\$\{esc\(t\.en\)\}\)<\/span><\/dt>/, () => '<dt>${esc(t.en)}</dt>');
  }
  /* Tiếng Anh dùng dấu chấm thập phân và kiểu ngày của tiếng Anh. */
  out = out.replace(/\.replace\('\.', ','\)/g, '').replace(/'(vi-VN|en-US)'/g, "'en-GB'").replace(/\{,\}/g, '.');
  try { parse(out, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true }); }
  catch (e) { console.log('LỖI cú pháp', file, e.message); bad++; continue; }
  const target = extra && !deployed ? join(ROOT, 'web/en', file.slice(4)) : join(BASE, 'js/en', rel.slice(3));
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `/* Tệp sinh tự động bởi i18n/build.mjs từ ${file} – đừng sửa trực tiếp. */\n${out}`);
  console.log(file.padEnd(26), 'đã dịch', String(done).padStart(4), ' còn tiếng Việt', missing.length);
  if (process.argv.includes('--missing')) missing.forEach(m => console.log('     ·', m.slice(0, 110)));
}
/* Bài học chưa có bảng dịch (các chương Đại số, Thống kê, Xác suất): dùng tạm bản tiếng Việt để bản tiếng Anh không thiếu tệp. */
const mapped = new Set(readdirSync(join(HERE, 'en')).map(n => JSON.parse(readFileSync(join(HERE, 'en', n), 'utf8')).file));
for (const f of readdirSync(join(BASE, 'js/sgk'))) {
  if (mapped.has(`js/sgk/${f}`)) continue;
  mkdirSync(join(BASE, 'js/en/sgk'), { recursive: true });
  /* Trang tìm chương theo tên "Chapter …" nên riêng tên chương phải dịch. */
  const titles = JSON.parse(readFileSync(join(HERE, 'en/noi-dung_js.json'), 'utf8')).map;
  writeFileSync(join(BASE, 'js/en/sgk', f), readFileSync(join(BASE, 'js/sgk', f), 'utf8').replace(/"name": "(Chương [^"]+)"/, (all, name) => {
    if (!titles[name]) throw new Error(`thiếu tên tiếng Anh của "${name}"`);
    return `"name": ${JSON.stringify(titles[name])}`;
  }));
  console.log(`js/sgk/${f}`.padEnd(26), 'chưa dịch, chép nguyên bản tiếng Việt');
}
/* Mô phỏng các bài mới chưa dịch: chép nguyên để bản tiếng Anh vẫn đủ tệp. */
for (const f of readdirSync(join(BASE, 'js')).filter(f => /^sims\d+\.js$/.test(f) && !mapped.has(`js/${f}`))) {
  mkdirSync(join(BASE, 'js/en'), { recursive: true });
  copyFileSync(join(BASE, 'js', f), join(BASE, 'js/en', f));
  console.log(`js/${f}`.padEnd(26), 'chưa dịch, chép nguyên bản tiếng Việt');
}
mkdirSync(join(BASE, 'js/en'), { recursive: true });
copyFileSync(join(HERE, 'dom.js'), join(BASE, 'js/en/dom.js'));
process.exit(bad ? 1 : 0);
