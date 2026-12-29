/* Tệp sinh tự động bởi i18n/build.mjs từ js/games/dau-truong.js – đừng sửa trực tiếp. */
/* Đấu trường kiến thức: bốn trò mượn luật của các sân chơi truyền hình quen thuộc.
   Tên gọi, hình vẽ, âm thanh đều tự làm; câu hỏi lấy từ ngân hàng Toán 7 trong bank.js. */
(() => {
  const { rich, shuffle, pick, rnd } = Games.u;
  const esc = Auth.esc;
  const dial = '<span class="q-clock" aria-label="Seconds left"></span>';

  /* ================= Triệu phú hình học ================= */
  const MONEY = [200, 400, 600, 1000, 2000, 3000, 6000, 10000, 14000, 22000, 30000, 40000, 60000, 85000, 150000];
  const vnd = v => v ? (v * 1000).toLocaleString('en-GB') : '0';

  Games.add({
    id: 'trieu-phu', group: 'show', name: 'Geometry millionaire', topic: 'Review of chapters III, IV, IX, X', lesson: 'c4-b13',
    desc: '15 questions from easy to hard, with safe levels and three lifelines.',
    how: 'Answer 15 questions of rising difficulty. Getting questions 5 and 10 right secures that prize level. A wrong answer drops you to the secured level; if unsure, stop. Three lifelines, one use each. Keys 1–4 to choose.',
    icon: '<g transform="translate(80 35)"><polygon points="-62,0 -46,-14 46,-14 62,0 46,14 -46,14" class="soft gline"/><polygon points="0,-30 26,0 0,30 -26,0" class="warm gline"/><text y="7" text-anchor="middle">15</text></g>',
    start(c) {
      const deck = Quiz.deck();
      let n = 0, helps = { half: true, call: true, poll: true }, item, opts, timer, state = 'idle';
      const reached = () => n >= 15 ? MONEY[14] : n >= 10 ? MONEY[9] : n >= 5 ? MONEY[4] : 0;
      c.board.innerHTML = `<div class="q-tp"><div class="q-main"><div class="q-row">${dial}<div class="q-helps" role="group" aria-label="Lifelines"></div></div>
        <div class="q-ask" aria-live="polite"></div><div class="q-answers"></div><div class="q-aid"></div></div><ol class="q-ladder" reversed></ol></div>`;
      const $ = s => c.board.querySelector(s);
      const ladder = () => $('.q-ladder').innerHTML = MONEY.map((v, i) => [v, i]).reverse().map(([v, i]) => `<li class="${i === n ? 'now' : i < n ? 'got' : ''}${i % 5 === 4 ? ' safe' : ''}"><i>${i + 1}</i> ${vnd(v)}</li>`).join('');
      const finish = (money, note) => {
        state = 'over';
        c.end(n * 100 / 15, `You answered ${n}/15 questions correctly and win a symbolic prize of ${vnd(money)} dong. ${note}`);
      };
      const helpBar = () => {
        const box = $('.q-helps');
        box.replaceChildren(...[['half', '50 : 50', fifty], ['call', 'Phone a friend', call], ['poll', 'Ask the class', poll]].map(([k, label, fn]) => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.disabled = !helps[k];
          b.onclick = () => { if (state !== 'ask') return; helps[k] = false; b.disabled = true; Quiz.sound('pick'); fn(); };
          return b;
        }), Quiz.muteButton());
      };
      const left = () => opts.list.map((b, i) => i).filter(i => !opts.list[i].disabled);
      const quit = () => c.acts(['Stop the game', () => { if (state === 'ask') { timer.stop(); finish(n ? MONEY[n - 1] : 0, 'You chose to stop at the right time.'); } }]);
      function fifty() {
        shuffle(left().filter(i => i !== item.ans)).slice(0, 2).forEach(i => opts.hide(i));
        if (opts.list.some(b => b.classList.contains('sel') && b.disabled)) { opts.list.forEach(b => b.classList.remove('sel')); c.say(''); quit(); }
      }
      function call() {
        const sure = Math.random() < [0.95, 0.8, 0.65][item.level - 1], g = sure ? item.ans : pick(left().filter(i => i !== item.ans));
        $('.q-aid').innerHTML = `<p class="q-call">Your friend says: “${item.level === 3 ? 'This one is hard; I guess' : 'I think'} it is option <strong>${'ABCD'[g]}</strong>.” You should still check it yourself.</p>`;
      }
      function poll() {
        const alive = left(), share = [0, 0, 0, 0];
        alive.forEach(i => share[i] = i === item.ans ? [62, 48, 36][item.level - 1] + rnd(0, 15) : rnd(4, 22));
        const total = share.reduce((a, b) => a + b, 0), pct = share.map(v => Math.round(v * 100 / total));
        $('.q-aid').innerHTML = `<div class="q-poll" role="img" aria-label="Poll result: ${pct.map((v, i) => 'ABCD'[i] + ' ' + v + '%').join(', ')}">${pct.map((v, i) => `<span><em style="height:${v * 0.7}px"></em><b>${v}%</b>${'ABCD'[i]}</span>`).join('')}</div>`;
      }
      function ask() {
        state = 'ask';
        const level = n < 5 ? 1 : n < 10 ? 2 : 3;
        item = deck(level); ladder(); helpBar(); $('.q-aid').innerHTML = ''; c.say('');
        c.hud({ 'Question': `${n + 1}/15`, 'Banked': vnd(n ? MONEY[n - 1] : 0) });
        c.task(`Question ${n + 1} – prize level ${vnd(MONEY[n])}`);
        $('.q-ask').innerHTML = rich(item.q);
        opts = Quiz.options(c, $('.q-answers'), item, choose);
        timer?.stop(); timer = Quiz.clock(c, $('.q-clock'), [30, 45, 90][level - 1], () => { state = 'wait'; opts.reveal(-1); Quiz.sound('no'); c.say(`Time is up. The correct answer is ${'ABCD'[item.ans]}. ${item.why}`, 'bad'); c.acts(['See results', () => finish(reached(), ''), true]); });
        quit();
      }
      /* Chọn rồi phải chốt, để còn kịp đổi ý. */
      function choose(i) {
        opts.list.forEach((b, k) => b.classList.toggle('sel', k === i)); Quiz.sound('pick');
        c.say(`You chose option ${'ABCD'[i]}. Final answer?`);
        c.acts(['Lock in', () => lock(i), true], ['Change', () => { opts.list[i].classList.remove('sel'); c.say(''); quit(); }]);
      }
      function lock(i) {
        if (state !== 'ask') return;
        state = 'wait'; timer.stop(); opts.lock(); c.acts();
        c.after(900, () => {
          opts.reveal(i);
          if (i !== item.ans) { Quiz.sound('no'); c.say(`Not correct. The answer is ${'ABCD'[item.ans]}. ${item.why}`, 'bad'); c.acts(['See results', () => finish(reached(), ''), true]); return; }
          n++; Quiz.sound(n % 5 ? 'ok' : 'win'); ladder();
          c.say(`Correct! ${item.why}`, 'good');
          if (n === 15) c.acts(['Claim the prize', () => finish(MONEY[14], 'You conquered all 15 questions!'), true]);
          else c.acts(['Next question', ask, true], ['Stop the game', () => finish(MONEY[n - 1], 'You chose to stop at the right time.')]);
        });
      }
      $('.q-tp').hidden = true;
      c.task('Read the rules, then press Start when ready. The clock starts at once.');
      c.acts(['Start', () => { c.begin(); $('.q-tp').hidden = false; ask(); }, true]);
    }
  });

  /* ================= Chuông vàng ================= */
  const BELL = '<path d="M-20 18h40c-6-6-6-12-6-20a14 14 0 0 0-28 0c0 8 0 14-6 20z" class="warm gline"/><circle cy="24" r="5" class="warm gline"/><circle cy="-19" r="3" class="gline"/>';

  Games.add({
    id: 'chuong-vang', group: 'show', name: 'Golden bell of geometry', topic: 'Whole class · chapters III, IV, IX, X', lesson: 'c9-b31',
    desc: '20 knock-out questions; survive the last one to ring the bell.',
    how: 'Solo: choose an option before time runs out; a wrong answer knocks you out, but you get one rescue. Class: project the question, students hold up boards, the teacher reveals the answer and taps the numbers of those who were wrong.',
    icon: `<g transform="translate(80 36)">${BELL}</g>`,
    start(c) {
      const deck = Quiz.deck(), TOTAL = 20, level = i => i < 8 ? 1 : i < 15 ? 2 : 3, secs = l => [15, 25, 45][l - 1];
      let n = 0, rescued = false, players = 0, out = new Set(), item, opts, timer;
      c.task('Choose how to play.');
      c.board.innerHTML = `<div class="g-setup"><div class="g-choices" role="group" aria-label="Mode"><button type="button" data-k="solo" aria-pressed="true">Solo</button><button type="button" data-k="class" aria-pressed="false">Whole class</button></div>
        <label class="q-size" hidden>Number of students <input type="number" min="2" max="60" value="30" inputmode="numeric"></label></div>`;
      let kind = 'solo';
      c.board.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { kind = b.dataset.k; c.board.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); c.board.querySelector('.q-size').hidden = kind === 'solo'; });
      c.acts(['Start', () => {
        c.begin();
        if (kind === 'class') players = Math.max(2, Math.min(60, Math.round(+c.board.querySelector('.q-size input').value || 30)));
        c.board.innerHTML = `<div class="q-cv"><div class="q-row">${dial}<div class="q-track" role="img" aria-label="Progress of 20 questions"></div><span class="q-mute"></span></div><div class="q-ask" aria-live="polite"></div><div class="q-answers"></div><div class="q-floor"></div></div>`;
        c.board.querySelector('.q-mute').append(Quiz.muteButton());
        ask();
      }, true]);
      const $ = s => c.board.querySelector(s);
      const alive = () => players - out.size;
      const track = () => $('.q-track').innerHTML = Array.from({ length: TOTAL }, (_, i) => `<i class="${i < n ? 'got' : i === n ? 'now' : ''}"></i>`).join('') + `<svg viewBox="-24 -24 48 54" aria-hidden="true">${BELL}</svg>`;
      const floor = () => {
        if (!players) return;
        $('.q-floor').innerHTML = `<p>Still on the floor: <strong>${alive()}</strong> students. Tap the number of anyone who answered wrongly (tap again to bring them back).</p><div class="q-seats">${Array.from({ length: players }, (_, i) => `<button type="button" data-s="${i + 1}" aria-pressed="${out.has(i + 1)}">${i + 1}</button>`).join('')}</div>`;
        $('.q-floor').querySelectorAll('button').forEach(b => b.onclick = () => { const s = +b.dataset.s; out.has(s) ? out.delete(s) : out.add(s); floor(); hud(); });
      };
      const hud = () => c.hud(players ? { 'Question': `${Math.min(n + 1, TOTAL)}/${TOTAL}`, 'Remaining': `${alive()}/${players}` } : { 'Question': `${Math.min(n + 1, TOTAL)}/${TOTAL}`, 'Rescue': rescued ? 'used' : '1 left' });
      const ring = () => {
        Quiz.sound('bell'); c.say('');
        c.board.innerHTML = `<div class="q-ring"><svg viewBox="-60 -40 120 96" role="img" aria-label="The golden bell is ringing"><g class="q-bell"><g transform="scale(1.6)">${BELL}</g></g></svg></div>`;
        c.task(players ? `Congratulations to the ${alive()} students who survived all ${TOTAL} questions!` : 'You rang the golden bell!');
        c.acts(['Ring again', () => Quiz.sound('bell')], ['See results', () => c.end(players ? 100 : rescued ? 90 : 100, players ? `Class: ${alive()}/${players} students still on the floor after ${TOTAL} questions.` : `Survived ${TOTAL} questions${rescued ? ' (with one rescue)' : ''}.`), true]);
      };
      function next() { n++; if (n >= TOTAL) ring(); else ask(); }
      function ask() {
        item = deck(level(n)); hud(); track(); floor(); c.say('');
        c.task(`Question number ${n + 1}`);
        $('.q-ask').innerHTML = rich(item.q);
        let chosen = -1, done = false;
        const judge = () => {
          if (done) return;
          done = true; timer.stop(); opts.reveal(chosen); c.acts();
          if (players) { Quiz.sound('ok'); c.say(`Answer: ${'ABCD'[item.ans]}. ${item.why}`, 'good'); c.acts([n === TOTAL - 1 ? 'Ring the bell' : 'Next question', () => { if (!alive()) c.end(n * 100 / TOTAL, `No one left on the floor at question ${n + 1}.`); else next(); }, true]); return; }
          if (chosen === item.ans) { Quiz.sound('ok'); c.say(`That is right! ${item.why}`, 'good'); c.acts([n === TOTAL - 1 ? 'Ring the bell' : 'Next question', next, true]); return; }
          Quiz.sound('no'); c.say(`${chosen < 0 ? 'Time is up.' : 'Not correct.'} The answer is ${'ABCD'[item.ans]}. ${item.why}`, 'bad');
          if (!rescued) c.acts(['Take the rescue and continue', () => { rescued = true; next(); }, true], ['Leave the floor', () => c.end(n * 100 / TOTAL, `You stopped at question ${n + 1}.`)]);
          else c.acts(['See results', () => c.end(n * 100 / TOTAL, `You stopped at question ${n + 1}.`), true]);
        };
        opts = Quiz.options(c, $('.q-answers'), item, i => {
          if (done) return;
          chosen = i; opts.list.forEach((b, k) => b.classList.toggle('sel', k === i)); Quiz.sound('pick');
          c.say(players ? '' : `You are choosing ${'ABCD'[i]}. You can change until time is up.`);
        });
        timer?.stop(); timer = Quiz.clock(c, $('.q-clock'), secs(level(n)), judge);
        c.acts([players ? 'Reveal answer' : 'Lock in', () => { if (!players && chosen < 0) c.say('Choose an option first.', 'bad'); else judge(); }, true]);
      }
    }
  });

  /* ================= Nhanh như chớp ================= */
  Games.add({
    id: 'nhanh-chop', group: 'show', name: 'Lightning geometry', topic: 'Quick recall of formulas and theorems', lesson: 'c3-b8',
    desc: '60 seconds of True – False, with bonus points for streaks.',
    how: 'In 60 seconds decide whether each statement is True or False. Left arrow is True, right arrow is False. Consecutive correct answers earn extra; a wrong answer ends the streak.',
    icon: '<path d="M88 6 60 40h18L68 64l36-40H84l14-18z" class="warm gline"/>',
    start(c) {
      const deck = Quiz.deck();
      let score = 0, streak = 0, right = 0, total = 0, item, shown, truth, busy = true, seen = [], timer;
      c.board.innerHTML = `<div class="q-fast"><div class="q-row">${dial}<span class="q-streak"></span><span class="q-mute"></span></div><div class="q-ask" aria-live="polite"></div>
        <div class="q-tf"><button type="button" class="yes">True <small>←</small></button><button type="button" class="nope">False <small>→</small></button></div></div>`;
      const $ = s => c.board.querySelector(s);
      $('.q-mute').append(Quiz.muteButton());
      const paint = () => { c.hud({ 'Score': score, 'Correct': `${right}/${total}` }); $('.q-streak').textContent = streak > 1 ? `Streak of ${streak} correct` : ''; };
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
        if (ok) { right++; streak++; score += 6 + Math.min(streak - 1, 4); Quiz.sound('ok'); c.say('Correct!', 'good'); }
        else { streak = 0; Quiz.sound('no'); c.say(`Wrong. It should be: ${item.q} ${item.opts[item.ans]}`, 'bad'); seen.push(`${item.q} → ${item.opts[item.ans]}`); }
        paint();
        if (score >= 100) return over();
        c.after(ok ? 260 : 1500, next);
      };
      const over = () => {
        busy = true; timer.stop();
        c.end(score, `Correct ${right}/${total} questions.${seen.length ? ' Review: ' + seen.slice(-3).join(' · ') : ''}`);
      };
      $('.yes').onclick = () => answer(true); $('.nope').onclick = () => answer(false);
      c.task('Get ready…'); c.say('');
      c.acts(['Start', () => {
        c.begin(); c.acts(); c.task('Is this statement true or false?');
        c.on(window, 'keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); answer(true); } if (e.key === 'ArrowRight') { e.preventDefault(); answer(false); } });
        timer = Quiz.clock(c, $('.q-clock'), 60, over);
        next();
      }, true]);
      paint();
    }
  });

  /* ================= Đỉnh Ô-lim-pi-a ================= */
  Games.add({
    id: 'leo-dinh', group: 'show', name: 'Climb Mount Olympia', topic: 'Four-round team contest', lesson: 'c10-b36',
    desc: 'Warm-up, Crossword, Speed, and Finish with a star of hope.',
    how: 'Play solo or 2–4 teams on one device. Warm-up: each team answers for 45 seconds. Crossword: solve rows to uncover the keyword. Speed: the sooner you answer, the more points. Finish: choose a 10, 20 or 30 point question; with the star of hope a right answer doubles and a wrong one loses points.',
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
      const gain = (i, v) => { pts[i] = Math.max(0, pts[i] + v); score(); c.hud(solo() ? { 'Score': pts[0] } : { 'Turn': esc(names[turn]) }); };
      const intro = (title, text, go) => { head(title); $('.q-clock').hidden = true; c.task(text); c.say(''); c.acts(['Play', () => { $('.q-clock').hidden = false; go(); }, true]); };

      /* Vòng 1. */
      function warm() {
        turn = 0;
        intro('Round 1 · Warm-up', '45 seconds per team, up to 6 questions in a row, 10 points each.', function run() {
          head('Round 1 · Warm-up'); c.say('');
          let k = 0, over = false, opts, item;
          const end = () => {
            if (over) return; over = true; timer.stop(); opts?.lock();
            c.say(`Time is over for ${names[turn]}.`);
            const last = turn === names.length - 1;
            c.acts([last ? 'Go to round 2' : 'Next team', () => { if (last) obstacle(); else { turn++; run(); } }, true]);
          };
          const timer = Quiz.clock(c, $('.q-clock'), 45, end);
          const ask = () => {
            if (over) return;
            if (k >= 6) return end();
            item = deck(k < 4 ? 1 : 2); c.task(`${solo() ? '' : names[turn] + ' · '}Question ${k + 1}/6`); c.acts();
            $('.q-ask').innerHTML = rich(item.q);
            opts = Quiz.options(c, $('.q-answers'), item, i => {
              opts.reveal(i); const ok = i === item.ans; Quiz.sound(ok ? 'ok' : 'no'); if (ok) gain(turn, 10);
              c.say(ok ? 'Correct!' : `Wrong. Answer: ${item.opts[item.ans]}.`, ok ? 'good' : 'bad');
              k++; c.after(ok ? 600 : 1300, ask);
            });
          };
          ask();
        });
      }

      /* Vòng 2: từ khoá và các hàng ngang. */
      /* [đáp án hàng ngang, vị trí chữ nằm ở cột từ khoá, gợi ý] – các chữ ở cột đó ghép thành từ khoá. */
      const KEYS = [
        { key: 'TRIANGLE', say: 'TRIANGLE', hint: 'A shape with three sides and three angles.', rows: [
          ['ALTITUDE', 2, 'The perpendicular from a vertex to the line of the opposite side.'], ['PRISM', 1, 'A solid with two congruent parallel bases and rectangular sides.'],
          ['MEDIAN', 3, 'A segment from a vertex to the midpoint of the opposite side.'], ['VERTICAL', 6, 'Opposite angles made by two crossing lines are called … angles.'],
          ['CONGRUENT', 2, 'Two triangles that fit exactly on each other are …'], ['RIGHT', 2, 'An angle of 90° is a … angle.'],
          ['PARALLEL', 4, 'Two lines in a plane that never meet are …'], ['VERTEX', 1, 'A cuboid has eight of these (singular).'] ] },
        { key: 'PARALLEL', say: 'PARALLEL', hint: 'Lines that never meet.', rows: [
          ['APEX', 1, 'The top vertex of an isosceles triangle.'], ['BASE', 1, 'The side opposite the apex of an isosceles triangle.'],
          ['CENTROID', 4, 'The point where the three medians meet.'], ['AREA', 3, 'It is measured in square centimetres.'],
          ['SOLID', 2, 'A cube or a prism is a …'], ['ANGLE', 3, 'Two rays from one point form an …'],
          ['DEGREE', 1, 'The unit used to measure angles (singular).'], ['LEG', 0, 'A side of a right triangle next to the right angle.'] ] },
        { key: 'MEDIAN', say: 'MEDIAN', hint: 'A segment from a vertex to the middle of the opposite side.', rows: [
          ['MIDPOINT', 0, 'It splits a segment into two equal parts.'], ['THEOREM', 2, 'A statement that has been proved.'],
          ['ADJACENT', 1, 'Angles that share a side and do not overlap are …'], ['SIDE', 1, 'A triangle has three of these (singular).'],
          ['DIAGONAL', 2, 'A cuboid has four of these joining opposite vertices (singular).'], ['NET', 0, 'The flat pattern that folds into a box.'] ] }
      ];
      const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').replace(/[^a-z]/gi, '').toUpperCase();
      function obstacle() {
        turn = 0;
        intro('Round 2 · Crossword', 'Type the answer to each row; a right row earns 10 points. The highlighted column spells the keyword; guess it early for more points.', () => {
          const set = pick(KEYS), open = set.rows.map(() => 0);
          let r = 0, solved = false;
          head('Round 2 · Crossword'); $('.q-clock').hidden = true;
          const before = Math.max(...set.rows.map(x => x[1])), cols = before + Math.max(...set.rows.map(x => x[0].length - x[1]));
          const grid = () => `<ol class="q-cross" aria-label="Rows of the crossword; the highlighted column is the keyword" style="--cols:${cols}">${set.rows.map(([a, at], i) => `<li class="${i === r && !solved ? 'now' : ''}">${[...a].map((ch, k) => `<i class="${k === at ? 'key' : ''}"${k ? '' : ` style="grid-column-start:${before - at + 1}"`}>${open[i] ? ch : ''}</i>`).join('')}</li>`).join('')}</ol>`;
          const done = () => { solved = true; open.fill(1); $('.q-ask').innerHTML = grid(); $('.q-answers').innerHTML = `<p class="q-key">Keyword: <strong>${set.say}</strong></p>`; c.task(`${set.say}: ${set.hint}`); c.acts(['Go to round 3', speed, true]); };
          const row = () => {
            if (solved) return;
            if (r >= set.rows.length) return done();
            turn = r % names.length; score();
            const [a, , clue] = set.rows[r];
            c.task(`${solo() ? '' : names[turn] + ' · '}Row ${r + 1}: ${clue} (${a.length} letters)`);
            $('.q-ask').innerHTML = grid();
            $('.q-answers').innerHTML = `<form class="q-type"><label>Row answer <input name="row" autocomplete="off"></label><button class="main">Answer</button></form>
              <form class="q-type q-guess"><label>Guess the keyword (wrong: −10 points) <input name="key" autocomplete="off"></label>${solo() ? '' : `<select name="who" aria-label="Guessing team">${names.map((t, i) => `<option value="${i}">${esc(t)}</option>`).join('')}</select>`}<button>Guess</button></form>`;
            const [f1, f2] = c.board.querySelectorAll('.q-type');
            f1.row.focus();
            f1.onsubmit = e => {
              e.preventDefault();
              if (!f1.row.value.trim()) return;
              const ok = plain(f1.row.value) === plain(a);
              open[r] = 1; if (ok) gain(turn, 10); Quiz.sound(ok ? 'ok' : 'no');
              c.say(ok ? 'Row solved!' : `Not correct. This row is “${a}”.`, ok ? 'good' : 'bad');
              r++; row();
            };
            f2.onsubmit = e => {
              e.preventDefault();
              if (!f2.key.value.trim()) return;
              const who = f2.who ? +f2.who.value : 0;
              if (plain(f2.key.value) === plain(set.key)) { turn = who; gain(who, Math.max(10, 50 - r * 5)); Quiz.sound('win'); c.say(`${solo() ? 'Me' : names[who]} solved the crossword!`, 'good'); done(); }
              else { gain(who, -10); Quiz.sound('no'); c.say('Not the keyword yet.', 'bad'); f2.key.value = ''; }
            };
          };
          c.acts(); row();
        });
      }

      /* Vòng 3. */
      function speed() {
        turn = 0;
        intro('Round 3 · Speed', 'Four questions, 30 seconds each. The sooner you answer, the more points: up to 40, at least 10. In team play press your team button to buzz in.', () => {
          let k = 0;
          const ask = () => {
            if (k >= 4) return last();
            head('Round 3 · Speed', solo() ? '' : `<div class="q-buzz" role="group" aria-label="Buzz in">${names.map((t, i) => `<button type="button" class="t${i}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>`);
            const item = deck(k < 2 ? 2 : 3); let who = solo() ? 0 : -1, over = false;
            c.task(`Question ${k + 1}/4${solo() ? '' : ': the team with an answer presses its name, then chooses'}`); c.say('');
            $('.q-ask').innerHTML = rich(item.q);
            const buzz = [...c.board.querySelectorAll('.q-buzz button')];
            const tried = new Set();
            buzz.forEach((b, i) => b.onclick = () => { if (over || tried.has(i)) return; who = i; turn = i; score(); buzz.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); Quiz.sound('hit'); });
            const end = chosen => { over = true; timer.stop(); opts.reveal(chosen); buzz.forEach(b => b.disabled = true); c.acts([k === 3 ? 'Go to round 4' : 'Next question', () => { k++; ask(); }, true]); };
            const opts = Quiz.options(c, $('.q-answers'), item, i => {
              if (over) return;
              if (who < 0) { c.say('Press your team name to buzz in first.', 'bad'); return; }
              if (i === item.ans) { const v = 10 + Math.round(timer.left()); gain(who, Math.min(40, v)); Quiz.sound('ok'); c.say(`Correct! +${Math.min(40, v)} points. ${item.why}`, 'good'); end(i); return; }
              Quiz.sound('no'); opts.hide(i); tried.add(who);
              if (buzz[who]) buzz[who].disabled = true;
              if (tried.size === names.length) { c.say(`Answer: ${item.opts[item.ans]}. ${item.why}`, 'bad'); end(i); }
              else { c.say(`${names[who]} answered wrongly; other teams may buzz in.`, 'bad'); who = -1; }
            });
            const timer = Quiz.clock(c, $('.q-clock'), 30, () => { c.say(`Time is up. Answer: ${item.opts[item.ans]}. ${item.why}`, 'bad'); end(-1); });
            c.acts();
          };
          ask();
        });
      }
      /* Vòng 4. */
      function last() {
        turn = 0;
        intro('Round 4 · Finish', 'Each team picks a 10, 20 or 30 point question. With the star of hope a right answer counts double, a wrong one loses the points.', () => {
          let k = 0;
          const rounds = names.length * (solo() ? 3 : 2);
          const ask = () => {
            if (k >= rounds) return over();
            turn = k % names.length;
            head('Round 4 · Finish'); $('.q-clock').hidden = true; c.say('');
            c.task(`${solo() ? '' : names[turn] + ' · '}Turn ${k + 1}/${rounds}: choose a question pack.`);
            let star = false;
            $('.q-answers').innerHTML = `<div class="g-choices">${[10, 20, 30].map(v => `<button type="button" data-v="${v}">${v}-point question</button>`).join('')}</div><button type="button" class="q-star" aria-pressed="false">★ Star of hope</button>`;
            const sb = $('.q-star'); sb.onclick = () => { star = !star; sb.setAttribute('aria-pressed', star); };
            c.acts();
            c.board.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
              const v = +b.dataset.v, item = deck(v / 10);
              $('.q-clock').hidden = false;
              $('.q-ask').innerHTML = (star ? '<span class="q-flag">★ Star of hope</span> ' : '') + rich(item.q);
              const end = chosen => {
                timer.stop(); opts.reveal(chosen);
                const ok = chosen === item.ans, delta = ok ? v * (star ? 2 : 1) : star ? -v : 0;
                gain(turn, delta); Quiz.sound(ok ? 'win' : 'no');
                c.say(`${ok ? 'Correct!' : `Answer: ${item.opts[item.ans]}.`} ${delta > 0 ? '+' : ''}${delta} points. ${item.why}`, ok ? 'good' : 'bad');
                c.acts([k === rounds - 1 ? 'Show the results' : 'Next turn', () => { k++; ask(); }, true]);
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
        c.end(order[0][1] / 2.4, solo() ? `You scored ${pts[0]} points over four rounds.` : 'Ranking: ' + order.map(([t, v], i) => `${i + 1}) ${t} ${v} points`).join(' · '));
      }

      Quiz.teams(c, [[1, 'Solo'], [2, '2 teams'], [3, '3 teams'], [4, '4 teams']], (n, list) => { names = list; pts = list.map(() => 0); c.hud(n > 1 ? { 'Team': n } : { 'Score': 0 }); warm(); });
    }
  });
})();
