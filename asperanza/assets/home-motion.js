(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('#hero');
  const silhouette = hero.querySelector('.ah3-sil');
  const shell = document.querySelector('[data-gallery-scroll]');
  const stage = shell.querySelector('.gallery-stage');
  const cards = [...stage.querySelectorAll('[data-gallery-card]')];
  const count = document.querySelector('#gallery-count');
  const fill = document.querySelector('#gallery-progress-fill');
  const instruction = document.querySelector('#gallery-instruction');
  const enoughHeight = matchMedia('(min-height: 580px)');
  const clamp = (value, min, max) => Math.min(max, Math.max(value, min));
  let heroVisible = true;
  let stageVisible = false;
  let frame = 0;
  let previousCount = -1;
  let photoHeights = [];

  function update() {
    frame = 0;
    if (heroVisible && !reduced.matches) {
      const rect = hero.getBoundingClientRect();
      const header = document.querySelector('#site-header').offsetHeight;
      const progress = clamp((header - rect.top) / rect.height, 0, 1);
      silhouette.style.transform = `translate3d(${-progress * rect.width * .76}px,${progress * 12}px,0)`;
    }
    if (!stageVisible) return;
    const develop = !reduced.matches && enoughHeight.matches;
    let progress = 1;
    if (develop) {
      const pin = document.querySelector('#site-header').offsetHeight + 12;
      const travel = shell.offsetHeight - stage.offsetHeight;
      progress = clamp((pin - shell.getBoundingClientRect().top) / Math.max(1, travel), 0, 1);
    }
    let visible = 0;
    cards.forEach((card, index) => {
      const portion = clamp((progress * (cards.length + .65) - index) / 1.65, 0, 1);
      const eased = portion * portion * (3 - 2 * portion);
      const value = Math.round(eased * 1000);
      if (card.dataset.developed !== String(value)) {
        card.dataset.developed = String(value);
        card.style.setProperty('--develop', `${value / 10}%`);
        card.style.setProperty('--scan-y', `${eased * photoHeights[index]}px`);
        card.style.setProperty('--scan-opacity', value > 0 && value < 1000 ? '1' : '0');
      }
      if (value >= 1000) visible++;
    });
    if (previousCount !== visible) {
      count.textContent = String(visible).padStart(2,'0');
      instruction.textContent = visible === cards.length ? 'Photographs from Asperanza' : 'Scroll to develop the photographs';
      previousCount = visible;
    }
    if (fill) fill.style.transform = `scaleX(${progress})`;
  }

  function schedule() {
    if (!frame && (heroVisible || stageVisible)) frame = requestAnimationFrame(update);
  }
  function measure() {
    shell.classList.toggle('is-developing', !reduced.matches && enoughHeight.matches);
    shell.style.setProperty('--photo-height', `${stage.offsetHeight}px`);
    photoHeights = cards.map(card => card.offsetHeight);
    cards.forEach(card => delete card.dataset.developed);
    if (reduced.matches) silhouette.style.removeProperty('transform');
    schedule();
  }
  new ResizeObserver(measure).observe(stage);
  new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; schedule(); }).observe(hero);
  new IntersectionObserver(([entry]) => { stageVisible = entry.isIntersecting; schedule(); }, {rootMargin:'100px'}).observe(shell);
  reduced.addEventListener('change', measure);
  enoughHeight.addEventListener('change', measure);
  addEventListener('scroll', schedule, {passive:true});
  measure();
})();

// Keep remote asset recovery independent of scroll animation.
document.querySelectorAll('img[data-fallbacks]').forEach(image => {
  const sources = image.dataset.fallbacks.split('|').filter(Boolean);
  const advance = () => {
    const next = sources.shift();
    if (next) {
      image.removeAttribute('srcset');
      image.src = next;
    } else {
      image.removeEventListener('error', advance);
      const replacement = document.querySelector('[data-gallery-card] img');
      if (replacement && image.closest('.college-photo')) {
        image.src = replacement.src;
        image.alt = replacement.alt;
      }
    }
  };
  image.addEventListener('error', advance);
  if (image.complete && !image.naturalWidth) advance();
});
