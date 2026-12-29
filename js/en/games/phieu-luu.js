/* Tệp sinh tự động bởi i18n/build.mjs từ js/games/phieu-luu.js – đừng sửa trực tiếp. */
/* Đường đua và phiêu lưu: ba trò có nhân vật. Hình đều tự vẽ bằng SVG, câu hỏi lấy từ bank.js. */
(() => {
  const { rich } = Games.u;
  const esc = Auth.esc;
  const dial = '<span class="q-clock" aria-label="Seconds left"></span>';
  const panel = (scene, tools = 'Help') => `<div class="q-adv">${scene}<div class="q-row">${dial}<span class="q-tools" role="group" aria-label="${tools}"></span><span class="q-mute"></span></div><div class="q-ask" aria-live="polite"></div><div class="q-answers"></div></div>`;
  /* Hàng nút bảo bối: [khoá, tên, hàm]; số còn lại lấy từ kho. */
  const toolBar = (box, stock, items) => box.replaceChildren(...items.map(([k, label, fn]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = `${label} (${stock[k]})`; b.disabled = !stock[k];
    b.onclick = () => { if (stock[k] && fn() !== false) { stock[k]--; Quiz.sound('pick'); b.textContent = `${label} (${stock[k]})`; b.disabled = !stock[k]; } };
    return b;
  }));
  const dropTwo = (opts, item) => Games.u.shuffle(opts.list.map((b, i) => i).filter(i => i !== item.ans && !opts.list[i].disabled)).slice(0, 2).forEach(i => opts.hide(i));

  /* ================= Đường đua xanh ================= */
  const CAPS = ['#d6342a', '#5b2fc4', '#0e7c86', '#b86e00'];
  const GOAL = 10, X0 = 62, STEP = 53, LANE = 58;
  const at = (v, i) => `translate(${X0 + Math.min(GOAL, v) * STEP}px,${46 + i * LANE}px)`;
  const swimmer = color => `<path class="q-wake" d="M-52 4q6-5 12 0t12 0M-56 14q6-5 12 0t12 0"/><ellipse cx="-4" cy="6" rx="17" ry="7" fill="${color}" stroke="#25104f" stroke-width="1.5"/><g class="q-arms"><path d="M-4 4q-2-17 14-13"/><path d="M-6 8q-14 4-8 13"/></g><circle cx="14" cy="3" r="9" fill="#f6c89f" stroke="#25104f" stroke-width="1.5"/><path d="M5 2a9 9 0 0 1 18 0z" fill="${color}" stroke="#25104f" stroke-width="1.5"/><circle cx="18" cy="6" r="1.6" fill="#25104f"/>`;
  const pool = names => {
    const H = names.length * LANE + 14, end = X0 + GOAL * STEP + 26;
    return `<svg class="g-svg q-scene" style="--ar:${(640 / H).toFixed(3)}" viewBox="0 0 640 ${H}" role="img" aria-label="Swimming pool with ${names.length} lanes, finish at 100 metres"><rect width="640" height="${H}" fill="#7fcdee"/>
      ${names.map((_, i) => i ? `<line x1="0" x2="640" y1="${8 + i * LANE}" y2="${8 + i * LANE}" class="q-rope"/>` : '').join('')}
      ${Array.from({ length: names.length * LANE / 10 | 0 }, (_, i) => `<rect x="${end + (i % 2) * 6}" y="${8 + i * 10}" width="6" height="10" fill="#25104f"/>`).join('')}
      ${names.map((n, i) => `<g class="q-racer" style="transform:${at(0, i)}">${swimmer(CAPS[i])}</g><text x="8" y="${19 + i * LANE}" class="q-lane">${esc(n)}</text>`).join('')}</svg>`;
  };

  Games.add({
    id: 'duong-dua', group: 'quest', name: 'Swimming race', topic: 'Team swim race · review', lesson: 'c4-b13',
    desc: 'Answer correctly to swim to the finish; fast answers give a burst.',
    how: 'Play solo (against two computer swimmers) or 2–4 teams in turns. Correct: swim 10 m; correct in the first half of the time: 15 m burst. Wrong or time out: stay put. First to 100 m wins. Keys 1–4 to choose.',
    icon: '<rect x="8" y="10" width="144" height="50" rx="6" fill="#7fcdee"/><line x1="8" x2="152" y1="35" y2="35" class="q-rope"/><circle cx="96" cy="23" r="7" class="warm gline"/><circle cx="62" cy="48" r="7" class="paper gline"/><path d="M52 24q10-10 20 0t16 0M20 49q8-8 16 0t14 0" class="gline" fill="none"/>',
    start(c) {
      const deck = Quiz.deck();
      Quiz.teams(c, [[1, 'Solo'], [2, '2 teams'], [3, '3 teams'], [4, '4 teams']], (n, list) => race(list, n === 1));
      function race(names, solo) {
        const all = solo ? ['Me', 'Dolphin (computer)', 'Otter (computer)'] : names, pos = all.map(() => 0);
        let turn = 0, round = 1, asked = 0;
        c.board.innerHTML = panel(pool(all));
        const $ = s => c.board.querySelector(s);
        $('.q-tools').remove(); $('.q-mute').append(Quiz.muteButton());
        const swim = i => {
          const g = c.board.querySelectorAll('.q-racer')[i];
          g.style.transform = at(pos[i], i); g.classList.add('swim'); c.after(1100, () => g.classList.remove('swim'));
        };
        const finish = () => {
          Quiz.sound('win');
          const rank = all.map((t, i) => [t, pos[i]]).sort((a, b) => b[1] - a[1]), best = rank[0][1], mine = pos[0] >= best;
          const tied = rank.filter(x => x[1] === best).map(x => x[0]);
          const head = solo ? (mine ? 'You finished first!' : `${rank[0][0]} finished first.`) : `${tied.join(' and ')} finished first!`;
          c.end(solo ? (mine ? 100 : pos[0] * 9) : best * 10, `${head} ${rank.map(([t, v]) => `${t}: ${Math.min(100, v * 10)} m`).join(' · ')}`);
        };
        function ask() {
          const level = round <= 4 ? 1 : round <= 8 ? 2 : 3, time = [20, 35, 60][level - 1], item = deck(level), who = solo ? 0 : turn;
          asked++;
          c.hud(solo ? { 'Turn': round, 'You have swum': `${Math.min(100, pos[0] * 10)} m` } : { 'Round': round, 'Turn': esc(names[turn]) });
          c.task(solo ? `Question number ${asked}` : `${names[turn]}: question number ${asked}`); c.say('');
          $('.q-ask').innerHTML = rich(item.q);
          let done = false;
          const judge = chosen => {
            if (done) return;
            done = true;
            const ok = chosen === item.ans, burst = ok && timer.left() >= time / 2;
            timer.stop(); opts.reveal(chosen); Quiz.sound(ok ? 'ok' : 'no');
            if (ok) { pos[who] += burst ? 1.5 : 1; swim(who); }
            if (solo) [0.62, 0.5].forEach((p, k) => { const r = Math.random(); if (r < p) { pos[k + 1] += r < 0.12 ? 1.5 : 1; swim(k + 1); } });
            c.say(`${ok ? (burst ? 'Correct and fast! A 15 m burst.' : 'Correct! Swim 10 m.') : `${chosen < 0 ? 'Time is up.' : 'Not correct.'} Answer: ${item.opts[item.ans]}.`} ${item.why}`, ok ? 'good' : 'bad');
            /* Chỉ công bố khi hết vòng, để đội nào cũng được bơi số lượt như nhau. */
            const last = solo || turn === names.length - 1, over = last && (pos.some(v => v >= GOAL) || round >= 15);
            c.acts([over ? 'See results' : 'Next turn', () => { if (over) return finish(); if (last) { round++; turn = 0; } else turn++; ask(); }, true]);
          };
          const opts = Quiz.options(c, $('.q-answers'), item, judge);
          const timer = Quiz.clock(c, $('.q-clock'), time, () => judge(-1));
          c.acts();
        }
        ask();
      }
    }
  });

  /* ================= Tôn Ngộ Không ================= */
  const K = 'stroke="#25104f" stroke-width="2" stroke-linejoin="round"';
  const MONKEY = `<path d="M-18 26q-34 4-30-24q3-15 17-9" fill="none" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round"/>
    <path d="M-10 36l-7 22M8 36l8 22" stroke="#8a4b1f" stroke-width="9" stroke-linecap="round"/><path d="M-20 0h36l5 30h-46z" fill="#f2b01e" ${K}/><path d="M-24 26h44l4 14h-52z" fill="#e57a1a" ${K}/><path d="M-14 28l-3 10M0 28v10M12 28l3 10" stroke="#25104f" stroke-width="2.5"/>
    <circle cx="-26" cy="-22" r="8" fill="#8a4b1f" ${K}/><circle cx="22" cy="-22" r="8" fill="#8a4b1f" ${K}/><circle cx="-2" cy="-22" r="24" fill="#8a4b1f" ${K}/>
    <path d="M-2-31c-13-9-24 6-15 17q5 14 15 14t15-14c9-11-2-26-15-17z" fill="#f6c89f"/><circle cx="-9" cy="-23" r="3.4" fill="#25104f"/><circle cx="7" cy="-23" r="3.4" fill="#25104f"/><path d="M-8-8q7 5 14 0" fill="none" stroke="#25104f" stroke-width="2" stroke-linecap="round"/>
    <path d="M-25-33q23-13 46 0" fill="none" stroke="#ffd21f" stroke-width="6" stroke-linecap="round"/><path d="M-4-40q-10-12-1-13q6 1 3 8q3-9 9-7q7 4-5 12" fill="none" stroke="#ffd21f" stroke-width="3"/>
    <path d="M-18 0q16 13 32 0l14 14-16-2z" fill="#d6342a" ${K}/><path d="M16 26L62-44" stroke="#ffc12e" stroke-width="7" stroke-linecap="round"/><path d="M16 26l7-11M55-33l7-11" stroke="#d6342a" stroke-width="8" stroke-linecap="round"/><circle cx="27" cy="9" r="7" fill="#f6c89f" ${K}/>`;
  const eyes = (x, y, iris = '#25104f') => [-x, x].map(v => `<circle cx="${v}" cy="${y}" r="6" fill="#fff" ${K}/><circle cx="${v - 2}" cy="${y + 1}" r="3" fill="${iris}"/>`).join('');
  const FOES = [
    ['Tiger Vanguard', 2, `<circle cx="-28" cy="-28" r="12" fill="#ef8a17" ${K}/><circle cx="28" cy="-28" r="12" fill="#ef8a17" ${K}/><circle r="38" fill="#ef8a17" ${K}/><path d="M0-38v16M-14-35l5 13M14-35l-5 13M-38-4h14M38-4h-14" stroke="#25104f" stroke-width="4" stroke-linecap="round"/><ellipse cy="16" rx="21" ry="15" fill="#fff3dd" ${K}/>${eyes(14, -8)}<path d="M-6 8h12l-6 7z" fill="#25104f"/><path d="M-12 22q12 8 24 0M-8 24l3 9 4-7M8 24l-3 9-4-7" fill="#fff" ${K}/>`],
    ['Spider Spirit', 2, `<g fill="none" stroke="#4b2a8a" stroke-width="5" stroke-linecap="round"><path d="M-24-12l-28-20-8 16M-28 4l-34-4-4 20M-24 18l-28 14 2 18M-14 26l-12 24M24-12l28-20 8 16M28 4l34-4 4 20M24 18l28 14-2 18M14 26l12 24"/></g><circle r="32" fill="#7b4fc9" ${K}/>${eyes(12, -6, '#c22d24')}<circle cx="-22" cy="-18" r="4" fill="#ffd21f"/><circle cx="22" cy="-18" r="4" fill="#ffd21f"/><path d="M-12 14q12 10 24 0" fill="none" ${K}/>`],
    ['White Bone Spirit', 3, `<path d="M-36 44q-14-90 36-88t36 88q-10-12-18 0q-9-12-18 0q-9-12-18 0q-8-12-18 0z" fill="#eef2f7" ${K}/><path d="M-32-20q8-30 32-26t32 26q-18-14-30-8q-16-6-34 8z" fill="#5d6b85" ${K}/>${eyes(12, -6, '#0e7c86')}<path d="M-12 16l6-5 6 5 6-5 6 5" fill="none" ${K}/>`],
    ['Red Boy', 3, `<path d="M-30-18q-10-30 6-34q0 16 10 16q-2-24 14-30q-2 20 12 24q8-4 8-14q14 16 4 38z" fill="#f2541b" ${K}/><circle cy="6" r="30" fill="#f6c89f" ${K}/><path d="M-20-8l14 5M20-8l-14 5" stroke="#25104f" stroke-width="3.5" stroke-linecap="round"/>${eyes(11, 4)}<path d="M-10 20q10-6 20 0" fill="none" ${K}/><circle cy="-10" r="4" fill="#c22d24"/><path d="M-26 34q26 16 52 0l-6 16h-40z" fill="#c22d24" ${K}/>`],
    ['Bull Demon King', 4, `<path d="M-26-22q-36 0-34-36q12 22 40 16M26-22q36 0 34-36q-12 22-40 16" fill="#f4e6c8" ${K}/><path d="M-32-24h64l-8 52q-24 26-48 0z" fill="#6b3a22" ${K}/><ellipse cy="28" rx="24" ry="17" fill="#c89a7a" ${K}/>${eyes(14, -6, '#c22d24')}<path d="M-24-18l18 7M24-18l-18 7" stroke="#25104f" stroke-width="4" stroke-linecap="round"/><circle cx="-9" cy="26" r="3.5" fill="#25104f"/><circle cx="9" cy="26" r="3.5" fill="#25104f"/><path d="M-9 33q9 14 18 0" fill="none" stroke="#ffd21f" stroke-width="4"/>`]
  ];
  const journey = `<svg class="g-svg q-scene" style="--ar:2.56" viewBox="0 0 640 250" role="img" aria-label="The Monkey King faces a monster on the road to the scriptures">
    <rect width="640" height="250" fill="#bfe3ff"/><path d="M0 190L90 78l70 90 80-108 90 120 80-84 74 82 76-100 80 96v76H0z" fill="#9c8fd4"/><path d="M0 188q160-22 320 0t320 0v62H0z" fill="#86bd62"/>
    <g class="q-map"></g><g transform="translate(130 144)"><g class="q-hero">${MONKEY}</g></g><g transform="translate(500 138)"><g class="q-foe-in"></g></g>
    <g class="q-hp"></g><text x="130" y="232" class="gbig">Monkey King</text><text x="500" y="232" class="gbig q-foe-name"></text></svg>`;

  Games.add({
    id: 'ngo-khong', group: 'quest', name: 'The Monkey King\'s journey', topic: 'Five trials · review', lesson: 'c9-b31',
    desc: 'Beat five monsters with right answers to reach the West.',
    how: 'Each right answer is a strike of the magic staff and takes one bar of the monster\'s strength. Wrong or time out costs a heart; 4 hearts. Magic: Fire eyes removes two wrong options, Somersault cloud skips the question, Clone blocks one mistake. Keys 1–4 to choose.',
    icon: `<rect x="4" y="4" width="152" height="62" rx="8" fill="#bfe3ff"/><g transform="translate(72 42) scale(.55)">${MONKEY}</g>`,
    start(c) {
      const deck = Quiz.deck(), total = FOES.reduce((s, f) => s + f[1], 0), stock = { eye: 2, cloud: 2, clone: 1 };
      let foe = 0, hp = FOES[0][1], hearts = 4, hits = 0, shield = false, item, opts, timer, open = false;
      c.board.innerHTML = panel(journey, 'Magic');
      const $ = s => c.board.querySelector(s);
      $('.q-mute').append(Quiz.muteButton());
      const draw = () => {
        const [name, max, art] = FOES[foe];
        if ($('.q-foe-in').dataset.foe !== name) { $('.q-foe-in').innerHTML = art; $('.q-foe-in').dataset.foe = name; }
        $('.q-foe-name').textContent = name;
        $('.q-hp').innerHTML = Array.from({ length: max }, (_, i) => `<rect x="${500 - max * 13 + i * 26}" y="60" width="22" height="10" rx="3" fill="${i < hp ? '#d6342a' : '#fff'}" ${K}/>`).join('');
        $('.q-map').innerHTML = `<path d="M180 24H460" stroke="#25104f" stroke-width="3" stroke-dasharray="6 6"/>` + FOES.map((_, i) => `<circle cx="${180 + i * 56}" cy="24" r="10" fill="${i < foe ? '#ffd21f' : i === foe ? '#d6342a' : '#fff'}" ${K}/>`).join('') + `<path d="M448 30v-16h-6l18-12 18 12h-6v16z" fill="#ffd21f" ${K}/><text x="545" y="22">The West</text>`;
        c.hud({ Tim: '♥'.repeat(hearts) + '♡'.repeat(4 - hearts), 'Trial': `${foe + 1}/5` });
      };
      const act = (sel, cls) => { const g = $(sel); g.classList.remove('attack', 'hurt'); void g.getBoundingClientRect(); g.classList.add(cls); };
      toolBar($('.q-tools'), stock, [
        ['eye', 'Fire eyes', () => { if (!open) return false; dropTwo(opts, item); }],
        ['cloud', 'Somersault cloud', () => { if (!open) return false; open = false; timer.stop(); c.after(0, ask); }],
        ['clone', 'Clone', () => { if (!open || shield) return false; shield = true; c.say('Cloned: your next mistake costs no heart.', 'good'); }]
      ]);
      function judge(chosen) {
        if (!open) return;
        open = false; timer.stop(); opts.reveal(chosen); c.acts();
        if (chosen === item.ans) {
          hp--; hits++; act('.q-hero', 'attack'); c.after(300, () => { act('.q-foe-in', 'hurt'); Quiz.sound('hit'); });
          draw(); c.say(`A hit with the magic staff! ${item.why}`, 'good');
        } else {
          const saved = shield; shield = false;
          if (!saved) hearts--;
          act('.q-foe-in', 'attack'); Quiz.sound('no'); draw();
          c.say(`${chosen < 0 ? 'Time is up.' : 'Not correct.'} Answer: ${item.opts[item.ans]}. ${item.why} ${saved ? 'The clone took the blow.' : ''}`, 'bad');
        }
        if (!hearts) return void c.acts(['See results', () => c.end(hits * 90 / total, `You stopped at trial ${foe + 1}: ${FOES[foe][0]}.`), true]);
        if (hp) return void c.acts(['Strike again', ask, true]);
        Quiz.sound('win');
        if (foe === FOES.length - 1) return void c.acts(['To the West', () => c.end(90 + hearts * 2.5, `You passed all five trials with ${hearts} hearts left. The pilgrims have the scriptures!`), true]);
        c.say(`${FOES[foe][0]} is defeated! ${item.why}`, 'good');
        c.acts(['Move on', () => { foe++; hp = FOES[foe][1]; ask(); }, true]);
      }
      function intro() {
        draw(); $('.q-row').hidden = true;
        c.task('Read the rules, then press Start when ready. The clock starts at once.');
        c.acts(['Start', () => { c.begin(); $('.q-row').hidden = false; ask(); }, true]);
      }
      function ask() {
        const level = foe < 2 ? 1 : foe < 4 ? 2 : 3;
        item = deck(level); draw(); c.say(''); c.acts();
        c.task(`${FOES[foe][0]} blocks the way and asks:`);
        $('.q-ask').innerHTML = rich(item.q);
        opts = Quiz.options(c, $('.q-answers'), item, judge);
        timer = Quiz.clock(c, $('.q-clock'), [30, 45, 90][level - 1], () => judge(-1));
        open = true;
      }
      intro();
    }
  });

  /* ================= Rô-bốt Bíp ================= */
  const ROBOT = `<path d="M0-62v-16" ${K}/><circle cy="-82" r="6" fill="#ffd21f" ${K}/><rect x="-34" y="-62" width="68" height="50" rx="12" fill="#2bb3a3" ${K}/><rect x="-24" y="-52" width="48" height="30" rx="7" fill="#14303f"/>
    <path d="M-15-40l5-6 5 6M5-40l5-6 5 6M-9-30q9 7 18 0" fill="none" stroke="#7dffe1" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-44" y="-6" width="14" height="36" rx="5" fill="#8a6a3b" ${K}/><rect x="-28" y="-8" width="56" height="46" rx="8" fill="#e8f7f4" ${K}/><circle cx="-10" cy="10" r="7" fill="#d6342a" ${K}/><path d="M4 6h16M4 14h16" stroke="#25104f" stroke-width="3"/>
    <path d="M28 2q22 2 20 22M-28 2q-22 8-16 28" fill="none" stroke="#2bb3a3" stroke-width="8" stroke-linecap="round"/><rect x="-32" y="40" width="64" height="16" rx="8" fill="#14303f" ${K}/><circle cx="-18" cy="48" r="4" fill="#bfb0e6"/><circle cx="0" cy="48" r="4" fill="#bfb0e6"/><circle cx="18" cy="48" r="4" fill="#bfb0e6"/>`;
  /* Sáu bộ phận của phi thuyền, mỗi bộ phận cần 2 pin năng lượng. */
  const PARTS = [
    ['Lower hull', '#e8ecf5', 'M-30 10h60v46h-60z'], ['Upper hull', '#e8ecf5', 'M-30 10v-44h60v44z'], ['Cockpit', '#8fd6f2', 'M0-26a15 15 0 1 0 .1 0z'],
    ['Nose cone', '#d6342a', 'M-30-34q6-36 30-50q24 14 30 50z'], ['Wings', '#ffc12e', 'M-30 20l-24 26v18l24-14zM30 20l24 26v18l-24-14z'], ['Engine', '#8b7fc7', 'M-22 56h44l8 18h-60z']
  ];
  const hangar = `<svg class="g-svg q-scene night" style="--ar:2.56" viewBox="0 0 640 250" role="img" aria-label="Robot Bip is repairing a spaceship"><rect width="640" height="250" fill="#2b1d5c"/>
    ${[[40, 30], [96, 82], [210, 26], [300, 60], [380, 22], [590, 44], [560, 120], [270, 112], [52, 140], [420, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}
    <path d="M0 214q320-20 640 0v36H0z" fill="#6b5aa8"/><g transform="translate(130 152)">${ROBOT}</g><g transform="translate(480 138)"><g class="q-rocket"><path class="q-fire" d="M-18 76q18 52 36 0z" fill="#ff9d1f"/>${PARTS.map(([, color, d]) => `<path class="q-part" style="--pc:${color}" d="${d}"/>`).join('')}</g></g>
    <g class="q-cells"></g><text x="130" y="236" class="gbig">Robot Bip</text><text x="480" y="236" class="q-part-name"></text></svg>`;
  const DOORS = [['d1', 'Blue door', 'easy question', 1], ['d2', 'Yellow door', 'medium question', 2], ['d3', 'Red door', 'hard question', 3]];
  const NEED = 12;

  Games.add({
    id: 'ro-bot', group: 'quest', name: 'Robot Bip and the gadget backpack', topic: 'Choose a door, choose the level · review', lesson: 'c10-b36',
    desc: 'Collect enough energy to help Bip rebuild the ship and fly home.',
    how: 'Each turn choose a door: the harder the door, the more battery cells a right answer gives. 12 cells build the ship. Wrong or time out costs Bip one power bar; 3 bars. Backpack: Magnifier removes two wrong options, Time stop halts the clock, Armour blocks one mistake.',
    icon: `<rect x="4" y="4" width="152" height="62" rx="8" fill="#2b1d5c"/><g transform="translate(62 42) scale(.45)">${ROBOT}</g><path d="M112 58V30q8-20 16-22q8 2 16 22v28z" fill="#e8ecf5" stroke="#25104f" stroke-width="2"/><circle cx="128" cy="32" r="6" fill="#8fd6f2" stroke="#25104f" stroke-width="2"/>`,
    start(c) {
      const deck = Quiz.deck(), stock = { eye: 2, stop: 1, armor: 1 };
      let cells = 0, power = 3, shield = false, item, opts, timer, open = false, worth = 0, asked = 0;
      c.board.innerHTML = panel(hangar, 'Gadget backpack');
      const $ = s => c.board.querySelector(s);
      $('.q-mute').append(Quiz.muteButton());
      const draw = () => {
        const built = Math.min(PARTS.length, Math.floor(cells / 2));
        c.board.querySelectorAll('.q-part').forEach((p, i) => p.classList.toggle('on', i < built));
        $('.q-part-name').textContent = built ? `Installed: ${PARTS[built - 1][0].toLowerCase()}` : 'No parts yet';
        $('.q-cells').innerHTML = Array.from({ length: NEED }, (_, i) => `<rect x="${196 + i * 18}" y="190" width="14" height="14" rx="3" fill="${i < cells ? '#7dffe1' : 'none'}" stroke="#bfb0e6" stroke-width="1.5"/>`).join('');
        c.hud({ Pin: `${Math.min(cells, NEED)}/${NEED}`, 'Bip\'s power': '▮'.repeat(power) + '▯'.repeat(3 - power) });
      };
      toolBar($('.q-tools'), stock, [
        ['eye', 'Magnifier', () => { if (!open) return false; dropTwo(opts, item); }],
        ['stop', 'Time stop', () => { if (!open) return false; timer.stop(); $('.q-clock').textContent = '∞'; c.say('The clock has stopped; take your time.', 'good'); }],
        ['armor', 'Armour', () => { if (!open || shield) return false; shield = true; c.say('Bip put on armour: the next mistake costs no power.', 'good'); }]
      ]);
      const score = () => Math.min(cells, NEED) * 85 / NEED + power * 5;
      function doors() {
        draw(); c.task('Which door will you open?'); c.say(''); c.acts();
        $('.q-row').hidden = true; $('.q-ask').innerHTML = '';
        $('.q-answers').innerHTML = `<div class="q-doors">${DOORS.map(([cls, name, hint, v], i) => `<button type="button" class="${cls}" data-d="${i}">${name}<small>${hint} · +${v} pin</small></button>`).join('')}</div>`;
        c.board.querySelectorAll('[data-d]').forEach(b => b.onclick = () => ask(+b.dataset.d));
      }
      function ask(door) {
        const level = door + 1;
        item = deck(level); worth = DOORS[door][3]; asked++; Quiz.sound('pick'); c.begin(); $('.q-row').hidden = false;
        c.task(`${DOORS[door][1]}: a right answer earns ${worth} pin.`);
        $('.q-ask').innerHTML = rich(item.q);
        opts = Quiz.options(c, $('.q-answers'), item, judge);
        timer = Quiz.clock(c, $('.q-clock'), [30, 45, 90][door], () => judge(-1));
        open = true;
      }
      function judge(chosen) {
        if (!open) return;
        open = false; timer.stop(); opts.reveal(chosen);
        if (chosen === item.ans) { cells += worth; Quiz.sound('ok'); c.say(`Correct! +${worth} pin. ${item.why}`, 'good'); }
        else {
          const saved = shield; shield = false;
          if (!saved) power--;
          Quiz.sound('no'); c.say(`${chosen < 0 ? 'Time is up.' : 'Not correct.'} Answer: ${item.opts[item.ans]}. ${item.why} ${saved ? 'The armour took the blow.' : ''}`, 'bad');
        }
        draw();
        if (cells >= NEED) return void c.acts(['Launch the ship', () => {
          c.acts(); c.task('Three, two, one… lift-off!'); Quiz.sound('win'); $('.q-rocket').classList.add('launch');
          c.after(2400, () => c.end(score(), `The ship flew after ${asked} doors; Bip has ${power} power bars left.`));
        }, true]);
        if (!power) return void c.acts(['See results', () => c.end(score(), `Bip ran out of power with only ${cells}/${NEED} pin.`), true]);
        c.acts(['Next door', doors, true]);
      }
      doors();
    }
  });
})();
