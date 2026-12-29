"""Dựng kho mã để nối Netlify: public/ (website) + hàm máy chủ + cấu hình."""
import json, os, re, shutil, zipfile
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = f'{SRC}/dist'
REPO, ZIP = f'{BASE}/repo-ai', f'{BASE}/mathverse-7-ai.zip'

# web-site là gói tĩnh đã dựng bởi build-web.py và icons.js (biểu tượng, mô tả, manifest)
shutil.rmtree(REPO, ignore_errors=True)
shutil.copytree(f'{BASE}/web-site', f'{REPO}/public', ignore=shutil.ignore_patterns('web'))
for name in ['web-ai.js', 'nhat-ki.html', 'quyen-rieng-tu.html']:
    shutil.copyfile(f'{SRC}/web/{name}', f'{REPO}/public/{"js/" if name.endswith(".js") else ""}{name}')
shutil.copyfile(f'{SRC}/web/en/web-ai.js', f'{REPO}/public/js/en/web-ai.js')
# bảng dịch và trình dựng, để lần sau sửa nội dung còn dựng lại được bản tiếng Anh
shutil.copytree(f'{SRC}/i18n', f'{REPO}/i18n', ignore=shutil.ignore_patterns('node_modules', 'package-lock.json'))
for name in ['netlify.toml', 'package.json', 'HUONG-DAN.md', 'netlify/functions/ai.mjs']:
    os.makedirs(os.path.dirname(f'{REPO}/{name}'), exist_ok=True)
    shutil.copyfile(f'{SRC}/web/{name}', f'{REPO}/{name}')

index = f'{REPO}/public/index.html'
html = open(index, encoding='utf-8').read()
assert html.count("'ai', 'auth', ") == 1
html = html.replace("'ai', 'auth', ", "'ai', 'web-ai', 'auth', ")
open(index, 'w', encoding='utf-8').write(html)

# phần nhập mã lớp
with open(f'{REPO}/public/css/home.css', 'a', encoding='utf-8') as f:
    f.write('\n#ai-code{width:min(380px,92vw);padding:20px;border:0;border-radius:18px;background:var(--bg);color:var(--ink)}#ai-code::backdrop{background:#0a102999}\n'
            '#ai-code input{width:100%;min-height:44px;padding:6px 12px;border:1.5px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink)}\n'
            '.ai-note{margin:0 0 10px;padding:8px 12px;border-radius:12px;background:var(--fill)}#ai-report{margin-top:8px;font-size:13px;min-height:36px}\n')

files = [os.path.relpath(os.path.join(b, f), REPO) for b, _, fs in os.walk(REPO) for f in fs]
if os.path.exists(ZIP):
    os.remove(ZIP)
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in sorted(files):
        z.write(f'{REPO}/{f}', f)
print('kho:', len(files), 'tệp |', ZIP, os.path.getsize(ZIP), 'byte')
