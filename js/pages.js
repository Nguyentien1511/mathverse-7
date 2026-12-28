/* Bốn trang: Thư viện bài học, Dự án STEM, Kho học liệu song ngữ, Luyện tập – Đánh giá. */
const Pages = (() => {
  const $ = id => document.getElementById(id);
  const esc = Auth.esc, rich = s => M.html(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem('hh7.' + Auth.key(k))) || d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem('hh7.' + Auth.key(k), JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };
  const root = () => $('extra');
  const chapterOf = c => BOOK.find(x => x.name.startsWith(`Chương ${c.roman}.`));
  const lessons = () => NOIDUNG.chapters.flatMap(c => chapterOf(c).sections.filter(s => s.goals).map(s => ({ ...s, c, no: Art.lessonNo(s.id) })));
  /* Câu tiếng Anh: chỉ dựng phần giữa hai dấu $, để chữ "a" không bị hiểu là biến số. */
  const english = s => s.split(/(\$[^$]+\$)/).map((part, i) => i % 2 ? rich(part) : esc(part)).join('');
  const speak = (text, lang) => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(text), { lang, rate: 0.9 })); };
  const sayButton = (text, lang, label, cls = '') => window.speechSynthesis ? `<button type="button" class="say ${cls}" data-say="${esc(text)}" data-lang="${lang}" aria-label="Nghe phát âm: ${esc(text)}">${Art.icon('sound')}${label}</button>` : '';
  const page = (html) => { const el = root(); el.innerHTML = `<div class="p-wrap">${html}</div>${Home.footer()}`; el.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, b.dataset.lang)); return el; };

  /* ================= Thư viện bài học ================= */
  const filter = { hk: 0, ch: 0, q: '' };
  function library() {
    const all = lessons(), done = load('done', {});
    const hk = [1, 2].map(k => all.filter(l => l.c.hk === k).length);
    const el = page(`<header class="p-head"><div><h1>${Art.icon('book')}Thư viện Tri thức – ${all.length} Bài học Toán 7</h1><p>Bám sát SGK Toán 7 (Kết nối tri thức): chương I đến V ở học kì I, chương VI đến X ở học kì II.</p></div>
        <div class="p-filter"><div role="group" aria-label="Học kì">${[[0, `Tất cả (${all.length})`], [1, `Học kì I (${hk[0]})`], [2, `Học kì II (${hk[1]})`]].map(([v, n]) => `<button type="button" data-hk="${v}" aria-pressed="${filter.hk === v}">${n}</button>`).join('')}</div>
        <input type="search" id="lib-q" aria-label="Tìm bài học" placeholder="Tìm bài học…" value="${esc(filter.q)}"></div></header>
      <div class="p-chips" role="group" aria-label="Chương">${[[0, '10 chương'], ...NOIDUNG.chapters.map(c => [c.n, `Ch.${c.roman}: ${c.short}`])].map(([v, n]) => `<button type="button" data-ch="${v}" aria-pressed="${filter.ch === v}">${n}</button>`).join('')}</div>
      <div class="p-guide"><img src="img/robot.jpg" alt=""><p><b>Trợ lí học tập MATHVERSE 7</b><span>Mỗi bài đều có ảnh bìa, mục tiêu, kiến thức cần nhớ, mô phỏng riêng, bài tập có lời giải và Trợ lí AI gợi mở.</span></p>${sayButton('Mỗi bài đều có mục tiêu, kiến thức cần nhớ, mô phỏng riêng, bài tập có lời giải và trợ lí trí tuệ nhân tạo gợi mở.', 'vi-VN', 'Nghe')}</div>
      <ul class="p-cards"></ul><p class="p-none" hidden>Không có bài nào khớp. Em thử từ khác nhé.</p>`);
    const draw = () => {
      const q = filter.q.trim().toLowerCase();
      const list = all.filter(l => (!filter.hk || l.c.hk === filter.hk) && (!filter.ch || l.c.n === filter.ch) && (!q || (l.title + ' ' + l.goals.join(' ')).toLowerCase().includes(q)));
      el.querySelector('.p-none').hidden = !!list.length;
      el.querySelector('.p-cards').innerHTML = list.map(l => {
        const k = l.ex.filter(e => done[e.n]).length;
        return `<li><a class="p-pic" href="#hoc-${l.id}" tabindex="-1" aria-hidden="true"><img src="${Art.cover(l.no)}" alt="" loading="lazy"><i class="h-tag">Bài ${l.no} • HK ${l.c.hk}</i></a><div class="p-body"><small>Chương ${l.c.roman} • ${l.c.short}</small><h2><a href="#hoc-${l.id}">${esc(l.title.replace(/^Bài \d+\. /, ''))}</a></h2><p>${rich(l.goals[0])}</p>
          <div class="p-links"><a href="#hoc-${l.id}">Vào học ngay ${Art.icon('arrow')}</a>${l.sims?.length ? `<a class="chip" href="#${l.sims[0][0]}">Mô phỏng</a>` : ''}</div><a class="p-ex" href="#bt-${l.id}">${Art.icon('pen')}Bài tập: đã làm ${k}/${l.ex.length}</a></div></li>`;
      }).join('');
    };
    el.querySelectorAll('[data-hk], [data-ch]').forEach(b => b.onclick = () => {
      const key = b.dataset.hk !== undefined ? 'hk' : 'ch';
      filter[key] = +b.dataset[key];
      el.querySelectorAll(`[data-${key}]`).forEach(x => x.setAttribute('aria-pressed', +x.dataset[key] === filter[key]));
      draw();
    });
    el.querySelector('#lib-q').oninput = e => { filter.q = e.target.value; draw(); };
    draw();
  }

  /* ================= Dự án STEM ================= */
  /* Video và ảnh của lớp dùng chung tệp đang đăng trên trang kho học liệu của thầy, không chép sang trang này:
     gỡ một tệp ở đó thì cả hai trang cùng gỡ. Muốn đặt tệp ở nơi khác chỉ cần đổi MEDIA. */
  const MEDIA = 'https://khohoclieusotoan7.netlify.app/stem-trien-lam/', PHOTO = 'VIDEO_VA_ANH_CHU_THICH/ANH_CHU_THICH_THEO_NHOM/', COVER = 'ANH_BIA_4_NHOM/';
  const VIDEOS = [
    ['Tổng hợp dự án 4 nhóm – STEM Bridge Builder', 'Hành trình 4 nhóm: Kỹ sư Cầu Vàng, Nhà Sáng tạo Cầu với 12 bước chế tạo, web 3D thử tải, web Toán 7.', 'VIDEO_TONG_HOP_4_NHOM_STEM_BRIDGE_BUILDER.mp4', COVER + 'TONG_HOP_BIA_4_NHOM.png', '3:37'],
    ['Thuyết trình và hoạt động nhóm tại lớp', 'Học sinh lớp 7A1 thuyết trình, kèm chú thích và cận cảnh lắp ghép cầu treo.', 'VIDEO_EDIT_THUYET_TRINH_VA_HOAT_DONG_NHOM.mp4', PHOTO + 'TONG_HOP_ANH_HOAT_DONG_4_NHOM.jpg', '5:39']];
  /* Trang trên claude.ai mang kèm hai video (thư mục video/); trang trên mạng không có thư mục này. */
  const KEPT = ['video/tong-hop', 'video/thuyet-trinh'];
  const GROUPS = [
    ['Nhóm 1 – Kỹ sư Cầu Vàng', 'Kiến thức Toán, Khoa học tự nhiên và mô hình cầu số 1.', 'BIA_NHOM_1_KHOA_HOC_CAU_VANG_16_9.png', [['Bảng kiến thức', 'N1_KHOA_HOC/N1_BANG_KIEN_THUC_16_9.png']]],
    ['Nhóm 2 – Nhà Sáng tạo Cầu', 'Bản vẽ kĩ thuật, infographic và 12 bước chế tạo.', 'BIA_NHOM_2_THIET_KE_INFOGRAPHIC_16_9.png', [['Infographic', 'N2_INFOGRAPHIC/N2_INFOGRAPHIC_16_9.png'], ['Bản vẽ 2D', 'assets/ban_ve_ky_thuat_2d.jpg'], ['Bản vẽ 3D', 'assets/ban_ve_ky_thuat_3d.jpg']]],
    ['Nhóm 3 – Web 3D cầu treo', 'Mô phỏng cầu treo 3D và thử tải.', 'BIA_NHOM_3_WEB_3D_CAU_TREO_16_9.png', [], ['Mở web của Nhóm 3', 'N3_WEB_3D/N3_WEB_STEM_BRIDGE_3D.html']],
    ['Nhóm 4 – Web Toán 7', 'Tổng ba góc, tam giác bằng nhau, thử tải và câu hỏi.', 'BIA_NHOM_4_WEB_TOAN_7_THU_TAI_16_9.png', [], ['Mở web của Nhóm 4', 'N4_WEB_TUONG_TAC/N4_WEB_TAM_GIAC_BAI_TAP.html']]];
  /* [bộ ảnh, chú thích, tên tệp] */
  const ALBUM = [
    [1, 'Ảnh hoạt động thực tế của 4 nhóm', 'TONG_HOP_ANH_HOAT_DONG_4_NHOM'],
    [1, 'Poster và phân công nhiệm vụ Kỹ sư Cầu Vàng', 'ANH_01_NHOM1_POSTER_PHAN_CONG'],
    [1, 'Chuẩn bị que kem, dây dù, keo nến, thước đo', 'ANH_02_NHOM1_CHUAN_BI_VAT_LIEU'],
    [1, 'Đo, cắt khung tam giác đều có các cạnh bằng nhau', 'ANH_03_NHOM1_DO_CAT_KHUNG_TAM_GIAC'],
    [1, 'Gia cố keo nến trục cầu và các mắt ghép tam giác', 'ANH_04_NHOM1_GIA_CO_KEO_NEN_TRUC_CAU'],
    [1, 'Thảo luận nhóm và lắp ghép khung giàn chịu lực', 'ANH_05_NHOM1_THAO_LUAN_LAP_GHEP_NHOM'],
    [1, 'Hoàn thiện giàn tam giác hai bên thân cầu', 'ANH_06_NHOM1_HOAN_THIEN_GIAN_TAM_GIAC'],
    [1, 'Lắp mặt cầu và hệ thống dây cáp treo', 'ANH_07_NHOM1_LAP_RAP_MAT_CAU_VA_DAY'],
    [1, 'Kiểm tra tính đối xứng, bằng nhau c.c.c của khung cầu', 'ANH_08_NHOM1_KIEM_TRA_DOI_XUNG_C_C_C'],
    [1, 'Mô hình hoàn chỉnh trước và sau gia cố', 'ANH_09_NHOM1_MO_HINH_HOAN_CHINH_TRUOC_SAU'],
    [1, 'Giới thiệu sản phẩm hoàn chỉnh', 'ANH_10_NHOM1_HOC_SINH_GIOI_THIEU_SAN_PHAM'],
    [2, 'Poster thiết kế Nhà Sáng tạo Cầu', 'ANH_11_NHOM2_POSTER_NHA_SANG_TAO_CAU'],
    [2, 'Bản vẽ kĩ thuật cầu treo tỉ lệ 1:10', 'ANH_12_NHOM2_BAN_VE_KY_THUAT_1_10'],
    [2, 'Lắp dây treo dọc và căn chỉnh đối xứng', 'ANH_13_NHOM2_THUC_HANH_LAP_DAY_TREO'],
    [2, 'Mô hình cầu treo của Nhóm 2 với 9 tam giác liên tiếp', 'ANH_14_NHOM2_HOAN_THIEN_MO_HINH_CAU_2'],
    [3, 'Quy trình 12 bước, phần 1: mặt cầu và giàn tam giác', 'ANH_15_QUY_TRINH_12_BUOC_PHAN_1_MAT_CAU_GIAN_TAM_GIAC'],
    [3, 'Quy trình 12 bước, phần 2: trụ tháp và dây cáp', 'ANH_16_QUY_TRINH_12_BUOC_PHAN_2_TRU_THAP_DAY_CAP'],
    [3, 'Web mô phỏng 3D cầu treo và thử tải', 'ANH_17_NHOM3_MO_PHONG_3D_CAU_TREO_THU_TAI'],
    [3, 'Web tương tác Toán 7 với 8 câu hỏi tự chấm', 'ANH_18_NHOM4_WEB_TUONG_TAC_TOAN_7_180_DO']];
  const STEPS = ['Đo và đánh dấu mặt cầu que kem (24 × 18 cm)', 'Dán 3 thanh ngang cố định mặt cầu', 'Làm thanh dọc cho hai dầm cầu (dài 24 cm)', 'Ghép 4 tam giác đều chịu lực (cạnh 6 cm)', 'Hoàn thiện 2 dầm bên bằng nhau theo c.c.c', 'Làm 4 trụ tháp đối xứng (cao 11 cm)',
    'Ghép từng cổng tháp treo cáp', 'Lắp chân đế cho 2 cổng tháp', 'Gắn cổng tháp vuông góc vào hai dầm cầu', 'Gắn mặt cầu vào hệ dầm tam giác', 'Căng dây cáp chính thành đường cong', 'Cố định nút dây và hoàn thiện dây treo dọc'];

  let openProject = null;
  function stem() {
    const data = load('stem', {});
    const of = p => data[p.id] || (data[p.id] = { done: {}, note: '', load: {} });
    const pct = p => Math.round(Object.keys(of(p).done).length / p.steps.length * 100);
    const PHOTOS = [['cau-1.jpg', 'Nhóm 1: cầu treo giàn tam giác'], ['cau-2.jpg', 'Nhóm 2: sản phẩm hoàn chỉnh'], ['quy-trinh-1.jpg', 'Quy trình chế tạo, phần 1'], ['quy-trinh-2.jpg', 'Quy trình chế tạo, phần 2'], ['nha.jpg', 'Mẫu tham chiếu Eco House 3D']];
    const detail = p => {
      const d = of(p);
      return `<section class="s-detail" aria-label="${esc(p.title)}"><h2>${esc(p.title)}: 7 bước STEM</h2><ol>${p.steps.map((s, i) => `<li><label><input type="checkbox" data-step="${i}" ${d.done[i] ? 'checked' : ''}> <b>Bước ${i + 1}. ${rich(s.t)}</b></label><p>${rich(s.d)}</p></li>`).join('')}</ol>
        ${p.load ? `<h3>Bảng thử tải (nhóm tự đo và ghi)</h3><div class="s-scroll"><table><thead><tr><th scope="col">Tải trọng</th><th scope="col">Độ võng giàn tam giác (mm)</th><th scope="col">Độ võng khung chữ nhật (mm)</th></tr></thead><tbody>${[500, 1000, 1500, 2000].map(g => `<tr><th scope="row">${g} g</th>${['tg', 'cn'].map(k => `<td><input inputmode="decimal" data-load="${g}-${k}" value="${esc(d.load[`${g}-${k}`] || '')}" aria-label="Độ võng ${k === 'tg' ? 'giàn tam giác' : 'khung chữ nhật'} khi tải ${g} g"></td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
        <label class="s-note">Ghi chú STEM của nhóm<textarea rows="4" data-note placeholder="Vật liệu, kích thước, khó khăn, cách khắc phục…">${esc(d.note)}</textarea></label>
        <div class="p-links"><a class="h-btn solid" href="#${p.sim}">${Art.icon('cube')}Mở mô hình 3D</a></div></section>`;
    };
    /* Ảnh bấm vào để phóng to. caption: có ghi chú thích dưới ảnh hay không. */
    const shot = (src, title, caption = true) => `<button type="button" data-photo="${src}" data-title="${esc(title)}"><img src="${src}" alt="${esc(title)}" loading="lazy">${caption ? `<span>${esc(title)}</span>` : ''}</button>`;
    const videos = `<div class="s-films"><h2 class="s-title">Video dự án</h2><ul class="s-videos">${VIDEOS.map(([title, text, file, poster, time]) => `<li><video controls playsinline preload="none" poster="${MEDIA + poster}" aria-label="${esc(title)}"><source src="${MEDIA}VIDEO_VA_ANH_CHU_THICH/${file}" type="video/mp4"></video><h3>${esc(title)}</h3><p>${esc(text)} (${time})</p></li>`).join('')}</ul></div>`;
    const gallery = `<div class="s-media"><h2 class="s-title">Sản phẩm của 4 nhóm</h2><ul class="s-groups">${GROUPS.map(([name, text, cover, files, web]) => `<li>${shot(MEDIA + COVER + cover, name, false)}<div><h3>${esc(name)}</h3><p>${esc(text)}</p><div class="p-links">${files.map(([t, f]) => `<button type="button" data-photo="${MEDIA + f}" data-title="${esc(`${name}: ${t}`)}">${esc(t)}</button>`).join('')}${web ? `<a class="h-btn solid" href="${MEDIA + web[1]}" target="_blank" rel="noopener">${esc(web[0])} ↗</a>` : ''}</div></div></li>`).join('')}</ul>
      <h2 class="s-title">Ảnh hoạt động (bấm để phóng to)</h2><div class="p-chips" role="group" aria-label="Bộ ảnh">${[[0, 'Tất cả'], [1, 'Nhóm 1'], [2, 'Nhóm 2'], [3, 'Quy trình và sản phẩm số']].map(([g, t]) => `<button type="button" data-set="${g}" aria-pressed="${g === 0}">${t}</button>`).join('')}</div>
      <ul class="s-gallery">${ALBUM.map(([g, title, file]) => `<li data-g="${g}">${shot(`${MEDIA + PHOTO + file}.jpg`, title)}</li>`).join('')}</ul>
      <details class="s-steps"><summary>12 bước chế tạo cầu treo que kem</summary><ol class="s-gallery">${STEPS.map((title, i) => `<li>${shot(`${MEDIA}assets/canh_${String(i + 2).padStart(2, '0')}.png`, `Bước ${i + 1}. ${title}`)}</li>`).join('')}</ol></details></div>`;
    /* Nơi không tải được tệp từ ngoài (không có mạng, hoặc trang trên claude.ai) thì hiện ảnh kèm sẵn. */
    const spare = `<div class="s-spare" hidden><h2 class="s-title">Ảnh sản phẩm và quy trình (bấm để phóng to)</h2><p>Chỗ này chưa tải được đủ ảnh và video của lớp. <a href="https://khohoclieusotoan7.netlify.app/stem" target="_blank" rel="noopener">Xem trên trang học liệu của thầy ↗</a></p><ul class="s-gallery">${PHOTOS.map(([f, t]) => `<li>${shot('img/' + f, t)}</li>`).join('')}</ul></div>`;
    const el = page(`<section class="p-card"><header class="s-top"><div><h1>${Art.icon('chip')}Dự án STEM Thành phố thông minh – Smart City</h1><p>Gắn với ảnh sản phẩm của học sinh lớp 7A1 • 7 bước STEM và bảng thử tải • GVHD: Nguyễn Văn Tiền</p></div><span class="h-pill soft">7 bước STEM</span></header>
      ${videos}
      <h2 class="s-title">Hai dự án của lớp</h2>
      <ul class="s-projects">${NOIDUNG.stem.map(p => `<li><span class="p-pic"><img src="img/${p.img}" alt="" loading="lazy"><i class="h-tag">${p.badge}</i></span><div class="p-body"><h2>${esc(p.title)}</h2><p>${rich(p.sub)}</p>
        <p class="s-step"><span>Đã xong <b data-count="${p.id}">${Object.keys(of(p).done).length}</b>/${p.steps.length} bước</span><b data-pct="${p.id}">${pct(p)}%</b></p><i class="h-bar"><em data-bar="${p.id}" style="width:${pct(p)}%"></em></i>
        <button type="button" data-open="${p.id}" aria-expanded="${openProject === p.id}">Mở 7 bước${p.load ? ' và bảng thử tải' : ''} ›</button></div></li>`).join('')}</ul>
      <div id="s-open"></div>
      ${gallery}${spare}</section>
      <dialog id="s-zoom"><button type="button" class="x" aria-label="Đóng">×</button><img alt=""><p></p><div class="s-nav"><button type="button" data-turn="-1" aria-label="Ảnh trước">‹</button><button type="button" data-turn="1" aria-label="Ảnh sau">›</button></div></dialog>`);
    const show = () => {
      const p = NOIDUNG.stem.find(x => x.id === openProject), box = el.querySelector('#s-open');
      box.innerHTML = p ? detail(p) : '';
      el.querySelectorAll('[data-open]').forEach(b => b.setAttribute('aria-expanded', b.dataset.open === openProject));
      if (!p) return;
      const d = of(p);
      box.querySelectorAll('[data-step]').forEach(c => c.onchange = () => {
        if (c.checked) d.done[c.dataset.step] = 1; else delete d.done[c.dataset.step];
        save('stem', data);
        el.querySelector(`[data-count="${p.id}"]`).textContent = Object.keys(d.done).length;
        el.querySelector(`[data-pct="${p.id}"]`).textContent = pct(p) + '%';
        el.querySelector(`[data-bar="${p.id}"]`).style.width = pct(p) + '%';
      });
      box.querySelectorAll('[data-load]').forEach(i => i.oninput = () => { d.load[i.dataset.load] = i.value.slice(0, 12); save('stem', data); });
      box.querySelector('[data-note]').oninput = e => { d.note = e.target.value.slice(0, 2000); save('stem', data); };
    };
    el.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { openProject = openProject === b.dataset.open ? null : b.dataset.open; show(); if (openProject) el.querySelector('#s-open').scrollIntoView({ block: 'start' }); });
    const zoom = el.querySelector('#s-zoom');
    let row = [], at = 0;
    const view = i => { at = (i + row.length) % row.length; const b = row[at], img = zoom.querySelector('img'); img.src = b.dataset.photo; img.alt = zoom.querySelector('p').textContent = b.dataset.title; };
    el.querySelectorAll('[data-photo]').forEach(b => b.onclick = () => {
      /* Nút ‹ › lật qua các ảnh cùng một dãy đang hiện. */
      row = [...b.closest('ul, ol, .p-links').querySelectorAll('[data-photo]')].filter(x => !x.closest('[hidden]'));
      zoom.querySelector('.s-nav').hidden = row.length < 2; view(row.indexOf(b)); zoom.showModal();
    });
    zoom.onclick = e => { const turn = e.target.dataset.turn; if (turn) view(at + +turn); else if (e.target === zoom || e.target.classList.contains('x')) zoom.close(); };
    zoom.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && row.length > 1) view(at + d); };
    el.querySelectorAll('[data-set]').forEach(b => b.onclick = () => {
      el.querySelectorAll('[data-set]').forEach(x => x.setAttribute('aria-pressed', x === b));
      el.querySelectorAll('[data-g]').forEach(li => li.hidden = b.dataset.set !== '0' && li.dataset.g !== b.dataset.set);
    });
    el.querySelectorAll('video').forEach(v => v.onplay = () => el.querySelectorAll('video').forEach(o => o !== v && o.pause()));
    const probe = new Image();
    probe.onerror = () => {
      /* Trang trên claude.ai không tải được tệp từ ngoài: dùng bản ảnh đi kèm (thư mục anh/) và video đi kèm (video/). */
      const here = url => `anh/${url.split('/').pop().replace(/\.png$/, '.jpg')}`, far = url => url?.startsWith(MEDIA);
      const photos = new Image();
      photos.onerror = () => { el.querySelectorAll('.s-media').forEach(x => x.hidden = true); el.querySelector('.s-spare').hidden = false; };
      photos.onload = () => {
        el.querySelectorAll('.s-media img').forEach(i => { if (far(i.getAttribute('src'))) i.src = here(i.getAttribute('src')); });
        el.querySelectorAll('.s-media [data-photo]').forEach(b => { if (far(b.dataset.photo)) b.dataset.photo = here(b.dataset.photo); });
      };
      photos.src = here(probe.src);
      const films = new Image();
      films.onerror = () => { el.querySelector('.s-films').hidden = true; };
      films.onload = () => el.querySelectorAll('video').forEach((v, i) => { v.poster = KEPT[i] + '.jpg'; v.innerHTML = `<source src="${KEPT[i]}.mp4" type="video/mp4">`; v.load(); });
      films.src = KEPT[0] + '.jpg';
    };
    probe.src = MEDIA + 'ANH_BIA_4_NHOM/BIA_NHOM_4_WEB_TOAN_7_THU_TAI_16_9.png';
    show();
  }

  /* ================= Kho học liệu Việt – Anh ================= */
  let chapter = 3, card = 0, quizCard = false;
  function docs() {
    const c = NOIDUNG.chapters.find(x => x.n === chapter), list = lessons().filter(l => l.c.n === chapter), known = load('learned', {});
    card = (card + c.terms.length) % c.terms.length;
    const t = c.terms[card];
    const el = page(`<div class="p-chips" role="group" aria-label="Chương">${NOIDUNG.chapters.map(x => `<button type="button" data-c="${x.n}" aria-pressed="${x.n === chapter}">Ch.${x.roman}: ${x.short}</button>`).join('')}</div>
      <header class="p-card d-top"><div><p class="h-pill soft">Học kì ${c.hk} • SGK Toán 7</p><h1>${c.title}</h1><p>${rich(c.summary)}</p></div>${c.lab ? `<a class="h-btn solid" href="#${c.lab}">${Art.icon('spark')}Thực hành trên Lab 3D</a>` : ''}</header>
      <div class="d-cols"><section class="p-card"><h2>${Art.icon('book')}Hệ thống bài học và công thức trọng tâm</h2>${list.map(l => `<article class="d-lesson"><div><small>Bài ${l.no}</small><h3><a href="#hoc-${l.id}">${esc(l.title.replace(/^Bài \d+\. /, ''))}</a></h3><p>${rich(l.know[0])}</p></div><label><input type="checkbox" data-learned="${l.id}" ${known[l.id] ? 'checked' : ''}> Đã học</label></article>`).join('')}</section>
        <section class="p-card d-flash" aria-label="Từ điển song ngữ"><div class="d-flash-top"><span class="h-pill soft">Từ điển song ngữ Vi – En</span><button type="button" class="quick" aria-pressed="${quizCard}">Đố nhanh</button></div><h2>Thuật ngữ Chương ${c.roman}</h2>
          <div class="d-card"><i>${card + 1}/${c.terms.length}</i><b>${esc(t.vi)}</b>${quizCard ? '<button type="button" class="reveal">Xem tiếng Anh</button>' : ''}<div class="d-en" ${quizCard ? 'hidden' : ''}><strong lang="en">${esc(t.en)}</strong><small lang="en">${esc(t.ipa)}</small></div><p>${rich(t.defVi)}</p>${t.defEn ? `<p lang="en" class="d-def" ${quizCard ? 'hidden' : ''}>${english(t.defEn)}</p>` : ''}</div>
          <div class="d-nav"><button type="button" data-go="-1" aria-label="Thuật ngữ trước">‹</button>${sayButton(t.en, 'en-US', 'Nghe phát âm (EN-US)', 'main')}<button type="button" data-go="1" aria-label="Thuật ngữ sau">›</button></div></section></div>
      <section class="p-card"><h2>Bảng thuật ngữ Toán học song ngữ – Chương ${c.roman}</h2><ul class="d-terms">${c.terms.map(x => `<li><div><b>${esc(x.vi)}</b><strong lang="en">${esc(x.en)}</strong><p>${rich(x.defVi)}</p></div>${sayButton(x.en, 'en-US', '')}</li>`).join('')}</ul></section>`);
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { chapter = +b.dataset.c; card = 0; docs(); });
    el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { card += +b.dataset.go; docs(); el.querySelector(`[data-go="${b.dataset.go}"]`).focus({ preventScroll: true }); });
    el.querySelector('.quick').onclick = () => { quizCard = !quizCard; docs(); };
    el.querySelector('.reveal')?.addEventListener('click', e => { e.target.hidden = true; el.querySelectorAll('.d-en, .d-def').forEach(x => x.hidden = false); });
    el.querySelectorAll('[data-learned]').forEach(x => x.onchange = () => { if (x.checked) known[x.dataset.learned] = 1; else delete known[x.dataset.learned]; save('learned', known); });
  }

  /* ================= Luyện tập – Đánh giá ================= */
  const EXAMS = [['ch3', 'Chương III', [3]], ['ch4', 'Chương IV', [4]], ['ch9', 'Chương IX', [9]], ['ch10', 'Chương X', [10]], ['gk1', 'Giữa học kì I', [3, 4]], ['cn', 'Cuối năm', [3, 4, 9, 10]]];
  const COUNT = 10, MINUTES = 15;
  /* Xếp câu hỏi trong ngân hàng vào chương theo từ khoá. */
  const chapterOfQuestion = q => /hình hộp|lập phương|lăng trụ|Bể /i.test(q) ? 10
    : /đối diện|đường xiên|ngắn nhất|trung tuyến|trọng tâm|trực tâm|đường cao|cách đều ba|ba đường|cạnh lớn nhất|góc lớn nhất|cạnh thứ ba|ba cạnh của một tam giác|Bộ ba|trung trực nằm|AB < AD|đứng tại B|vuông tại B/i.test(q) ? 9
    : /đối đỉnh|kề bù|phân giác|so le|trong cùng phía|a \/\/ b|song song|Euclid|Định lí|giả thiết|cùng vuông góc/i.test(q) ? 3 : 4;
  function compose(chs) {
    const pool = [[], [], [], []], seen = new Set();
    const add = item => { if (seen.has(item[1]) || !chs.includes(chapterOfQuestion(item[1]))) return; seen.add(item[1]); pool[item[0]].push(item); };
    Quiz.BANK.forEach(add);
    for (const level of [2, 3]) for (const gen of Quiz.GEN[level]) add(gen());
    pool.forEach((list, i) => { pool[i] = Games.u.shuffle(list); });
    const out = [...pool[1].splice(0, 4), ...pool[2].splice(0, 4), ...pool[3].splice(0, 2)];
    for (const level of [2, 1, 3]) while (out.length < COUNT && pool[level].length) out.push(pool[level].pop());
    return out.sort((a, b) => a[0] - b[0]).map(Quiz.make);
  }
  /* Trắc nghiệm theo bài: đủ 20 câu của bài, xáo thứ tự câu và thứ tự bốn đáp án. */
  const LESSON_MINUTES = 30;
  const lessonOf = id => +(/^bai(\d+)$/.exec(id)?.[1] || 0);
  const fromBank = n => Games.u.shuffle([...TN[n]]).map(([q, right, a, b, c, why]) => { const opts = Games.u.shuffle([right, a, b, c]); return { q, opts, ans: opts.indexOf(right), why }; });
  const lessonTitle = n => lessons().find(l => l.no === n)?.title || `Bài ${n}`;
  const examName = id => lessonOf(id) ? `Trắc nghiệm Bài ${lessonOf(id)}` : EXAMS.find(e => e[0] === id)?.[1] || id;
  let exam = null, ticking = 0;
  const left = () => Math.max(0, Math.round((exam.end - Date.now()) / 1000));
  const clockText = () => `${Math.floor(left() / 60)}:${String(left() % 60).padStart(2, '0')}`;
  function grade() {
    clearInterval(ticking);
    exam.result = exam.items.filter((x, i) => exam.picked[i] === x.ans).length;
    const score = Math.round(exam.result / exam.items.length * 100);
    const history = load('tests', []);
    history.push({ id: exam.id, score, at: Date.now() });
    save('tests', history.slice(-400));
    Auth.log('t', exam.id, score);
    if (!root().hidden && root().querySelector('.e-test')) { exams(); root().scrollTop = 0; scrollTo(0, 0); }
  }
  function start(id) {
    const n = lessonOf(id), minutes = n ? LESSON_MINUTES : MINUTES;
    const items = n ? fromBank(n) : compose(EXAMS.find(e => e[0] === id)[2]);
    exam = { id, title: n ? `Trắc nghiệm ${lessonTitle(n)}` : `Đề kiểm tra ${examName(id)} – Toán 7`, items, minutes, picked: [], end: Date.now() + minutes * 60000, result: null, ask: false };
    clearInterval(ticking);
    ticking = setInterval(() => { const c = root().querySelector('.e-clock b'); if (c) c.textContent = clockText(); if (!left()) grade(); }, 1000);
    exams(); root().scrollTop = 0; scrollTo(0, 0);
  }
  /* Mở đề 20 câu của một bài từ trang bài học; đang làm dở đề khác thì giữ nguyên đề đó. */
  function lesson(n) {
    const busy = exam && exam.result === null && exam.picked.some(x => x !== undefined);
    if (location.hash !== '#de-kt') location.hash = 'de-kt';
    setTimeout(() => { if (busy && exam.id !== `bai${n}`) { exams(); root().querySelector('#e-msg').textContent = 'Em đang làm dở đề này. Nộp bài hoặc huỷ đề rồi mở bài khác.'; } else if (!busy) start(`bai${n}`); else exams(); }, 30);
  }
  function questions() {
    const over = exam.result !== null;
    return exam.items.map((x, i) => `<fieldset class="e-q"><legend><b>Câu ${i + 1}:</b> ${rich(x.q)}</legend><div class="e-opts">${x.opts.map((o, k) => {
      const mark = over ? (k === x.ans ? 'ok' : exam.picked[i] === k ? 'no' : '') : '';
      return `<label class="${mark}"><input type="radio" name="q${i}" value="${k}" data-i="${i}" ${exam.picked[i] === k ? 'checked' : ''} ${over ? 'disabled' : ''}><b>${'ABCD'[k]}.</b> <span>${rich(o)}</span></label>`;
    }).join('')}</div>${over ? `<p class="e-why ${exam.picked[i] === x.ans ? 'good' : 'bad'}">${exam.picked[i] === x.ans ? 'Đúng.' : exam.picked[i] === undefined ? 'Em chưa chọn.' : 'Chưa đúng.'} Đáp án ${'ABCD'[x.ans]}. ${rich(x.why)}</p>` : ''}</fieldset>`).join('');
  }
  function exams() {
    const history = load('tests', []), bestOf = id => Math.max(-1, ...history.filter(h => h.id === id).map(h => h.score));
    const el = page(`<header class="p-card e-head"><p>SGK Toán 7 – Luyện tập và đánh giá</p><h1>${Art.icon('test')}Kiểm tra trắc nghiệm Toán 7</h1><p class="small">Đề tổng hợp phần Hình học (10 câu, 15 phút):</p><div class="p-chips">${EXAMS.map(([id, name]) => `<button type="button" data-exam="${id}" aria-pressed="${exam?.id === id}">${name}${bestOf(id) >= 0 ? ` · ${(bestOf(id) / 10).toLocaleString('vi-VN')}đ` : ''}</button>`).join('')}</div></header>
      ${exam ? `<section class="p-card e-test"><div class="e-top"><div><h2>${esc(exam.title)}</h2><p>${exam.minutes} phút • ${exam.items.length} câu hỏi • mỗi câu 4 đáp án, chỉ 1 đáp án đúng.</p></div>
          ${exam.result === null ? `<p class="e-clock">Còn <b>${clockText()}</b></p>` : `<p class="e-score"><b>${(Math.round(exam.result / exam.items.length * 100) / 10).toLocaleString('vi-VN')}</b>/10 điểm<small>Đúng ${exam.result}/${exam.items.length} câu</small></p>`}</div>
          ${questions()}
          <div class="p-links">${exam.result === null ? '<button type="button" class="h-btn solid" id="e-send">Nộp bài</button><button type="button" id="e-cancel">Huỷ đề này</button>' : `<button type="button" class="h-btn solid" data-exam="${exam.id}">Làm lại đề này</button>`}<p id="e-msg" role="status"></p></div></section>`
        : `<section class="p-card e-intro"><h2>Chọn một bài hoặc một đề để bắt đầu</h2><p>Mỗi bài học có 20 câu trắc nghiệm, 30 phút. Câu hỏi và đáp án được xáo lại mỗi lần làm. Nộp bài là có điểm và đáp án đúng từng câu.</p></section>`}
      <section class="p-card"><h2>${Art.icon('test')}Trắc nghiệm theo bài – mỗi bài 20 câu</h2><div class="e-lessons e-quiz">${NOIDUNG.chapters.map(c => `<div><h3>Chương ${c.roman}. ${c.short}</h3>${chapterOf(c).sections.filter(s => s.goals).map(s => { const id = `bai${Art.lessonNo(s.id)}`, best = bestOf(id); return `<button type="button" data-exam="${id}" aria-pressed="${exam?.id === id}"><span>${esc(s.title)}</span><small>${best >= 0 ? `${(best / 10).toLocaleString('vi-VN')}đ` : '20 câu'}</small></button>`; }).join('')}</div>`).join('')}</div></section>
      <section class="p-card"><h2>${Art.icon('pen')}Luyện tập theo bài – bài tập sách giáo khoa có lời giải</h2><div class="e-lessons">${NOIDUNG.chapters.map(c => `<div><h3>Chương ${c.roman}</h3>${chapterOf(c).sections.map(s => `<a href="#bt-${s.id}">${esc(s.title.replace(/\. .*$/, ''))}<small>${s.ex.length} bài</small></a>`).join('')}</div>`).join('')}</div></section>`);
    el.querySelectorAll('[data-exam]').forEach(b => b.onclick = () => {
      /* Đang làm dở thì phải bấm lần nữa mới bỏ đề. */
      if (exam && exam.result === null && !b.dataset.again) { b.dataset.again = 1; el.querySelector('#e-msg').textContent = 'Bấm lần nữa để bỏ đề đang làm và mở đề khác.'; return; }
      start(b.dataset.exam);
    });
    el.querySelectorAll('.e-q input').forEach(r => r.onchange = () => { exam.picked[+r.dataset.i] = +r.value; exam.ask = false; });
    el.querySelector('#e-send')?.addEventListener('click', () => {
      const blank = exam.items.length - exam.items.filter((x, i) => exam.picked[i] !== undefined).length;
      if (blank && !exam.ask) { exam.ask = true; el.querySelector('#e-msg').textContent = `Còn ${blank} câu chưa chọn. Bấm Nộp bài lần nữa nếu vẫn muốn nộp.`; return; }
      grade();
    });
    el.querySelector('#e-cancel')?.addEventListener('click', e => {
      if (!e.target.dataset.again) { e.target.dataset.again = 1; el.querySelector('#e-msg').textContent = 'Bấm lần nữa để huỷ đề, bài làm sẽ không được tính.'; return; }
      clearInterval(ticking); exam = null; exams();
    });
  }

  const VIEWS = { lib: library, stem, docs, exam: exams };
  // đổi người dùng thì bỏ đề đang làm của người trước
  addEventListener('hh7:user', () => { clearInterval(ticking); exam = null; openProject = null; });
  /* Rời mục STEM thì dừng video, để tiếng không chạy tiếp phía sau. */
  new MutationObserver(() => { if (root().hidden) root().querySelectorAll('video').forEach(v => v.pause()); }).observe(root(), { attributes: true, attributeFilter: ['hidden'] });

  return { open: v => { window.speechSynthesis?.cancel(); VIEWS[v](); root().scrollTop = 0; }, chapterOfQuestion, compose, EXAMS, examName, lesson };
})();
