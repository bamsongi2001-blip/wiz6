(() => {
  'use strict';
  const KEY = 'alkears_intro_seen_v4';
  const root = document.createElement('div');
  root.className = 'academy-intro';
  root.id = 'academyIntro';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', '알케어스 입장 화면');
  root.innerHTML = '<div class="opening-art" aria-hidden="true">' +
    '<img class="opening-image closed" src="assets/intro/closed.webp" alt="">' +
    '<img class="opening-image open" src="assets/intro/open.webp" alt="">' +
    '<img class="opening-image portal" src="assets/intro/portal.webp" alt=""></div>' +
    '<div class="opening-veil" aria-hidden="true"></div><div class="opening-grain" aria-hidden="true"></div>' +
    '<div class="opening-frame"><div class="opening-topline"><span>THE ALKEARS ARCHIVE</span><span>ACADEMIC RECORD · EST. 307 M.E.</span></div>' +
    '<section class="opening-center"><span class="opening-kicker">THE ACADEMY OF ARCANE ARTS</span>' +
    '<h1>ALKEARS</h1><p>마법이 기록되고, 가능성이 자라나는 곳.</p><div class="opening-rule"></div>' +
    '<div class="opening-caption">오래된 기록의 문을 열고<br>알케어스에서의 오늘을 시작하세요.</div></section>' +
    '<div class="opening-bottom"><div class="opening-meta">MAGIC ACADEMY<br>STUDENT PORTAL · 15574</div>' +
    '<button class="opening-enter" id="openingEnter" type="button">알케어스 입장하기 <span>↗</span></button></div></div>' +
    '<button class="opening-skip" id="openingSkip" type="button">바로 입장하기</button>';
  document.body.appendChild(root);
  let closeTimer = 0;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safeSession = {
    get() { try { return sessionStorage.getItem(KEY) === '1'; } catch (_) { return false; } },
    set() { try { sessionStorage.setItem(KEY, '1'); } catch (_) {} }
  };
  function lock(value) { document.documentElement.classList.toggle('intro-lock', value); }
  function close() {
    if (root.classList.contains('is-hidden') || root.classList.contains('is-leaving')) return;
    safeSession.set();
    root.classList.add('is-leaving');
    lock(false);
    closeTimer = window.setTimeout(() => {
      root.classList.add('is-hidden');
      root.classList.remove('is-leaving');
    }, reduced ? 0 : 650);
  }
  function open() {
    window.clearTimeout(closeTimer);
    root.classList.remove('is-hidden','is-leaving','is-ready');
    const frames = root.querySelectorAll('.opening-image');
    frames.forEach(frame => frame.classList.remove('closed','open','portal'));
    void root.offsetWidth;
    if (frames[0]) frames[0].classList.add('closed');
    if (frames[1]) frames[1].classList.add('open');
    if (frames[2]) frames[2].classList.add('portal');
    lock(true);
    requestAnimationFrame(() => root.classList.add('is-ready'));
  }
  root.querySelector('#openingEnter').addEventListener('click', close);
  root.querySelector('#openingSkip').addEventListener('click', close);
  document.addEventListener('click', event => {
    if (event.target.closest('[data-replay-intro]')) {
      event.preventDefault();
      open();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !root.classList.contains('is-hidden')) close();
  });
  if (safeSession.get()) root.classList.add('is-hidden');
  else open();
})();