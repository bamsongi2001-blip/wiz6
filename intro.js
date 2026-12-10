(() => {
  'use strict';
  const INTRO_DURATION = 8200;
  const root = document.createElement('div');
  root.className = 'academy-intro';
  root.id = 'academyIntro';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', '알케어스 마법학교 입장 장면');

  const markup = [
    '<canvas class="academy-stars" id="academyStars" aria-hidden="true"></canvas>',
    '<svg class="academy-horizon" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax meet" aria-hidden="true">',
    '<defs>',
    '<linearGradient id="academyStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#445875"/><stop offset=".48" stop-color="#263951"/><stop offset="1" stop-color="#101b2c"/></linearGradient>',
    '<linearGradient id="academyMountain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#253c57"/><stop offset="1" stop-color="#0c1728"/></linearGradient>',
    '<linearGradient id="academyWindow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5dfad"/><stop offset="1" stop-color="#a7c1d4"/></linearGradient>',
    '<radialGradient id="academyDawn"><stop offset="0" stop-color="#c1d0d9" stop-opacity=".42"/><stop offset=".45" stop-color="#839bb4" stop-opacity=".15"/><stop offset="1" stop-color="#839bb4" stop-opacity="0"/></radialGradient>',
    '<filter id="academyBlur"><feGaussianBlur stdDeviation="16"/></filter>',
    '</defs>',
    '<ellipse cx="800" cy="510" rx="620" ry="170" fill="url(#academyDawn)" filter="url(#academyBlur)"/>',
    '<path d="M0 515 L145 420 230 470 360 360 485 466 620 390 775 460 940 350 1080 455 1220 372 1390 464 1600 390 1600 760 0 760Z" fill="#172b42" opacity=".74"/>',
    '<path d="M0 580 L180 495 290 530 455 448 590 548 755 455 920 535 1090 455 1245 535 1415 455 1600 540 1600 760 0 760Z" fill="url(#academyMountain)" opacity=".9"/>',
    '<g fill="#0b1728" stroke="#657c96" stroke-opacity=".22" stroke-width="2">',
    '<path d="M260 710V520H340V476H404V520H480V438H548V382H606V438H668V340H724V272L760 196 796 272V340H852V438H916V382H974V438H1040V520H1120V476H1184V520H1260V710Z"/>',
    '<path d="M435 530V375L465 328 495 375V530Z"/><path d="M1105 530V375L1135 328 1165 375V530Z"/>',
    '<path d="M608 438V285L634 244 660 285V438Z"/><path d="M940 438V285L966 244 992 285V438Z"/>',
    '<path d="M716 342V168L760 82 804 168V342Z"/><path d="M748 195V112L760 78 772 112V195Z"/>',
    '<path d="M337 710V548H424V710Z"/><path d="M1176 710V548H1263V710Z"/>',
    '<path d="M505 710V490H1095V710Z"/><path d="M550 710V570H1050V710Z" fill="#0a1423"/>',
    '<path d="M708 710V552Q760 490 812 552V710Z" fill="#182d44"/><path d="M744 710V594Q760 565 776 594V710Z" fill="#d2b782" opacity=".22"/>',
    '</g>',
    '<g fill="#0b1626">',
    '<path d="M250 520L300 432 350 520Z"/><path d="M390 474L465 340 540 474Z"/>',
    '<path d="M580 386L634 215 688 386Z"/><path d="M700 277L760 54 820 277Z"/>',
    '<path d="M832 386L966 215 1020 386Z"/><path d="M1060 474L1135 340 1210 474Z"/>',
    '<path d="M1250 520L1300 432 1350 520Z"/>',
    '</g>',
    '<g fill="url(#academyWindow)" opacity=".9" class="castle-glow">',
    '<path d="M452 415h13v32h-13zM485 415h13v32h-13zM625 292h12v31h-12zM650 292h12v31h-12z"/>',
    '<path d="M744 223h10v35h-10zM766 223h10v35h-10zM744 278h10v35h-10zM766 278h10v35h-10z"/>',
    '<path d="M944 292h12v31h-12zM969 292h12v31h-12zM1110 415h13v32h-13zM1143 415h13v32h-13z"/>',
    '<path d="M540 530h14v44h-14zM585 530h14v44h-14zM1001 530h14v44h-14zM1046 530h14v44h-14z"/>',
    '</g>',
    '<g stroke="#8fa6bb" stroke-opacity=".24" fill="none" stroke-width="2">',
    '<path d="M260 520H1260M404 520V710M548 438V710M668 340V710M852 340V710M974 438V710M1120 520V710"/>',
    '<path d="M716 342H804M608 438H916M505 490H1095"/><path d="M760 82V20M465 328V276M1135 328V276"/>',
    '</g>',
    '<path d="M0 710 Q400 676 800 706 T1600 700V760H0Z" fill="#070f1d"/>',
    '<path d="M0 735 Q450 692 800 727 T1600 722" stroke="#b9a27c" stroke-opacity=".23" fill="none" stroke-width="2"/>',
    '</svg>',
    '<div class="academy-rune-stage" aria-hidden="true">',
    '<div class="rune-ring outer"></div><div class="rune-ring middle"></div><div class="rune-ring inner"></div><div class="rune-ring core"></div>',
    '<div class="rune-glyph" id="academyGlyphs"></div><div class="rune-core">A</div></div>',
    '<div class="academy-intro-copy">',
    '<div class="academy-intro-kicker">THE ARCANE GATE · OPENING CEREMONY</div>',
    '<h1 class="academy-intro-title">ALKEARS</h1>',
    '<div class="academy-intro-subtitle">MAGIC ACADEMY</div>',
    '<div class="academy-intro-rule"></div>',
    '<p class="academy-intro-tagline">마법의 문이, 다시 열립니다.</p>',
    '<button class="academy-enter-button" id="academyEnter" type="button">알케어스 입장하기 <span aria-hidden="true">　✧</span></button>',
    '</div>',
    '<div class="academy-intro-controls"><button class="academy-skip-button" id="academySkip" type="button">인트로 건너뛰기 ↗</button></div>',
    '<div class="academy-intro-progress"><span>THE GATE IS OPENING</span><i></i><span>15574</span></div>'
  ];
  root.innerHTML = markup.join('');
  document.body.appendChild(root);

  const glyphHost = root.querySelector('#academyGlyphs');
  const glyphs = ['✦','ᚨ','◇','✧','ᛟ','✶','ᚱ','✦','ᚨ','◇','✧','ᛟ','✶','ᚱ','✦','◇'];
  glyphs.forEach((glyph, index) => {
    const node = document.createElement('span');
    node.className = 'rune-glyph-position';
    node.style.setProperty('--glyph-angle', (index * (360 / glyphs.length)) + 'deg');
    node.innerHTML = '<span>' + glyph + '</span>';
    glyphHost.appendChild(node);
  });

  const canvas = root.querySelector('#academyStars');
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, dpr = 1, frame = 0, startTime = 0, exitTimer = 0;
  let stars = [], motes = [], active = false;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({length: Math.max(90, Math.floor(width * height / 8000))}, () => ({
      x: Math.random() * width, y: Math.random() * height, r: .35 + Math.random() * 1.25,
      phase: Math.random() * Math.PI * 2, speed: .5 + Math.random() * 1.4
    }));
    motes = Array.from({length: 180}, (_, index) => ({
      angle: Math.random() * Math.PI * 2, radius: .36 + Math.random() * .75,
      speed: .18 + Math.random() * .72, size: .5 + Math.random() * 1.8,
      offset: Math.random() * 5, hue: index % 5 === 0 ? '205,220,236' : '231,202,151'
    }));
  }

  function draw(now) {
    if (!active) return;
    const elapsed = now - startTime;
    ctx.clearRect(0, 0, width, height);
    const cx = width / 2;
    const cy = height * (width < 760 ? .34 : .39);
    const maxR = Math.min(width * .34, height * .32, 330);
    const build = Math.min(1, Math.max(0, elapsed / 3300));
    const pulse = .82 + Math.sin(now * .0015) * .1;

    for (const star of stars) {
      const twinkle = .35 + (Math.sin(now * .001 * star.speed + star.phase) + 1) * .32;
      ctx.fillStyle = 'rgba(220,229,240,' + twinkle + ')';
      ctx.beginPath(); ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2); ctx.fill();
    }
    const haze = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 1.65);
    haze.addColorStop(0, 'rgba(169,197,222,' + (.12 * pulse) + ')');
    haze.addColorStop(.42, 'rgba(190,168,132,' + (.055 * build) + ')');
    haze.addColorStop(1, 'rgba(10,20,36,0)');
    ctx.fillStyle = haze; ctx.fillRect(0, 0, width, height);

    if (build > 0) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(now * .00007);
      ctx.globalAlpha = .3 + build * .58;
      ctx.strokeStyle = 'rgba(220,198,158,.78)';
      ctx.shadowColor = 'rgba(206,186,146,.65)'; ctx.shadowBlur = 16; ctx.lineWidth = 1;
      [maxR * .38, maxR * .55, maxR * .73, maxR * .91].forEach(radius => {
        ctx.beginPath(); ctx.arc(0, 0, radius * build, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.shadowBlur = 0;
      for (let i = 0; i < 48; i++) {
        const angle = i * Math.PI / 24;
        const r1 = maxR * (i % 4 === 0 ? .76 : .87) * build;
        const r2 = maxR * .94 * build;
        ctx.beginPath(); ctx.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1);
        ctx.lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2);
        ctx.strokeStyle = i % 4 === 0 ? 'rgba(226,203,162,.72)' : 'rgba(181,202,220,.28)';
        ctx.lineWidth = i % 4 === 0 ? 1.25 : .55; ctx.stroke();
      }
      ctx.restore();

      ctx.save(); ctx.translate(cx, cy);
      motes.forEach(mote => {
        const angle = mote.angle + now * .00018 * mote.speed;
        const radial = maxR * (.35 + .57 * (.5 + Math.sin(now * .0004 + mote.offset) * .5)) * build;
        ctx.fillStyle = 'rgba(' + mote.hue + ',' + (.28 + .62 * build) + ')';
        ctx.shadowColor = 'rgba(' + mote.hue + ',.6)'; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(Math.cos(angle) * radial, Math.sin(angle) * radial, mote.size, 0, Math.PI * 2); ctx.fill();
      });
      ctx.shadowBlur = 0; ctx.restore();
    }

    if (elapsed > 3400 && elapsed < 6200) {
      const flash = Math.sin((elapsed - 3400) / 2800 * Math.PI);
      const ray = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 1.5);
      ray.addColorStop(0, 'rgba(226,216,191,' + (.16 * flash) + ')');
      ray.addColorStop(.25, 'rgba(177,203,228,' + (.08 * flash) + ')');
      ray.addColorStop(1, 'rgba(177,203,228,0)');
      ctx.fillStyle = ray; ctx.fillRect(0, 0, width, height);
    }
    if (!reducedMotion) frame = requestAnimationFrame(draw);
  }

  function stopAnimation() {
    active = false;
    cancelAnimationFrame(frame);
    clearTimeout(exitTimer);
  }
  function finish() {
    if (root.classList.contains('is-hidden') || root.classList.contains('is-entering')) return;
    stopAnimation();
    root.classList.add('is-entering');
    window.setTimeout(() => {
      root.classList.add('is-hidden');
      root.classList.remove('is-entering');
      document.documentElement.classList.remove('intro-lock');
    }, 1160);
  }
  function launch() {
    stopAnimation();
    root.classList.remove('is-hidden', 'is-entering');
    document.documentElement.classList.add('intro-lock');
    void root.offsetWidth;
    startTime = performance.now();
    active = true;
    if (reducedMotion) draw(startTime);
    else frame = requestAnimationFrame(draw);
    exitTimer = window.setTimeout(finish, INTRO_DURATION);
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