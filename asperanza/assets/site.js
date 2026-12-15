(() => {
  const menu = document.querySelector('.mast-menu');
  const summary = menu.querySelector('summary');
  const header = menu.closest('.mast-bar');
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty('--site-header-height', header.offsetHeight + 'px');
  };

  updateHeaderHeight();
  if ('ResizeObserver' in window) new ResizeObserver(updateHeaderHeight).observe(header);
  else window.addEventListener('resize', updateHeaderHeight, { passive: true });

  document.addEventListener('pointerdown', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      event.preventDefault();
      menu.open = false;
      summary.focus();
    }
  });
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
  menu.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    menu.open = false;
    const heading = section.querySelector('h2') || section;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) menu.open = false;
  });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && 'animate' in Element.prototype && !motion.matches) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal.unobserve(entry.target);
        if (motion.matches || entry.target.contains(document.activeElement)) continue;
        entry.target.animate(
          [{ opacity: .72, translate: '0 9px' }, { opacity: 1, translate: '0 0' }],
          { duration: 360, easing: 'cubic-bezier(.2,.75,.25,1)' }
        );
      }
    }, { threshold: .12 });
    document.querySelectorAll('[data-enter]').forEach(element => reveal.observe(element));
  }

  // Native scrollers keep touch, trackpad and keyboard behavior.
  for (const group of document.querySelectorAll('[data-for-strip]')) {
    const row = document.getElementById(group.dataset.forStrip);
    const track = row.querySelector('[data-strip-track]');
    const previous = group.querySelector('[data-slide="-1"]');
    const next = group.querySelector('[data-slide="1"]');
    let pointer;

    function update() {
      const end = row.scrollWidth - row.clientWidth;
      group.hidden = end <= 2;
      previous.setAttribute('aria-disabled', String(row.scrollLeft <= 2));
      next.setAttribute('aria-disabled', String(row.scrollLeft >= end - 2));
      row.tabIndex = end > 2 ? 0 : -1;
    }

    function step(direction) {
      const [first, second] = track.children;
      row.scrollBy({
        left: direction * (second.getBoundingClientRect().left - first.getBoundingClientRect().left),
        behavior: motion.matches ? 'instant' : 'smooth'
      });
    }

    previous.addEventListener('click', () => {
      if (previous.getAttribute('aria-disabled') === 'false') step(-1);
    });
    next.addEventListener('click', () => {
      if (next.getAttribute('aria-disabled') === 'false') step(1);
    });
    row.addEventListener('scroll', update, { passive: true });
    row.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || group.hidden ||
          event.target.closest('a, button')) return;
      pointer = { id: event.pointerId, x: event.clientX, left: row.scrollLeft };
      row.setPointerCapture(event.pointerId);
      row.classList.add('dragging');
    });
    row.addEventListener('pointermove', event => {
      if (pointer?.id === event.pointerId) row.scrollLeft = pointer.left + pointer.x - event.clientX;
    });
    row.addEventListener('lostpointercapture', () => {
      pointer = null;
      row.classList.remove('dragging');
    });
    row.addEventListener('dragstart', event => event.preventDefault());
    if ('ResizeObserver' in window) {
      const resize = new ResizeObserver(update);
      resize.observe(row);
      resize.observe(track);
    } else window.addEventListener('resize', update, { passive: true });
    update();
  }
})();
