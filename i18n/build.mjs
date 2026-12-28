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
  if (file === 'js/noi-dung.js') out = must(out, /"short": "Tam giác bằng nhau"/, () => '"short": "Congruent triangles"');
  /* Tiếng Anh dùng dấu chấm thập phân và kiểu ngày của tiếng Anh. */
  out = out.replace(/\.replace\('\.', ','\)/g, '').replace(/'(vi-VN|en-US)'/g, "'en-GB'");
  try { parse(out, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true }); }
  catch (e) { console.log('LỖI cú pháp', file, e.message); bad++; continue; }
  const target = extra && !deployed ? join(ROOT, 'web/en', file.slice(4)) : join(BASE, 'js/en', rel.slice(3));
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `/* Tệp sinh tự động bởi i18n/build.mjs từ ${file} – đừng sửa trực tiếp. */\n${out}`);
  console.log(file.padEnd(26), 'đã dịch', String(done).padStart(4), ' còn tiếng Việt', missing.length);
  if (process.argv.includes('--missing')) missing.forEach(m => console.log('     ·', m.slice(0, 110)));
}
mkdirSync(join(BASE, 'js/en'), { recursive: true });
copyFileSync(join(HERE, 'dom.js'), join(BASE, 'js/en/dom.js'));
process.exit(bad ? 1 : 0);
