/* Đấu trường kiến thức: bốn trò mượn luật của các sân chơi truyền hình quen thuộc.
   Tên gọi, hình vẽ, âm thanh đều tự làm; câu hỏi lấy từ ngân hàng Toán 7 trong bank.js. */
(() => {
  const { rich, shuffle, pick, rnd } = Games.u;
  const esc = Auth.esc;
  const dial = '<span class="q-clock" aria-label="Số giây còn lại"></span>';

  /* ================= Triệu phú hình học ================= */
  const MONEY = [200, 400, 600, 1000, 2000, 3000, 6000, 10000, 14000, 22000, 30000, 40000, 60000, 85000, 150000];
  const vnd = v => v ? (v * 1000).toLocaleString('vi-VN') : '0';

  Games.add({
    id: 'trieu-phu', group: 'show', name: 'Triệu phú hình học', topic: 'Ôn tập chương III, IV, IX, X', lesson: 'c4-b13',
    desc: '15 câu từ dễ đến khó, có mốc an toàn và ba quyền trợ giúp.',
    how: 'Trả lời 15 câu, khó dần. Đúng câu 5 và câu 10 là giữ chắc được mức điểm thưởng đó. Trả lời sai thì về mốc đã giữ; chưa chắc thì dừng cuộc chơi. Ba quyền trợ giúp, mỗi quyền dùng một lần. Phím 1–4 để chọn.',
    icon: '<g transform="translate(80 35)"><polygon points="-62,0 -46,-14 46,-14 62,0 46,14 -46,14" class="soft gline"/><polygon points="0,-30 26,0 0,30 -26,0" class="warm gline"/><text y="7" text-anchor="middle">15</text></g>',
    start(c) {
      const deck = Quiz.deck();
      let n = 0, helps = { half: true, call: true, poll: true }, item, opts, timer, state = 'idle';
      const reached = () => n >= 15 ? MONEY[14] : n >= 10 ? MONEY[9] : n >= 5 ? MONEY[4] : 0;
      c.board.innerHTML = `<div class="q-tp"><div class="q-main"><div class="q-row">${dial}<div class="q-helps" role="group" aria-label="Quyền trợ giúp"></div></div>
        <div class="q-ask" aria-live="polite"></div><div class="q-answers"></div><div class="q-aid"></div></div><ol class="q-ladder" reversed></ol></div>`;
      const $ = s => c.board.querySelector(s);
      const ladder = () => $('.q-ladder').innerHTML = MONEY.map((v, i) => [v, i]).reverse().map(([v, i]) => `<li class="${i === n ? 'now' : i < n ? 'got' : ''}${i % 5 === 4 ? ' safe' : ''}"><i>${i + 1}</i> ${vnd(v)}</li>`).join('');
      const finish = (money, note) => {
        state = 'over';
        c.end(n * 100 / 15, `Em trả lời đúng ${n}/15 câu, nhận phần thưởng tượng trưng ${vnd(money)} đồng. ${note}`);
      };
      const helpBar = () => {
        const box = $('.q-helps');
        box.replaceChildren(...[['half', '50 : 50', fifty], ['call', 'Gọi bạn', call], ['poll', 'Hỏi cả lớp', poll]].map(([k, label, fn]) => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.disabled = !helps[k];
          b.onclick = () => { if (state !== 'ask') return; helps[k] = false; b.disabled = true; Quiz.sound('pick'); fn(); };
          return b;
        }), Quiz.muteButton());
      };
      const left = () => opts.list.map((b, i) => i).filter(i => !opts.list[i].disabled);
      const quit = () => c.acts(['Dừng cuộc chơi', () => { if (state === 'ask') { timer.stop(); finish(n ? MONEY[n - 1] : 0, 'Em đã chọn dừng đúng lúc.'); } }]);
      function fifty() {
        shuffle(left().filter(i => i !== item.ans)).slice(0, 2).forEach(i => opts.hide(i));
        if (opts.list.some(b => b.classList.contains('sel') && b.disabled)) { opts.list.forEach(b => b.classList.remove('sel')); c.say(''); quit(); }
      }
      function call() {
        const sure = Math.random() < [0.95, 0.8, 0.65][item.level - 1], g = sure ? item.ans : pick(left().filter(i => i !== item.ans));
        $('.q-aid').innerHTML = `<p class="q-call">Bạn của em nói: “${item.level === 3 ? 'Câu này khó, mình đoán' : 'Mình nghĩ'} là phương án <strong>${'ABCD'[g]}</strong>.” Em vẫn nên tự kiểm tra lại.</p>`;
      }
      function poll() {
        const alive = left(), share = [0, 0, 0, 0];
        alive.forEach(i => share[i] = i === item.ans ? [62, 48, 36][item.level - 1] + rnd(0, 15) : rnd(4, 22));
        const total = share.reduce((a, b) => a + b, 0), pct = share.map(v => Math.round(v * 100 / total));
        $('.q-aid').innerHTML = `<div class="q-poll" role="img" aria-label="Kết quả bình chọn: ${pct.map((v, i) => 'ABCD'[i] + ' ' + v + '%').join(', ')}">${pct.map((v, i) => `<span><em style="height:${v * 0.7}px"></em><b>${v}%</b>${'ABCD'[i]}</span>`).join('')}</div>`;
      }
      function ask() {
        state = 'ask';
        const level = n < 5 ? 1 : n < 10 ? 2 : 3;
        item = deck(level); ladder(); helpBar(); $('.q-aid').innerHTML = ''; c.say('');
        c.hud({ 'Câu': `${n + 1}/15`, 'Đang giữ': vnd(n ? MONEY[n - 1] : 0) });
        c.task(`Câu ${n + 1} – mức điểm thưởng ${vnd(MONEY[n])}`);
        $('.q-ask').innerHTML = rich(item.q);
        opts = Quiz.options(c, $('.q-answers'), item, choose);
        timer?.stop(); timer = Quiz.clock(c, $('.q-clock'), [30, 45, 90][level - 1], () => { state = 'wait'; opts.reveal(-1); Quiz.sound('no'); c.say(`Hết giờ. Đáp án đúng là ${'ABCD'[item.ans]}. ${item.why}`, 'bad'); c.acts(['Xem kết quả', () => finish(reached(), ''), true]); });
        quit();
      }
      /* Chọn rồi phải chốt, để còn kịp đổi ý. */
      function choose(i) {
        opts.list.forEach((b, k) => b.classList.toggle('sel', k === i)); Quiz.sound('pick');
        c.say(`Em chọn phương án ${'ABCD'[i]}. Chốt chứ?`);
        c.acts(['Chốt đáp án', () => lock(i), true], ['Chọn lại', () => { opts.list[i].classList.remove('sel'); c.say(''); quit(); }]);
      }
      function lock(i) {
        if (state !== 'ask') return;
        state = 'wait'; timer.stop(); opts.lock(); c.acts();
        c.after(900, () => {
          opts.reveal(i);
          if (i !== item.ans) { Quiz.sound('no'); c.say(`Chưa đúng. Đáp án là ${'ABCD'[item.ans]}. ${item.why}`, 'bad'); c.acts(['Xem kết quả', () => finish(reached(), ''), true]); return; }
          n++; Quiz.sound(n % 5 ? 'ok' : 'win'); ladder();
          c.say(`Chính xác! ${item.why}`, 'good');
          if (n === 15) c.acts(['Nhận phần thưởng', () => finish(MONEY[14], 'Em đã chinh phục cả 15 câu!'), true]);
          else c.acts(['Câu tiếp theo', ask, true], ['Dừng cuộc chơi', () => finish(MONEY[n - 1], 'Em đã chọn dừng đúng lúc.')]);
        });
      }
      $('.q-tp').hidden = true;
      c.task('Đọc luật chơi, sẵn sàng thì bấm Bắt đầu. Đồng hồ sẽ chạy ngay.');
      c.acts(['Bắt đầu', () => { c.begin(); $('.q-tp').hidden = false; ask(); }, true]);
    }
  });

  /* ================= Chuông vàng ================= */
  const BELL = '<path d="M-20 18h40c-6-6-6-12-6-20a14 14 0 0 0-28 0c0 8 0 14-6 20z" class="warm gline"/><circle cy="24" r="5" class="warm gline"/><circle cy="-19" r="3" class="gline"/>';

  Games.add({
    id: 'chuong-vang', group: 'show', name: 'Chuông vàng hình học', topic: 'Cả lớp cùng chơi · chương III, IV, IX, X', lesson: 'c9-b31',
    desc: '20 câu hỏi loại dần; qua câu cuối thì được rung chuông.',
    how: 'Chơi một mình: chọn một phương án trước khi hết giờ; sai là rời sàn, nhưng có một lần được cứu trợ. Cả lớp: trình chiếu câu hỏi, học sinh giơ bảng, thầy cô mở đáp án rồi chạm vào số của bạn trả lời sai.',
    icon: `<g transform="translate(80 36)">${BELL}</g>`,
    start(c) {
      const deck = Quiz.deck(), TOTAL = 20, level = i => i < 8 ? 1 : i < 15 ? 2 : 3, secs = l => [15, 25, 45][l - 1];
      let n = 0, rescued = false, players = 0, out = new Set(), item, opts, timer;
      c.task('Chọn cách chơi.');
      c.board.innerHTML = `<div class="g-setup"><div class="g-choices" role="group" aria-label="Cách chơi"><button type="button" data-k="solo" aria-pressed="true">Một mình</button><button type="button" data-k="class" aria-pressed="false">Cả lớp</button></div>
        <label class="q-size" hidden>Số học sinh dự thi <input type="number" min="2" max="60" value="30" inputmode="numeric"></label></div>`;
      let kind = 'solo';
      c.board.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { kind = b.dataset.k; c.board.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); c.board.querySelector('.q-size').hidden = kind === 'solo'; });
      c.acts(['Bắt đầu', () => {
        c.begin();
        if (kind === 'class') players = Math.max(2, Math.min(60, Math.round(+c.board.querySelector('.q-size input').value || 30)));
        c.board.innerHTML = `<div class="q-cv"><div class="q-row">${dial}<div class="q-track" role="img" aria-label="Tiến độ 20 câu"></div><span class="q-mute"></span></div><div class="q-ask" aria-live="polite"></div><div class="q-answers"></div><div class="q-floor"></div></div>`;
        c.board.querySelector('.q-mute').append(Quiz.muteButton());
        ask();
      }, true]);
      const $ = s => c.board.querySelector(s);
      const alive = () => players - out.size;
      const track = () => $('.q-track').innerHTML = Array.from({ length: TOTAL }, (_, i) => `<i class="${i < n ? 'got' : i === n ? 'now' : ''}"></i>`).join('') + `<svg viewBox="-24 -24 48 54" aria-hidden="true">${BELL}</svg>`;
      const floor = () => {
        if (!players) return;
        $('.q-floor').innerHTML = `<p>Trên sàn còn <strong>${alive()}</strong> bạn. Chạm vào số của bạn trả lời sai (chạm lần nữa để gọi lại).</p><div class="q-seats">${Array.from({ length: players }, (_, i) => `<button type="button" data-s="${i + 1}" aria-pressed="${out.has(i + 1)}">${i + 1}</button>`).join('')}</div>`;
        $('.q-floor').querySelectorAll('button').forEach(b => b.onclick = () => { const s = +b.dataset.s; out.has(s) ? out.delete(s) : out.add(s); floor(); hud(); });
      };
      const hud = () => c.hud(players ? { 'Câu': `${Math.min(n + 1, TOTAL)}/${TOTAL}`, 'Còn lại': `${alive()}/${players}` } : { 'Câu': `${Math.min(n + 1, TOTAL)}/${TOTAL}`, 'Cứu trợ': rescued ? 'đã dùng' : 'còn 1' });
      const ring = () => {
        Quiz.sound('bell'); c.say('');
        c.board.innerHTML = `<div class="q-ring"><svg viewBox="-60 -40 120 96" role="img" aria-label="Chuông vàng đang rung"><g class="q-bell"><g transform="scale(1.6)">${BELL}</g></g></svg></div>`;
        c.task(players ? `Chúc mừng ${alive()} bạn vượt qua cả ${TOTAL} câu!` : 'Em đã rung được chuông vàng!');
        c.acts(['Rung lại', () => Quiz.sound('bell')], ['Xem kết quả', () => c.end(players ? 100 : rescued ? 90 : 100, players ? `Cả lớp: ${alive()}/${players} bạn còn trên sàn sau ${TOTAL} câu.` : `Vượt qua ${TOTAL} câu${rescued ? ' (có một lần cứu trợ)' : ''}.`), true]);
      };
      function next() { n++; if (n >= TOTAL) ring(); else ask(); }
      function ask() {
        item = deck(level(n)); hud(); track(); floor(); c.say('');
        c.task(`Câu số ${n + 1}`);
        $('.q-ask').innerHTML = rich(item.q);
        let chosen = -1, done = false;
        const judge = () => {
          if (done) return;
          done = true; timer.stop(); opts.reveal(chosen); c.acts();
          if (players) { Quiz.sound('ok'); c.say(`Đáp án: ${'ABCD'[item.ans]}. ${item.why}`, 'good'); c.acts([n === TOTAL - 1 ? 'Rung chuông' : 'Câu tiếp theo', () => { if (!alive()) c.end(n * 100 / TOTAL, `Không còn ai trên sàn ở câu ${n + 1}.`); else next(); }, true]); return; }
          if (chosen === item.ans) { Quiz.sound('ok'); c.say(`Đúng rồi! ${item.why}`, 'good'); c.acts([n === TOTAL - 1 ? 'Rung chuông' : 'Câu tiếp theo', next, true]); return; }
          Quiz.sound('no'); c.say(`${chosen < 0 ? 'Hết giờ.' : 'Chưa đúng.'} Đáp án là ${'ABCD'[item.ans]}. ${item.why}`, 'bad');
          if (!rescued) c.acts(['Nhận cứu trợ và chơi tiếp', () => { rescued = true; next(); }, true], ['Rời sàn đấu', () => c.end(n * 100 / TOTAL, `Em dừng ở câu ${n + 1}.`)]);
          else c.acts(['Xem kết quả', () => c.end(n * 100 / TOTAL, `Em dừng ở câu ${n + 1}.`), true]);
        };
        opts = Quiz.options(c, $('.q-answers'), item, i => {
          if (done) return;
          chosen = i; opts.list.forEach((b, k) => b.classList.toggle('sel', k === i)); Quiz.sound('pick');
          c.say(players ? '' : `Em đang chọn ${'ABCD'[i]}. Có thể đổi cho đến khi hết giờ.`);
        });
        timer?.stop(); timer = Quiz.clock(c, $('.q-clock'), secs(level(n)), judge);
        c.acts([players ? 'Mở đáp án' : 'Chốt đáp án', () => { if (!players && chosen < 0) c.say('Em chọn một phương án trước đã.', 'bad'); else judge(); }, true]);
      }
    }
  });

  /* ================= Nhanh như chớp ================= */
  Games.add({
    id: 'nhanh-chop', group: 'show', name: 'Nhanh như chớp hình học', topic: 'Phản xạ công thức và định lí', lesson: 'c3-b8',
    desc: '60 giây trả lời Đúng – Sai càng nhiều càng tốt, đúng liền được thưởng.',
    how: 'Trong 60 giây, xét xem mỗi câu Đúng hay Sai. Phím mũi tên trái là Đúng, mũi tên phải là Sai. Đúng liên tiếp được cộng thêm điểm; trả lời sai thì mất chuỗi.',
    icon: '<path d="M88 6 60 40h18L68 64l36-40H84l14-18z" class="warm gline"/>',
    start(c) {
      const deck = Quiz.deck();
      let score = 0, streak = 0, right = 0, total = 0, item, shown, truth, busy = true, seen = [], timer;
      c.board.innerHTML = `<div class="q-fast"><div class="q-row">${dial}<span class="q-streak"></span><span class="q-mute"></span></div><div class="q-ask" aria-live="polite"></div>
        <div class="q-tf"><button type="button" class="yes">Đúng <small>←</small></button><button type="button" class="nope">Sai <small>→</small></button></div></div>`;
      const $ = s => c.board.querySelector(s);
      $('.q-mute').append(Quiz.muteButton());
      const paint = () => { c.hud({ 'Điểm': score, 'Câu đúng': `${right}/${total}` }); $('.q-streak').textContent = streak > 1 ? `Chuỗi ${streak} câu đúng` : ''; };
      const next = () => {
        /* Chỉ dùng câu có đáp án ghép được thành một mệnh đề. */
        for (let t = 0; t < 40; t++) { item = deck(t % 3 ? 1 : 2); if (!item.q.includes('?') || item.q.length < 70) break; }
        truth = Math.random() < 0.5;
        shown = truth ? item.opts[item.ans] : pick(item.opts.filter((_, i) => i !== item.ans));
        $('.q-ask').innerHTML = `<span>${rich(item.q)}</span><strong>${rich(shown)}</strong>`;
        busy = false;
      };
      const answer = say => {
        if (busy) return;
        busy = true; total++;
        const ok = say === truth;
        if (ok) { right++; streak++; score += 6 + Math.min(streak - 1, 4); Quiz.sound('ok'); c.say('Chính xác!', 'good'); }
        else { streak = 0; Quiz.sound('no'); c.say(`Sai. Đúng ra: ${item.q} ${item.opts[item.ans]}`, 'bad'); seen.push(`${item.q} → ${item.opts[item.ans]}`); }
        paint();
        if (score >= 100) return over();
        c.after(ok ? 260 : 1500, next);
      };
      const over = () => {
        busy = true; timer.stop();
        c.end(score, `Đúng ${right}/${total} câu.${seen.length ? ' Nên xem lại: ' + seen.slice(-3).join(' · ') : ''}`);
      };
      $('.yes').onclick = () => answer(true); $('.nope').onclick = () => answer(false);
      c.task('Sẵn sàng…'); c.say('');
      c.acts(['Bắt đầu', () => {
        c.begin(); c.acts(); c.task('Mệnh đề dưới đây đúng hay sai?');
        c.on(window, 'keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); answer(true); } if (e.key === 'ArrowRight') { e.preventDefault(); answer(false); } });
        timer = Quiz.clock(c, $('.q-clock'), 60, over);
        next();
      }, true]);
      paint();
    }
  });

  /* ================= Đỉnh Ô-lim-pi-a ================= */
  Games.add({
    id: 'leo-dinh', group: 'show', name: 'Chinh phục đỉnh Ô-lim-pi-a', topic: 'Bốn vòng thi theo đội', lesson: 'c10-b36',
    desc: 'Khởi động, Vượt chướng ngại vật, Tăng tốc, Về đích có ngôi sao hi vọng.',
    how: 'Chơi một mình hoặc 2–4 đội trên một máy. Khởi động: mỗi đội có 45 giây trả lời liên tiếp. Vượt chướng ngại vật: giải hàng ngang để mở dần từ khoá. Tăng tốc: càng trả lời sớm càng nhiều điểm. Về đích: chọn gói 10, 20 hoặc 30 điểm; đặt ngôi sao hi vọng thì đúng được gấp đôi, sai bị trừ.',
    icon: '<polygon points="24,64 80,8 136,64" class="soft gline"/><polygon points="66,22 80,8 94,22 86,24 80,18 74,24" class="paper gline"/><polygon points="80,30 84,40 95,41 86,48 89,59 80,53 71,59 74,48 65,41 76,40" class="warm gline"/>',
    start(c) {
      const deck = Quiz.deck();
      let names = [], pts = [], turn = 0;
      const solo = () => names.length === 1;
      const $ = s => c.board.querySelector(s);
      const head = (title, extra = '') => {
        c.board.innerHTML = `<div class="q-olym"><h2>${title}</h2><ul class="q-teams">${names.map((t, i) => `<li class="t${i}${i === turn ? ' now' : ''}"><span>${esc(t)}</span><b>${pts[i]}</b></li>`).join('')}</ul>
          <div class="q-row">${dial}${extra}<span class="q-mute"></span></div><div class="q-ask" aria-live="polite"></div><div class="q-answers"></div></div>`;
        $('.q-mute').append(Quiz.muteButton());
      };
      const score = () => c.board.querySelectorAll('.q-teams li').forEach((li, i) => { li.querySelector('b').textContent = pts[i]; li.classList.toggle('now', i === turn); });
      const gain = (i, v) => { pts[i] = Math.max(0, pts[i] + v); score(); c.hud(solo() ? { 'Điểm': pts[0] } : { 'Lượt': esc(names[turn]) }); };
      const intro = (title, text, go) => { head(title); $('.q-clock').hidden = true; c.task(text); c.say(''); c.acts(['Vào thi', () => { $('.q-clock').hidden = false; go(); }, true]); };

      /* Vòng 1. */
      function warm() {
        turn = 0;
        intro('Vòng 1 · Khởi động', 'Mỗi đội 45 giây, trả lời liên tiếp tối đa 6 câu, mỗi câu đúng 10 điểm.', function run() {
          head('Vòng 1 · Khởi động'); c.say('');
          let k = 0, over = false, opts, item;
          const end = () => {
            if (over) return; over = true; timer.stop(); opts?.lock();
            c.say(`Hết lượt của ${names[turn]}.`);
            const last = turn === names.length - 1;
            c.acts([last ? 'Sang vòng 2' : 'Đội tiếp theo', () => { if (last) obstacle(); else { turn++; run(); } }, true]);
          };
          const timer = Quiz.clock(c, $('.q-clock'), 45, end);
          const ask = () => {
            if (over) return;
            if (k >= 6) return end();
            item = deck(k < 4 ? 1 : 2); c.task(`${solo() ? '' : names[turn] + ' · '}Câu ${k + 1}/6`); c.acts();
            $('.q-ask').innerHTML = rich(item.q);
            opts = Quiz.options(c, $('.q-answers'), item, i => {
              opts.reveal(i); const ok = i === item.ans; Quiz.sound(ok ? 'ok' : 'no'); if (ok) gain(turn, 10);
              c.say(ok ? 'Đúng!' : `Sai. Đáp án: ${item.opts[item.ans]}.`, ok ? 'good' : 'bad');
              k++; c.after(ok ? 600 : 1300, ask);
            });
          };
          ask();
        });
      }

      /* Vòng 2: từ khoá và các hàng ngang. */
      /* [đáp án hàng ngang, vị trí chữ nằm ở cột từ khoá, gợi ý] – các chữ ở cột đó ghép thành từ khoá. */
      const KEYS = [
        { key: 'TAMGIÁC', say: 'TAM GIÁC', hint: 'Hình có ba cạnh, ba góc.', rows: [
          ['TIÊNĐỀ', 0, 'Khẳng định Euclid về đường thẳng song song gọi là … Euclid.'], ['ĐƯỜNGCAO', 6, 'Đoạn vuông góc kẻ từ một đỉnh đến đường thẳng chứa cạnh đối diện.'],
          ['TRỌNGTÂM', 7, 'Giao điểm ba đường trung tuyến.'], ['GIẢTHIẾT', 0, 'Phần “đã cho” của một định lí.'], ['ĐỐIĐỈNH', 2, 'Hai góc … thì bằng nhau.'],
          ['PHÂNGIÁC', 6, 'Tia chia một góc thành hai góc bằng nhau gọi là tia …'], ['CÂN', 0, 'Tam giác có hai cạnh bằng nhau là tam giác …'] ] },
        { key: 'ĐỒNGQUY', say: 'ĐỒNG QUY', hint: 'Ba đường trung tuyến của một tam giác có tính chất này.', rows: [
          ['ĐỈNH', 0, 'Hình hộp chữ nhật có tám …'], ['ĐỒNGVỊ', 1, 'Hai góc ở cùng một vị trí tại hai giao điểm của cát tuyến là hai góc …'], ['NHỌN', 0, 'Góc nhỏ hơn góc vuông là góc …'],
          ['GÓC', 0, 'Hình tạo bởi hai tia chung gốc.'], ['QUAN', 0, 'Điền vào chỗ trống: “… hệ giữa góc và cạnh đối diện”.'], ['VUÔNG', 1, 'Góc 90° là góc …'], ['HUYỀN', 2, 'Cạnh đối diện góc vuông là cạnh …'] ] },
        { key: 'SONGSONG', say: 'SONG SONG', hint: 'Vị trí của hai đường thẳng phân biệt không có điểm chung.', rows: [
          ['SOLETRONG', 0, 'Hai góc nằm giữa hai đường thẳng, ở hai phía của cát tuyến là hai góc …'], ['NGOÀI', 2, 'Góc kề bù với một góc của tam giác là góc … của tam giác.'], ['NHỌN', 0, 'Góc nhỏ hơn góc vuông là góc …'],
          ['GIAOĐIỂM', 0, 'Nơi hai đường thẳng cắt nhau.'], ['SÁU', 0, 'Hình hộp chữ nhật có mấy mặt? (viết bằng chữ)'], ['TOÀNPHẦN', 1, 'Diện tích xung quanh cộng diện tích hai đáy là diện tích …'],
          ['CÂN', 2, 'Tam giác có hai góc bằng nhau là tam giác …'], ['BẰNG', 3, 'Hai góc đối đỉnh thì … nhau.'] ] }
      ];
      const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').replace(/[^a-z]/gi, '').toUpperCase();
      function obstacle() {
        turn = 0;
        intro('Vòng 2 · Vượt chướng ngại vật', 'Gõ đáp án hàng ngang (không cần dấu), đúng được 10 điểm. Các chữ ở cột tô đậm ghép thành từ khoá; đoán ra càng sớm càng được nhiều điểm.', () => {
          const set = pick(KEYS), open = set.rows.map(() => 0);
          let r = 0, solved = false;
          head('Vòng 2 · Vượt chướng ngại vật'); $('.q-clock').hidden = true;
          const before = Math.max(...set.rows.map(x => x[1])), cols = before + Math.max(...set.rows.map(x => x[0].length - x[1]));
          const grid = () => `<ol class="q-cross" aria-label="Các hàng ngang, cột tô đậm là từ khoá" style="--cols:${cols}">${set.rows.map(([a, at], i) => `<li class="${i === r && !solved ? 'now' : ''}">${[...a].map((ch, k) => `<i class="${k === at ? 'key' : ''}"${k ? '' : ` style="grid-column-start:${before - at + 1}"`}>${open[i] ? ch : ''}</i>`).join('')}</li>`).join('')}</ol>`;
          const done = () => { solved = true; open.fill(1); $('.q-ask').innerHTML = grid(); $('.q-answers').innerHTML = `<p class="q-key">Từ khoá: <strong>${set.say}</strong></p>`; c.task(`${set.say}: ${set.hint}`); c.acts(['Sang vòng 3', speed, true]); };
          const row = () => {
            if (solved) return;
            if (r >= set.rows.length) return done();
            turn = r % names.length; score();
            const [a, , clue] = set.rows[r];
            c.task(`${solo() ? '' : names[turn] + ' · '}Hàng ${r + 1}: ${clue} (${a.length} chữ cái)`);
            $('.q-ask').innerHTML = grid();
            $('.q-answers').innerHTML = `<form class="q-type"><label>Đáp án hàng ngang <input name="row" autocomplete="off"></label><button class="main">Trả lời</button></form>
              <form class="q-type q-guess"><label>Đoán từ khoá (sai mất 10 điểm) <input name="key" autocomplete="off"></label>${solo() ? '' : `<select name="who" aria-label="Đội đoán">${names.map((t, i) => `<option value="${i}">${esc(t)}</option>`).join('')}</select>`}<button>Đoán</button></form>`;
            const [f1, f2] = c.board.querySelectorAll('.q-type');
            f1.row.focus();
            f1.onsubmit = e => {
              e.preventDefault();
              if (!f1.row.value.trim()) return;
              const ok = plain(f1.row.value) === plain(a);
              open[r] = 1; if (ok) gain(turn, 10); Quiz.sound(ok ? 'ok' : 'no');
              c.say(ok ? 'Đúng hàng ngang!' : `Chưa đúng. Hàng này là “${a}”.`, ok ? 'good' : 'bad');
              r++; row();
            };
            f2.onsubmit = e => {
              e.preventDefault();
              if (!f2.key.value.trim()) return;
              const who = f2.who ? +f2.who.value : 0;
              if (plain(f2.key.value) === plain(set.key)) { turn = who; gain(who, Math.max(10, 50 - r * 5)); Quiz.sound('win'); c.say(`${solo() ? 'Em' : names[who]} giải được chướng ngại vật!`, 'good'); done(); }
              else { gain(who, -10); Quiz.sound('no'); c.say('Chưa phải từ khoá.', 'bad'); f2.key.value = ''; }
            };
          };
          c.acts(); row();
        });
      }

      /* Vòng 3. */
      function speed() {
        turn = 0;
        intro('Vòng 3 · Tăng tốc', 'Bốn câu, mỗi câu 30 giây. Trả lời càng sớm càng nhiều điểm: tối đa 40, tối thiểu 10. Chơi theo đội thì các đội lần lượt giành quyền bằng nút chọn đội.', () => {
          let k = 0;
          const ask = () => {
            if (k >= 4) return last();
            head('Vòng 3 · Tăng tốc', solo() ? '' : `<div class="q-buzz" role="group" aria-label="Đội giành quyền">${names.map((t, i) => `<button type="button" class="t${i}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>`);
            const item = deck(k < 2 ? 2 : 3); let who = solo() ? 0 : -1, over = false;
            c.task(`Câu ${k + 1}/4${solo() ? '' : ': đội nào có đáp án thì bấm tên đội rồi chọn'}`); c.say('');
            $('.q-ask').innerHTML = rich(item.q);
            const buzz = [...c.board.querySelectorAll('.q-buzz button')];
            const tried = new Set();
            buzz.forEach((b, i) => b.onclick = () => { if (over || tried.has(i)) return; who = i; turn = i; score(); buzz.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); Quiz.sound('hit'); });
            const end = chosen => { over = true; timer.stop(); opts.reveal(chosen); buzz.forEach(b => b.disabled = true); c.acts([k === 3 ? 'Sang vòng 4' : 'Câu tiếp theo', () => { k++; ask(); }, true]); };
            const opts = Quiz.options(c, $('.q-answers'), item, i => {
              if (over) return;
              if (who < 0) { c.say('Bấm tên đội giành quyền trước đã.', 'bad'); return; }
              if (i === item.ans) { const v = 10 + Math.round(timer.left()); gain(who, Math.min(40, v)); Quiz.sound('ok'); c.say(`Đúng! +${Math.min(40, v)} điểm. ${item.why}`, 'good'); end(i); return; }
              Quiz.sound('no'); opts.hide(i); tried.add(who);
              if (buzz[who]) buzz[who].disabled = true;
              if (tried.size === names.length) { c.say(`Đáp án: ${item.opts[item.ans]}. ${item.why}`, 'bad'); end(i); }
              else { c.say(`${names[who]} trả lời sai, đội khác được giành quyền.`, 'bad'); who = -1; }
            });
            const timer = Quiz.clock(c, $('.q-clock'), 30, () => { c.say(`Hết giờ. Đáp án: ${item.opts[item.ans]}. ${item.why}`, 'bad'); end(-1); });
            c.acts();
          };
          ask();
        });
      }
      /* Vòng 4. */
      function last() {
        turn = 0;
        intro('Vòng 4 · Về đích', 'Mỗi đội chọn một câu 10, 20 hoặc 30 điểm. Đặt ngôi sao hi vọng: đúng được gấp đôi, sai bị trừ số điểm của câu.', () => {
          let k = 0;
          const rounds = names.length * (solo() ? 3 : 2);
          const ask = () => {
            if (k >= rounds) return over();
            turn = k % names.length;
            head('Vòng 4 · Về đích'); $('.q-clock').hidden = true; c.say('');
            c.task(`${solo() ? '' : names[turn] + ' · '}Lượt ${k + 1}/${rounds}: chọn gói câu hỏi.`);
            let star = false;
            $('.q-answers').innerHTML = `<div class="g-choices">${[10, 20, 30].map(v => `<button type="button" data-v="${v}">Câu ${v} điểm</button>`).join('')}</div><button type="button" class="q-star" aria-pressed="false">★ Ngôi sao hi vọng</button>`;
            const sb = $('.q-star'); sb.onclick = () => { star = !star; sb.setAttribute('aria-pressed', star); };
            c.acts();
            c.board.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
              const v = +b.dataset.v, item = deck(v / 10);
              $('.q-clock').hidden = false;
              $('.q-ask').innerHTML = (star ? '<span class="q-flag">★ Ngôi sao hi vọng</span> ' : '') + rich(item.q);
              const end = chosen => {
                timer.stop(); opts.reveal(chosen);
                const ok = chosen === item.ans, delta = ok ? v * (star ? 2 : 1) : star ? -v : 0;
                gain(turn, delta); Quiz.sound(ok ? 'win' : 'no');
                c.say(`${ok ? 'Chính xác!' : `Đáp án: ${item.opts[item.ans]}.`} ${delta > 0 ? '+' : ''}${delta} điểm. ${item.why}`, ok ? 'good' : 'bad');
                c.acts([k === rounds - 1 ? 'Công bố kết quả' : 'Lượt tiếp theo', () => { k++; ask(); }, true]);
              };
              const opts = Quiz.options(c, $('.q-answers'), item, end);
              const timer = Quiz.clock(c, $('.q-clock'), v + 10, () => end(-1));
            });
          };
          ask();
        });
      }

      function over() {
        const order = names.map((t, i) => [t, pts[i]]).sort((a, b) => b[1] - a[1]);
        Quiz.sound('win');
        /* Thang 100: so với mức điểm tốt của một đội (240). */
        c.end(order[0][1] / 2.4, solo() ? `Em đạt ${pts[0]} điểm qua bốn vòng.` : 'Bảng xếp hạng: ' + order.map(([t, v], i) => `${i + 1}) ${t} ${v} điểm`).join(' · '));
      }

      Quiz.teams(c, [[1, 'Một mình'], [2, '2 đội'], [3, '3 đội'], [4, '4 đội']], (n, list) => { names = list; pts = list.map(() => 0); c.hud(n > 1 ? { 'Đội': n } : { 'Điểm': 0 }); warm(); });
    }
  });
})();
