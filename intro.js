(() => {
  'use strict';
  const AUTO_EXIT_DELAY = 12500;
  const EXIT_ANIMATION_MS = 1250;
  const root = document.createElement('div');
  root.className = 'academy-intro';
  root.id = 'academyIntro';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', '알케어스의 고대 마법서가 열리는 입장 장면');
  root.innerHTML = [
    '<canvas class="intro-star-canvas" id="introStarCanvas" aria-hidden="true"></canvas>',
    '<div class="intro-ambient-glow" aria-hidden="true"></div>',
    '<div class="intro-astral-halo" aria-hidden="true"></div>',
    '<div class="intro-energy-beams" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>',
    '<div class="intro-floating-runes" id="introFloatingRunes" aria-hidden="true"></div>',
    '<div class="intro-header-mark"><span>THE LOST ARCHIVE</span><i></i><span>ACADEMY RECORD · 15574</span></div>',
    '<div class="intro-title-block"><span class="intro-overline">A SPELLBOUND STORY BEGINS</span><h1>ALKEARS</h1><p>MAGIC ACADEMY</p></div>',
    '<div class="intro-stage" aria-hidden="true">',
      '<div class="intro-portal-backdrop"></div>',
      '<div class="intro-thunder-wash"></div>',
      '<div class="intro-impact-wave intro-impact-wave-a"></div>',
      '<div class="intro-impact-wave intro-impact-wave-b"></div>',
      '<div class="intro-arc-lightning"><i></i><i></i><i></i><i></i><i></i><i></i></div>',
      '<div class="intro-portal-vortex"></div>',
      '<div class="intro-portal-flare"></div>',
      '<div class="intro-magic-circle">',
        '<div class="intro-circle-glyph-band"></div>',
        '<div class="intro-circle-line circle-line-outer"></div><div class="intro-circle-line circle-line-middle"></div><div class="intro-circle-line circle-line-inner"></div>',
        '<div class="intro-circle-diamond"></div><div class="intro-circle-core"></div>',
        '<div class="intro-circle-runes" id="introCircleRunes"></div>',
      '</div>',
      '<div class="intro-book-aura"></div>',
      '<div class="intro-book">',
        '<div class="intro-book-cover"><span>ALKEARS</span><i>✧</i><small>LIBER ARCANUM</small></div>',
        '<div class="intro-book-page intro-page-left"><div class="intro-page-border"></div><div class="intro-page-heading">✧　THE FIRST SEAL　✧</div><div class="intro-page-script"><span>ᚨ ᛚ ᚲ ᛖ ᚨ ᚱ ᛊ　✧　ᛟ ᚱ ᚢ ᚾ</span><span>ᛉ ᚨ ᛊ ᚺ ᛁ ᚱ　ᛞ ᚨ ᛖ ᚾ</span><span>✦　ᚾ ᚨ ᚱ ᚨ ᚲ ᚺ　✦</span><span>ᚹ ᛖ ᚱ ᚨ ᛊ ᚲ　ᛟ ᛚ ᛊ</span><span>ᛞ ᚨ ᚱ ᛟ ᚾ　✧　ᚷ ᛖ ᚱ</span></div><div class="intro-page-seal">ᛟ</div><div class="intro-page-number">I</div></div>',
        '<div class="intro-book-page intro-page-right"><div class="intro-page-border"></div><div class="intro-page-heading">✧　THE GATE AWAKENS　✧</div><div class="intro-page-script"><span>ᚱ ᚢ ᚾ ᛖ　ᛊ ᛖ ᚨ ᛚ ᛊ</span><span>ᛗ ᚨ ᚷ ᛁ ᚲ　ᚨ ᚱ ᚲ ᚨ ᚾ ᚨ</span><span>✦　ᚨ ᚱ ᚲ ᚨ ᚾ ᚢ ᛗ　✦</span><span>ᚹ ᛖ ᚱ ᛖ ᚾ　ᛟ ᚱ ᛊ</span><span>ᚨ ᛚ ᚲ ᛖ ᚨ ᚱ ᛊ　ᛗ ᚨ ᚷ ᛁ ᚲ</span></div><div class="intro-page-seal">✧</div><div class="intro-page-number">II</div></div>',
        '<div class="intro-book-spine"></div><div class="intro-book-edge"></div>',
      '</div>',
      '<div class="intro-ember-field" id="introEmberField"></div>',
      '<div class="intro-page-glow"></div>',
    '</div>',
    '<div class="intro-bottom-copy"><span>THE ANCIENT RUNES HAVE REMEMBERED YOU</span><p>책장을 넘기면, 알케어스의 세계가 펼쳐집니다.</p><button id="academyEnter" type="button">마법의 문을 연다 <b>↗</b></button></div>',
    '<button class="academy-skip-button" id="academySkip" type="button">인트로 건너뛰기　↗</button>',
    '<div class="intro-corner-note intro-corner-left">ARCANE LIBRARY<br>VOL. 01 — THE AWAKENING</div>',
    '<div class="intro-corner-note intro-corner-right">MAGIC SYSTEM<br>EST. 307 M.E.</div>'
  ].join('');
  document.body.appendChild(root);

  const emberField = root.querySelector('#introEmberField');
  if (emberField) {
    Array.from({length: 48}, (_, index) => {
      const ember = document.createElement('i');
      ember.className = 'intro-ember';
      ember.style.setProperty('--ember-x', (4 + (index * 29 % 92)) + '%');
      ember.style.setProperty('--ember-y', (14 + (index * 43 % 76)) + '%');
      ember.style.setProperty('--ember-delay', (1.45 + (index % 12) * .17) + 's');
      ember.style.setProperty('--ember-duration', (1.1 + (index % 7) * .22) + 's');
      ember.style.setProperty('--ember-size', (1 + (index % 4)) + 'px');
      emberField.appendChild(ember);
    });
  }

  const circleRunes = root.querySelector('#introCircleRunes');
  const runeChars = ['ᚨ','ᛟ','ᚱ','ᛉ','ᚲ','ᚹ','ᛞ','ᚷ','ᛊ','ᚾ','✧','◇','ᛗ','ᛁ','ᚨ','ᛟ','ᚱ','ᛉ','ᚲ','ᚹ','ᛞ','ᚷ','ᛊ','ᚾ'];
  const floatingRunes = root.querySelector('#introFloatingRunes');
  const floatingGlyphs = ['ᚨ','ᛉ','ᚱ','ᛟ','ᚷ','ᚾ','ᛞ','ᛗ','ᛊ','ᚹ','✧','◇','ᛁ','ᚲ','ᚨ','ᛟ','ᚱ','ᛉ'];
  floatingGlyphs.forEach((glyph,index) => {
    const node = document.createElement('span');
    node.className = 'intro-floating-rune';
    node.textContent = glyph;
    node.style.setProperty('--float-x', (8 + (index * 47 % 84)) + 'vw');
    node.style.setProperty('--float-y', (10 + (index * 31 % 78)) + 'vh');
    node.style.setProperty('--float-delay', (index * .19) + 's');
    node.style.setProperty('--float-duration', (5.5 + (index % 5) * 1.1) + 's');
    floatingRunes.appendChild(node);
  });
  runeChars.forEach((glyph, index) => {
    const rune = document.createElement('span');
    rune.className = 'intro-circle-rune';
    rune.style.setProperty('--rune-angle', (index * 360 / runeChars.length) + 'deg');
    rune.textContent = glyph;
    circleRunes.appendChild(rune);
  });

  const canvas = root.querySelector('#introStarCanvas');
  const context = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  let width = 0, height = 0, dpr = 1, stars = [], particles = [], animationFrame = 0, finishTimer = 0;
  let animationActive = false, finishing = false;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    if (!canvas || !context) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.7);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({length: Math.max(70, Math.floor(width * height / 10000))}, () => ({
      x: Math.random() * width, y: Math.random() * height, radius: .35 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2, speed: .5 + Math.random() * 1.4
    }));
    particles = Array.from({length: 70}, () => ({
      x: Math.random() * width, y: height * (.18 + Math.random() * .68),
      radius: .5 + Math.random() * 1.5, drift: .12 + Math.random() * .5,
      phase: Math.random() * Math.PI * 2
    }));
  }
  function draw(now) {
    if (!animationActive || !context) return;
    context.clearRect(0, 0, width, height);
    stars.forEach(star => {
      const opacity = .24 + (Math.sin(now * .001 * star.speed + star.phase) + 1) * .26;
      context.fillStyle = 'rgba(220,230,242,' + opacity + ')';
      context.beginPath(); context.arc(star.x, star.y, star.radius, 0, Math.PI * 2); context.fill();
    });
    particles.forEach(particle => {
      const twinkle = .18 + (Math.sin(now * .001 + particle.phase) + 1) * .18;
      context.fillStyle = 'rgba(224,196,145,' + twinkle + ')';
      context.beginPath();
      context.arc(particle.x + Math.sin(now * .0002 + particle.phase) * 12, particle.y - (now * .012 * particle.drift % 70), particle.radius, 0, Math.PI * 2);
      context.fill();
    });
    if (!reduceMotion) animationFrame = requestAnimationFrame(draw);
  }
  function stopAnimation() {
    animationActive = false;
    cancelAnimationFrame(animationFrame);
    clearTimeout(finishTimer);
  }
  function finish() {
    if (finishing || root.classList.contains('is-hidden')) return;
    finishing = true;
    stopAnimation();
    root.classList.add('is-entering');
    root.querySelector('#academyEnter').disabled = true;
    root.querySelector('#academySkip').disabled = true;
    window.setTimeout(() => {
      root.classList.add('is-hidden');
      root.classList.remove('is-entering');
      document.documentElement.classList.remove('intro-lock');
      finishing = false;
    }, EXIT_ANIMATION_MS);
  }
  function launch() {
    stopAnimation();
    finishing = false;
    root.classList.remove('is-hidden', 'is-entering');
    root.querySelector('#academyEnter').disabled = false;
    root.querySelector('#academySkip').disabled = false;
    document.documentElement.classList.add('intro-lock');
    void root.offsetWidth;
    animationActive = true;
    if (reduceMotion) {
      if (context) draw(performance.now());
    } else animationFrame = requestAnimationFrame(draw);
    finishTimer = window.setTimeout(finish, AUTO_EXIT_DELAY);
  }

  root.querySelector('#academyEnter').addEventListener('click', finish);
  root.querySelector('#academySkip').addEventListener('click', finish);
  document.addEventListener('click', event => {
    if (event.target.closest('[data-replay-intro]')) launch();
  });
  window.addEventListener('resize', resize, {passive:true});
  resize();
  launch();
})();