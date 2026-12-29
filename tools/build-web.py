"""Dựng gói website: index.html nằm ngay gốc, có biểu tượng, mô tả, tệp khai báo cài lên điện thoại."""
import json, os, re, shutil, subprocess, zipfile
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f'{SRC}/dist/web-site'
ZIP = f'{SRC}/dist/mathverse-7-web.zip'
NAME = 'MATHVERSE 7'
DESC = 'MATHVERSE 7 – Nền tảng mô phỏng 3D Toán 7: 37 bài học Toán 7, mỗi bài một mô phỏng, bài tập có lời giải, trò chơi, STEM và đề kiểm tra.'

subprocess.run(['node', f'{SRC}/i18n/build.mjs'], check=True, stdout=subprocess.DEVNULL)  # bản tiếng Anh luôn khớp mã mới nhất
shutil.rmtree(OUT, ignore_errors=True)
shutil.copytree(SRC, OUT, ignore=shutil.ignore_patterns('README.md', 'web', 'i18n', 'tools', 'dist', 'LICENSE', '.git*', 'node_modules', '__pycache__'))

# biểu tượng: lấy đúng logo trên thanh đầu trang
html = open(f'{OUT}/index.html', encoding='utf-8').read()
logo = re.search(r'<a class="brand" href="#home">(<svg.*?</svg>)', html, re.S).group(1)
logo = logo.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1).replace(' aria-hidden="true"', '')
open(f'{OUT}/favicon.svg', 'w', encoding='utf-8').write(logo)

html, n = re.subn(r'<meta name="claude:search"[^>]*>\n', '', html)
assert n == 1
head = f'''<meta name="description" content="{DESC}">
<meta name="theme-color" content="#155dfc">
<meta property="og:type" content="website">
<meta property="og:title" content="{NAME} – Nền tảng mô phỏng 3D Toán 7">
<meta property="og:description" content="{DESC}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="manifest" href="manifest.webmanifest">
'''
assert html.count('<meta name="viewport"') == 1
html = html.replace('<meta name="viewport"', head + '<meta name="viewport"', 1)
# khoá bản web: chặn bản sao ở địa chỉ khác và hạn chế chép; chạy trước mọi mã khác
shutil.copyfile(f'{SRC}/web/khoa.js', f'{OUT}/js/khoa.js')
assert html.count('<meta charset="utf-8">') == 1
html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<script src="js/khoa.js"></script>', 1)
open(f'{OUT}/LICENSE', 'w', encoding='utf-8').write(
    'MATHVERSE 7\n© thầy Nguyễn Văn Tiền. Giữ mọi quyền.\n\n'
    'Không được sao chép, sửa đổi, đăng lại hay phát hành giao diện, mô phỏng và mã nguồn của trang này khi chưa được phép bằng văn bản.\n'
    'Đề bài được tóm tắt theo sách giáo khoa Toán 7 (Kết nối tri thức với cuộc sống); quyền đối với sách thuộc về tác giả và nhà xuất bản.\n\n'
    'All rights reserved. No copying, modification or republication of this site without written permission.\n'
    'Third-party libraries in vendor/ keep their own licences.\n')
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(html)

manifest = {'name': 'MATHVERSE 7 – Hình học 3D', 'short_name': NAME, 'description': DESC, 'lang': 'vi', 'start_url': './', 'display': 'standalone',
            'background_color': '#f4f9ff', 'theme_color': '#155dfc', 'icons': [{'src': f'icon-{s}.png', 'sizes': f'{s}x{s}', 'type': 'image/png'} for s in (192, 512)]}
json.dump(manifest, open(f'{OUT}/manifest.webmanifest', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

def pack():
    if os.path.exists(ZIP):
        os.remove(ZIP)
    with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
        for base, _, files in os.walk(OUT):
            for f in sorted(files):
                p = os.path.join(base, f)
                z.write(p, os.path.relpath(p, OUT))
    print('gói', ZIP, os.path.getsize(ZIP), 'byte,', len(zipfile.ZipFile(ZIP).namelist()), 'tệp')

import sys
if 'pack' in sys.argv:
    pack()
else:
    print('đã dựng', OUT)
