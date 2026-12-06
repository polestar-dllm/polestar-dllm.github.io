(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const navigation = document.getElementById('main-navigation');
  if (header && toggle && navigation) {
    header.dataset.navigationReady = '';
    const close = () => {
      delete header.dataset.navigationOpen;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    };
    toggle.addEventListener('click', () => {
      if (header.hasAttribute('data-navigation-open')) { close(); return; }
      header.dataset.navigationOpen = '';
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation');
    });
    navigation.addEventListener('click', event => { if (event.target.closest('a')) close(); });
    document.addEventListener('click', event => { if (!header.contains(event.target)) close(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && header.hasAttribute('data-navigation-open')) { close(); toggle.focus(); }
    });
    window.matchMedia('(max-width: 1000px)').addEventListener('change', close);
    const theme = document.getElementById('theme-toggle');
    const appearance = navigation.querySelector('.nav-appearance');
    const compact = window.matchMedia('(max-width: 600px)');
    const placeTheme = () => {
      if (!theme || !appearance) return;
      if (compact.matches) appearance.append(theme);
      else toggle.before(theme);
    };
    compact.addEventListener('change', placeTheme);
    placeTheme();
  }
  const hero = document.querySelector('.hero');
  const demo = hero?.querySelector('.hero-demo');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!hero || !demo) return;
  const interval = 8000;
  let ready = false, active = false, hasPlayed = false, timer = null;
  let inView = !('IntersectionObserver' in window);
  const eligible = () => ready && inView && !document.hidden && !motion.matches && hero.dataset.introState === 'complete';
  function play() {
    timer = null;
    if (!eligible()) { sync(); return; }
    hasPlayed = true;
    demo.classList.add('demo-attention');
    timer = window.setTimeout(play, interval);
  }
  function sync() {
    const next = eligible();
    if (next === active) return;
    active = next;
    window.clearTimeout(timer);
    timer = null;
    if (!active) { demo.classList.remove('demo-attention'); return; }
    if (!hasPlayed) play();
    else timer = window.setTimeout(play, interval);
  }
  demo.addEventListener('animationend', event => {
    if (event.animationName === 'demo-entry-glow') demo.classList.remove('demo-attention');
  });
  const observer = new MutationObserver(() => {
    if (hero.dataset.introStar === 'twinkling') ready = true;
    sync();
  });
  observer.observe(hero, {attributes: true, attributeFilter: ['data-intro-star', 'data-intro-state']});
  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .25);
      sync();
    }, {threshold: [0, .25]});
    visibility.observe(demo);
  }
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
})();
