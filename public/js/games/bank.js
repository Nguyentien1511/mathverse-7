/* Phần dùng chung cho các trò đấu trường: ngân hàng câu hỏi, âm thanh, bốn lựa chọn, chia đội. */
const Quiz = (() => {
  const { rnd, pick, shuffle, rich, num } = Games.u;

  /* [mức, câu hỏi, đáp án đúng, sai 1, sai 2, sai 3, giải thích] — mức 1 nhận biết, 2 thông hiểu, 3 vận dụng. */
  const BANK = [
    [1, 'Hai góc đối đỉnh thì', 'bằng nhau', 'bù nhau', 'phụ nhau', 'kề nhau'],
    [1, 'Hai góc kề bù có tổng số đo bằng', '180°', '90°', '360°', '120°'],
    [1, 'Tia phân giác của một góc chia góc đó thành', 'hai góc bằng nhau', 'hai góc bù nhau', 'hai góc phụ nhau', 'ba góc bằng nhau'],
    [1, 'Nếu a // b thì hai góc so le trong', 'bằng nhau', 'bù nhau', 'phụ nhau', 'kề bù'],
    [1, 'Nếu a // b thì hai góc trong cùng phía', 'bù nhau', 'bằng nhau', 'phụ nhau', 'đối đỉnh'],
    [1, 'Qua một điểm nằm ngoài một đường thẳng, có bao nhiêu đường thẳng song song với đường thẳng đó?', 'Chỉ có một', 'Không có', 'Có đúng hai', 'Có vô số', 'Tiên đề Euclid.'],
    [1, 'Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thì', 'song song với nhau', 'vuông góc với nhau', 'cắt nhau', 'trùng nhau'],
    [1, 'Tổng ba góc của một tam giác bằng', '180°', '90°', '360°', '270°'],
    [1, 'Tam giác có ba cạnh bằng nhau gọi là', 'tam giác đều', 'tam giác vuông', 'tam giác tù', 'tam giác vuông cân'],
    [1, 'Mỗi góc của tam giác đều bằng', '60°', '45°', '90°', '30°'],
    [1, 'Trong tam giác cân, hai góc ở đáy', 'bằng nhau', 'bù nhau', 'phụ nhau', 'đều bằng 90°'],
    [1, 'Đường trung trực của đoạn thẳng AB là đường thẳng', 'vuông góc với AB tại trung điểm của AB', 'đi qua A và vuông góc với AB', 'song song với AB', 'đi qua trung điểm của AB theo hướng bất kì'],
    [1, 'Trong tam giác vuông, cạnh lớn nhất là', 'cạnh huyền', 'cạnh góc vuông ngắn hơn', 'cạnh góc vuông dài hơn', 'cạnh đối diện góc nhọn'],
    [1, 'Đường trung tuyến của tam giác nối một đỉnh với', 'trung điểm cạnh đối diện', 'chân đường cao', 'một đỉnh khác', 'giao điểm ba đường phân giác'],
    [1, 'Giao điểm ba đường trung tuyến của tam giác gọi là', 'trọng tâm', 'trực tâm', 'trung điểm', 'tâm đối xứng'],
    [1, 'Giao điểm ba đường cao của tam giác gọi là', 'trực tâm', 'trọng tâm', 'trung điểm', 'tâm đối xứng'],
    [1, 'Điểm cách đều ba đỉnh của tam giác là giao điểm của ba đường', 'trung trực', 'trung tuyến', 'phân giác', 'cao'],
    [1, 'Điểm nằm trong tam giác và cách đều ba cạnh là giao điểm của ba đường', 'phân giác', 'trung tuyến', 'trung trực', 'cao'],
    [1, 'Hình hộp chữ nhật có bao nhiêu đỉnh?', '8', '6', '12', '4'],
    [1, 'Hình hộp chữ nhật có bao nhiêu cạnh?', '12', '8', '6', '10'],
    [1, 'Các mặt của hình lập phương là', '6 hình vuông bằng nhau', '4 hình vuông và 2 hình chữ nhật', '6 hình tam giác', '8 hình vuông'],
    [1, 'Thể tích hình lập phương cạnh a bằng', 'a³', '4a²', '6a²', '3a'],
    [1, 'Các mặt bên của hình lăng trụ đứng là', 'hình chữ nhật', 'hình tam giác', 'hình thang cân', 'hình tròn'],
    [1, 'Hình lăng trụ đứng tam giác có bao nhiêu mặt?', '5', '6', '3', '4'],
    [1, 'Định lí thường được phát biểu dưới dạng', 'Nếu … thì …', 'Vì sao …?', 'Hãy vẽ …', 'Cho … hãy tính …'],
    [1, 'Trong định lí dạng “Nếu … thì …”, phần giữa chữ “Nếu” và chữ “thì” là', 'giả thiết', 'kết luận', 'chứng minh', 'tiên đề'],
    [1, 'Đoạn ngắn nhất nối một điểm ở ngoài đến một đường thẳng là', 'đoạn vuông góc', 'đường xiên bất kì', 'đường trung tuyến', 'đoạn song song'],
    [1, 'Trong một tam giác, đối diện với góc lớn hơn là', 'cạnh lớn hơn', 'cạnh nhỏ hơn', 'cạnh bằng nhau', 'đỉnh nhỏ hơn'],

    [2, 'ΔABC = ΔDEF và AB = 5 cm. Cạnh nào chắc chắn bằng 5 cm?', 'DE', 'EF', 'DF', 'BC', 'AB và DE là hai cạnh tương ứng.'],
    [2, 'ΔMNP = ΔQRS và ^N = 80°. Góc nào chắc chắn bằng 80°?', '^R', '^Q', '^S', '^M', 'N và R là hai đỉnh tương ứng.'],
    [2, 'M thuộc đường trung trực của AB và MA = 6 cm. MB bằng', '6 cm', '3 cm', '12 cm', '9 cm', 'Điểm trên trung trực cách đều A và B.'],
    [2, 'Bộ ba nào là độ dài ba cạnh của một tam giác?', '3 cm, 4 cm, 5 cm', '2 cm, 3 cm, 6 cm', '4 cm, 5 cm, 9 cm', '1 cm, 2 cm, 4 cm', 'Tổng hai cạnh nhỏ phải lớn hơn cạnh lớn nhất.'],
    [2, 'ΔABC có ^A = 80°, ^B = 60°. Cạnh lớn nhất là', 'BC', 'AB', 'AC', 'không xác định được', 'Cạnh đối diện góc lớn nhất ^A là BC.'],
    [2, 'ΔABC có AB = 3 cm, BC = 5 cm, AC = 4 cm. Góc lớn nhất là', '^A', '^B', '^C', 'ba góc bằng nhau', 'Góc đối diện cạnh lớn nhất BC là ^A.'],
    [2, 'Diện tích toàn phần hình lập phương cạnh 3 cm là', '54 cm²', '27 cm²', '36 cm²', '9 cm²', '6 · 3 · 3 = 54.'],
    [2, 'Lăng trụ đứng tam giác có chu vi đáy 12 cm, chiều cao 7 cm. Diện tích xung quanh là', '84 cm²', '19 cm²', '42 cm²', '168 cm²', 'Chu vi đáy nhân chiều cao.'],
    [2, 'Hình lập phương có thể tích 125 cm³ thì cạnh bằng', '5 cm', '25 cm', '15 cm', '41 cm', '5 · 5 · 5 = 125.'],

    [3, 'Hai góc kề bù, góc này gấp đôi góc kia. Góc lớn bằng', '120°', '90°', '60°', '150°', '180° chia 3 phần, góc lớn chiếm 2 phần.'],
    [3, 'ΔABC có ^C = 60° và ^A gấp đôi ^B. Số đo ^A là', '80°', '40°', '60°', '90°', '^A + ^B = 120°, ^A chiếm 2 trong 3 phần.'],
    [3, 'Hai tia phân giác của hai góc kề bù tạo với nhau một góc', '90°', '180°', '45°', '60°', 'Bằng nửa tổng của hai góc kề bù.'],
    [3, 'Hai góc kề bù hơn kém nhau 40°. Góc nhỏ bằng', '70°', '110°', '40°', '80°', '(180° − 40°) : 2 = 70°.'],
    [3, 'Tam giác cân có một góc 100°. Hai góc còn lại là', '40° và 40°', '50° và 30°', '80° và 80°', '45° và 35°', 'Góc tù phải là góc ở đỉnh.'],
    [3, 'Tam giác cân có hai cạnh 3 cm và 7 cm. Chu vi bằng', '17 cm', '13 cm', '10 cm', '21 cm', 'Cạnh thứ ba phải là 7 cm vì 3 + 3 < 7.'],
    [3, 'G là trọng tâm ΔABC, AM là trung tuyến. Tỉ số GM : AG là', '1 : 2', '2 : 1', '1 : 3', '2 : 3'],
    [3, 'Trực tâm của tam giác vuông là', 'đỉnh góc vuông', 'trung điểm cạnh huyền', 'một điểm ngoài tam giác', 'trọng tâm', 'Hai cạnh góc vuông cũng là hai đường cao.'],
    [3, 'Trong tam giác tù, giao điểm ba đường trung trực nằm', 'ngoài tam giác', 'trong tam giác', 'trên cạnh lớn nhất', 'tại đỉnh góc tù'],
    [3, 'Hai tam giác ABC và DEF có AB = DE, AC = DF. Thêm điều kiện nào để bằng nhau theo c.g.c?', '^A = ^D', '^B = ^E', '^C = ^F', '^B = ^F', 'Góc phải xen giữa hai cạnh.'],
    [3, 'Hai tam giác ABC và DEF có BC = EF, ^B = ^E. Thêm điều kiện nào để bằng nhau theo g.c.g?', '^C = ^F', '^A = ^D', 'AB = DE', 'AC = DF', 'Hai góc phải kề cạnh BC.'],
    [3, 'ΔABC cân tại A, M là trung điểm BC. Khẳng định nào KHÔNG chắc đúng?', 'AM = BC', 'AM ⊥ BC', 'AM là tia phân giác của ^A', 'ΔABM = ΔACM'],
    [3, 'Tăng cạnh hình lập phương lên 2 lần thì thể tích tăng', '8 lần', '2 lần', '4 lần', '6 lần', '2 · 2 · 2 = 8.'],
    [3, 'Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 3 cm, 4 cm; chiều cao 10 cm. Thể tích là', '60 cm³', '120 cm³', '70 cm³', '30 cm³', 'Diện tích đáy 6 cm² nhân chiều cao 10 cm.'],
    [3, 'Lăng trụ đứng có đáy là tam giác ba cạnh 3 cm, 4 cm, 5 cm; chiều cao 10 cm. Diện tích xung quanh là', '120 cm²', '60 cm²', '132 cm²', '150 cm²', '(3 + 4 + 5) · 10 = 120.'],
    [3, 'Bể hình hộp chữ nhật dài 2 m, rộng 1 m, cao 1,5 m chứa đầy được bao nhiêu lít nước?', '3000 lít', '300 lít', '4500 lít', '30000 lít', 'Thể tích 3 m³, mỗi mét khối là 1000 lít.'],
    [3, 'ΔABC vuông tại B, điểm D nằm giữa B và C. Khẳng định đúng là', 'AB < AD < AC', 'AD < AB < AC', 'AC < AD < AB', 'AB < AC < AD', 'Đường xiên có hình chiếu dài hơn thì dài hơn.']
  ];

  /* Câu tính toán sinh số mới mỗi lần. */
  const fill = (ans, traps, step) => {
    const out = [];
    for (const v of shuffle(traps)) if (out.length < 3 && v > 0 && v !== ans && !out.includes(v)) out.push(v);
    for (let k = 1; out.length < 3; k++) for (const v of [ans + k * step, ans - k * step]) if (out.length < 3 && v > 0 && !out.includes(v)) out.push(v);
    return out;
  };
  const q = (level, ask, ans, traps, why, unit = '°', step = 10) => [level, ask, `${num(ans)}${unit}`, ...fill(ans, traps, step).map(v => `${num(v)}${unit}`), why];
  const box = () => [rnd(3, 9), rnd(2, 6), rnd(2, 7)];
  const GEN = {
    2: [
      () => { const x = rnd(25, 155); return q(2, `^xOy = ${x}°. Góc kề bù với ^xOy bằng`, 180 - x, [x, Math.abs(90 - x), 360 - x], `180° − ${x}° = ${180 - x}°.`); },
      () => { const x = rnd(25, 155); return q(2, `Hai đường thẳng cắt nhau tạo thành một góc ${x}°. Góc đối đỉnh với nó bằng`, x, [180 - x, Math.abs(90 - x), 2 * x], 'Hai góc đối đỉnh bằng nhau.'); },
      () => { const x = 2 * rnd(20, 80); return q(2, `Oz là tia phân giác của ^xOy = ${x}°. Số đo ^xOz là`, x / 2, [x, 180 - x, 180 - x / 2], `${x}° : 2 = ${x / 2}°.`); },
      () => { const x = rnd(40, 140); return q(2, `a // b, một góc trong cùng phía bằng ${x}°. Góc trong cùng phía còn lại bằng`, 180 - x, [x, Math.abs(90 - x), 360 - x], `180° − ${x}° = ${180 - x}°.`); },
      () => { const a = rnd(35, 75), b = rnd(35, 80); return q(2, `ΔABC có ^A = ${a}°, ^B = ${b}°. Số đo ^C là`, 180 - a - b, [a + b, 180 - a, 180 - b], `180° − ${a}° − ${b}° = ${180 - a - b}°.`); },
      () => { const t = 2 * rnd(15, 70); return q(2, `ΔABC cân tại A có ^A = ${t}°. Số đo ^B là`, (180 - t) / 2, [180 - t, t, t / 2], `(180° − ${t}°) : 2 = ${(180 - t) / 2}°.`); },
      () => { const x = rnd(20, 70); return q(2, `Tam giác vuông có một góc nhọn ${x}°. Góc nhọn còn lại bằng`, 90 - x, [180 - x, x, 90 + x], `90° − ${x}° = ${90 - x}°.`); },
      () => { const [a, b, c] = box(); return q(2, `Thể tích hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm là`, a * b * c, [2 * (a + b) * c, a * b + c, 2 * (a * b + b * c + c * a)], `${a} · ${b} · ${c} = ${a * b * c}.`, ' cm³'); },
      () => { const [a, b, c] = box(); return q(2, `Diện tích xung quanh hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm là`, 2 * (a + b) * c, [a * b * c, 2 * (a * b + b * c + c * a), (a + b) * c], `2 · (${a} + ${b}) · ${c} = ${2 * (a + b) * c}.`, ' cm²'); },
      () => { const m = 3 * rnd(2, 8); return q(2, `G là trọng tâm ΔABC, trung tuyến AM = ${m} cm. Độ dài AG là`, 2 * m / 3, [m / 3, m / 2, m], `AG = 2/3 · ${m} = ${2 * m / 3}.`, ' cm', 1); }
    ],
    3: [
      () => { const a = rnd(35, 75), b = rnd(40, 80); return q(3, `ΔABC có ^A = ${a}°, ^B = ${b}°. Góc ngoài tại đỉnh C bằng`, a + b, [180 - a - b, 180 - a, 180 - b], `Góc ngoài bằng tổng hai góc trong không kề: ${a}° + ${b}° = ${a + b}°.`); },
      () => { const x = rnd(3, 7), y = x + rnd(2, 5), c = rnd(y - x + 1, x + y - 1); return [3, `Hai cạnh của tam giác dài ${x} cm và ${y} cm. Cạnh thứ ba có thể dài`, `${c} cm`, `${y - x} cm`, `${x + y} cm`, `${x + y + rnd(1, 3)} cm`, `Cạnh thứ ba lớn hơn ${y - x} cm và nhỏ hơn ${x + y} cm.`]; },
      () => { const x = rnd(3, 7), y = x + rnd(1, 4), n = 2 * x - 1; return q(3, `Hai cạnh của tam giác dài ${x} cm và ${y} cm. Cạnh thứ ba (số nguyên, đơn vị cm) có bao nhiêu giá trị?`, n, [2 * x, 2 * x + 1, x, y], `Từ ${y - x + 1} đến ${x + y - 1}: có ${n} giá trị.`, '', 1); },
      () => { const [a, b, c] = box(); return q(3, `Hình hộp chữ nhật có đáy ${a} cm × ${b} cm và thể tích ${a * b * c} cm³. Chiều cao là`, c, [a, b, a + b], `${a * b * c} : (${a} · ${b}) = ${c}.`, ' cm', 1); }
    ]
  };

  /* Trộn đáp án. */
  const make = ([level, ask, right, w1, w2, w3, why]) => { const opts = shuffle([right, w1, w2, w3]); return { level, q: ask, opts, ans: opts.indexOf(right), why: why || '' }; };
  /* Trả về hàm rút câu theo mức, không lặp trong một ván; xen câu tính toán. */
  function deck() {
    const used = new Set();
    return level => {
      const fresh = BANK.filter(x => x[0] === level && !used.has(x[1]));
      for (let tries = 0; tries < 30; tries++) {
        const fromGen = GEN[level] && (Math.random() < 0.45 || !fresh.length), item = fromGen ? pick(GEN[level])() : pick(fresh.length ? fresh : BANK.filter(x => x[0] === level));
        if (!used.has(item[1])) { used.add(item[1]); return make(item); }
      }
      return make(pick(BANK.filter(x => x[0] === level)));
    };
  }

  /* ---- Âm thanh tự tạo ---- */
  let audio = null, muted = false;
  try { muted = localStorage.getItem('hh7.mute') === '1'; } catch { /* trình duyệt chặn */ }
  const TUNES = {
    ok: [[660, 0, 0.12], [880, 0.1, 0.2]], no: [[220, 0, 0.22, 'sawtooth'], [156, 0.18, 0.35, 'sawtooth']], tick: [[1100, 0, 0.04, 'square', 0.05]],
    pick: [[520, 0, 0.07, 'triangle']], hit: [[180, 0, 0.1, 'square'], [360, 0.05, 0.12, 'square']], win: [[523, 0, 0.14], [659, 0.14, 0.14], [784, 0.28, 0.14], [1047, 0.42, 0.45]],
    bell: [[1568, 0, 1.6, 'triangle', 0.2], [1175, 0.02, 1.4], [2349, 0.01, 0.8, 'sine', 0.05], [1568, 0.5, 1.6, 'triangle', 0.14]]
  };
  function sound(name) {
    if (muted) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      for (const [f, at, len, type = 'sine', vol = 0.12] of TUNES[name]) {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
      }
    } catch { /* máy không phát được âm thanh */ }
  }
  function muteButton() {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'g-mute';
    const label = () => { b.textContent = muted ? 'Âm thanh: tắt' : 'Âm thanh: bật'; b.setAttribute('aria-pressed', !muted); };
    b.onclick = () => { muted = !muted; try { localStorage.setItem('hh7.mute', muted ? '1' : '0'); } catch { /* trình duyệt chặn */ } label(); };
    label(); return b;
  }

  /* ---- Bốn lựa chọn A B C D, chọn được bằng phím 1–4 hoặc A–D ---- */
  function options(c, box2, item, choose) {
    box2.innerHTML = `<div class="q-opts">${item.opts.map((o, i) => `<button type="button" data-i="${i}"><i>${'ABCD'[i]}</i><span>${rich(o)}</span></button>`).join('')}</div>`;
    const list = [...box2.querySelectorAll('button')];
    let open = true;
    const tap = i => { if (open && !list[i].disabled && !list[i].classList.contains('gone')) choose(i); };
    list.forEach((b, i) => b.onclick = () => tap(i));
    c.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || !list[0].isConnected) return;
      const i = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
      if (e.key.length === 1 && i >= 0) tap(i);
    });
    return {
      list,
      lock: () => { open = false; list.forEach(b => b.disabled = true); },
      /* Tô đáp án đúng; chosen là ô đã chọn (nếu sai tô đỏ). */
      reveal: chosen => { open = false; list.forEach((b, i) => { b.disabled = true; b.classList.remove('sel'); if (i === item.ans) b.classList.add('ok'); else if (i === chosen) b.classList.add('no'); }); },
      hide: i => { list[i].classList.add('gone'); list[i].disabled = true; }
    };
  }

  /* ---- Đồng hồ đếm ngược ---- */
  function clock(c, el, seconds, onEnd) {
    let left = seconds, end = () => {};
    const paint = () => { el.style.setProperty('--p', left / seconds); el.textContent = left; el.classList.toggle('low', left <= 5); };
    paint();
    end = c.every(1000, () => { left--; paint(); if (left <= 5 && left > 0) sound('tick'); if (left <= 0) { end(); onEnd(); } });
    return { stop: () => end(), left: () => left };
  }

  /* ---- Chọn số đội ---- */
  function teams(c, choices, start) {
    c.task('Chọn cách chơi.');
    c.board.innerHTML = `<div class="g-setup"><div class="g-choices" role="group" aria-label="Số đội">${choices.map(([n, label], i) => `<button type="button" data-n="${n}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div><div class="g-names"></div></div>`;
    let n = choices[0][0];
    const names = c.board.querySelector('.g-names');
    const draw = () => { names.innerHTML = n > 1 ? Array.from({ length: n }, (_, i) => `<label class="t${i}">Tên đội ${i + 1}<input type="text" maxlength="16" value="Đội ${i + 1}"></label>`).join('') : ''; };
    c.board.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; c.board.querySelectorAll('[data-n]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    draw();
    c.acts(['Bắt đầu', () => c.begin() || start(n, n > 1 ? [...names.querySelectorAll('input')].map((x, i) => x.value.trim() || `Đội ${i + 1}`) : ['Em']), true]);
  }

  return { deck, make, sound, muteButton, options, clock, teams, BANK, GEN };
})();
