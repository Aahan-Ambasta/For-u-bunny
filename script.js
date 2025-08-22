document.addEventListener('DOMContentLoaded', () => {
  /* 1) Time-based theme */
  const h = new Date().getHours();
  document.body.classList.add(h >= 16 && h < 18 ? 'golden-hour' : 'night');

  /* 2) Background emoji “snow” */
  const bgContainer = document.getElementById('bg-emojis');
  const bgSymbols = ['🐰','🍑','🌿','❄️','🐾'];
  function spawnBgEmoji() {
    const span = document.createElement('span');
    span.className = 'bg-emoji';
    span.textContent = bgSymbols[Math.floor(Math.random()*bgSymbols.length)];
    span.style.left = Math.random()*100 + '%';
    span.style.setProperty('--bg-emoji-duration', (8+Math.random()*7)+'s');
    bgContainer.appendChild(span);
    span.addEventListener('animationend', () => span.remove());
  }
  setInterval(spawnBgEmoji, 600);

  /* 3) Scene management */
  const scenes = [...document.querySelectorAll('.scene')];
  let idx = 0;
  function showScene(i) {
    scenes[idx].classList.remove('active');
    scenes[i].classList.add('active');
    idx = i;
    if (i === 1) startWolfScene();
    if (i === 4) startFinale();
  }

  /* 4) Scene 1 → Scene 2 */
  document.getElementById('startBtn')
    .addEventListener('click', () => showScene(1));

  /* 5) Scene 2 – Wolf walk & compliment trail */
  const wolf    = document.getElementById('wolf');
  const next2   = document.getElementById('next2');
  const compliments = [
    'You guard hearts.',
    'Your spirit howls.',
    'Wild, loyal, unforgettable.'
  ];
  let trailInt;
  function startWolfScene() {
    next2.disabled = true;
    wolf.classList.add('walk');
    trailInt = setInterval(spawnTrailCompliment, 800);
    wolf.addEventListener('animationend', () => {
      clearInterval(trailInt);
      next2.disabled = false;
    }, { once: true });
  }
  function spawnTrailCompliment() {
    const rect = wolf.getBoundingClientRect();
    const span = document.createElement('div');
    span.className = 'trail-compliment';
    span.textContent = compliments[Math.floor(Math.random()*compliments.length)];
    span.style.left = rect.left + 'px';
    span.style.top  = (rect.top - 20) + 'px';
    document.body.appendChild(span);
    span.addEventListener('animationend', () => span.remove());
  }
  next2.addEventListener('click', () => showScene(2));

  /* 6) Scene 3 – Tea glass fill & bubbles */
  const teaGlass = document.getElementById('tea-glass');
  const teaMsg   = document.getElementById('tea-msg');
  const next3    = document.getElementById('next3');
  teaGlass.addEventListener('click', () => {
    if (teaGlass.classList.contains('filled')) return;
    teaGlass.classList.add('filled');
    const bubbleInt = setInterval(() => {
      const b = document.createElement('span');
      b.className = 'bubble';
      b.style.left = (10 + Math.random()*60) + '%';
      teaGlass.appendChild(b);
      b.addEventListener('animationend', () => b.remove());
    }, 300);
    setTimeout(() => clearInterval(bubbleInt), 2000);
    setTimeout(() => {
      teaMsg.classList.add('visible');
      next3.disabled = false;
    }, 2000);
  });
  next3.addEventListener('click', () => showScene(3));

  /* 7) Scene 4 → Scene 5 */
  document.getElementById('next4')
    .addEventListener('click', () => showScene(4));

  /* 8) Scene 5 – Emoji shower finale + floating messages */
  function startFinale() {
    const emojiContainer = document.getElementById('emojis');
    const msgContainer   = document.getElementById('message-container');
    const symbols        = ['🐰','🍑','🌿','🐾','❄️'];
    const customMsgs     = [
      'You light up my nights',
      'My guiding star',
      'Together we shine',
      'Your laugh warms me',
      'Moon to my midnight',
      'You make me howl with joy',
      'Your spirit is wild',
      'You are my favorite adventure',
      'You are my peace',
      'You were the best',
      'You are my sunshine',
      'You were my favorite person',
    ];
    const msgColors      = ['#FFD9C0','#C0FFD9','#FFD700','#FF9F1C','#FF6B6B'];

    // emoji shower
    for (let i = 0; i < 40; i++) {
      setTimeout(() => {
        const e = document.createElement('span');
        e.className = 'emoji';
        e.textContent = symbols[Math.floor(Math.random()*symbols.length)];
        e.style.left = Math.random()*100 + '%';
        e.style.fontSize = (1 + Math.random()*1) + 'rem';
        emojiContainer.appendChild(e);
        e.addEventListener('animationend', () => e.remove());
      }, i * 120);
    }

    // floating message boxes (15 total), float in random direction from spawn point
    const totalMsgs = 15;
    for (let i = 0; i < totalMsgs; i++) {
      setTimeout(() => {
        const m = document.createElement('div');
        m.className = 'message-box';
        m.textContent = customMsgs[Math.floor(Math.random()*customMsgs.length)];
        // random spawn position
        const startX = 5 + Math.random()*90;
        const startY = 20 + Math.random()*60;
        m.style.left = startX + '%';
        m.style.top  = startY + '%';
        // random drift (+/-) up/sideways
        const dx = (Math.random()*2 -1) * (50 + Math.random()*50);  // between -100% to +100%
        const dy = - (50 + Math.random()*50);                      // always upwards
        m.style.setProperty('--dx', dx + 'vw');
        m.style.setProperty('--dy', dy + 'vh');
        // slower drift duration between 12–18s
        m.style.setProperty('--msg-duration', (12 + Math.random()*6) + 's');
        // alternating border & text color
        const col = msgColors[i % msgColors.length];
        m.style.border = `2px solid ${col}`;
        m.style.color  = col;
        msgContainer.appendChild(m);
        m.addEventListener('animationend', () => m.remove());
      }, 1000 + i * 800);
    }
  }
});
