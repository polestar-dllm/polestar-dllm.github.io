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
  if (!hero || !demo || motion.matches) return;
  const observer = new MutationObserver(() => {
    if (hero.dataset.introStar !== 'twinkling') return;
    observer.disconnect();
    if (motion.matches || document.hidden) return;
    demo.classList.add('demo-attention');
    demo.addEventListener('animationend', () => demo.classList.remove('demo-attention'), {once: true});
  });
  observer.observe(hero, {attributes: true, attributeFilter: ['data-intro-star']});
})();
