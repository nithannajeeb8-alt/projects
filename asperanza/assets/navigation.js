(() => {
  const header = document.querySelector('#site-header');
  const menu = header.querySelector('#main-navigation');
  const toggle = header.querySelector('.menu-toggle');
  const main = document.querySelector('main');
  const skip = document.querySelector('.skip-link');
  const compact = matchMedia('(max-width: 900px)');
  const links = [...menu.querySelectorAll('a')];
  const editions = document.querySelector('#editions');
  const current = document.querySelector('[data-menu][aria-current]');
  let open = false;

  function setMenu(next, refocus = false) {
    open = next && compact.matches;
    menu.classList.toggle('is-open', open);
    menu.inert = compact.matches && !open;
    main.inert = open;
    if (skip) skip.inert = open;
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    if (open || refocus) toggle.focus({preventScroll:true});
    document.dispatchEvent(new Event('asperanza:menu'));
  }

  toggle.addEventListener('click', () => setMenu(!open, true));
  compact.addEventListener('change', () => setMenu(false));
  menu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !open) return;
    setMenu(false);
    const hash = link.getAttribute('href');
    if (hash.startsWith('#')) {
      const target = document.getElementById(hash.slice(1));
      target.tabIndex = -1;
      requestAnimationFrame(() => target.focus({preventScroll:true}));
    }
  });
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') setMenu(false, true);
    if (event.key !== 'Tab') return;
    event.preventDefault();
    const items = [toggle, ...links];
    const index = items.indexOf(document.activeElement);
    items[(index + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus();
  });

  const measure = () => document.documentElement.style.setProperty('--visible-header', header.offsetHeight + 'px');
  new ResizeObserver(measure).observe(header);
  measure();
  setMenu(false);
  if (editions) {
    const link = menu.querySelector('[data-menu="editions"]');
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        current?.removeAttribute('aria-current');
        link.setAttribute('aria-current','location');
      } else {
        link.removeAttribute('aria-current');
        current?.setAttribute('aria-current','page');
      }
    }, {threshold:.35}).observe(editions);
  }
})();
