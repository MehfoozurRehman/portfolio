// Always render the content. Only the decorative sketches replay above the fold.
if (!reduce.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add('arrive');
          observer.unobserve(e.target);
        }
    },
    { rootMargin: '0px 0px 28px 0px' },
  );
  for (const el of $$('.spread,.short,.memory,.photoline,.role,.duo,.demo,#reviews figure,#contact>.wrap')) {
    if (el.getBoundingClientRect().top > innerHeight) observer.observe(el);
  }
  for (const drawing of $$('.note')) observer.observe(drawing);
}

// A return to the desk brings back the steam without running an idle loop.
$('.desk-scene')?.addEventListener('pointerenter', () => {
  if (reduce.matches) return;
  const wisps = $('.steam').getAnimations({ subtree: true });
  if (wisps.every((wisp) => wisp.playState === 'finished')) {
    for (const wisp of wisps) wisp.play();
  }
});

// Match the visible sketch to the case study, including on browser Back.
// Only name it for the snapshot so offscreen projects never fly across the page.
function pairSketch(transition, otherPage) {
  if (!transition || !otherPage || reduce.matches) return;
  const slug = new URL(otherPage).pathname.replace(/\.html$/, '');
  const card = $$('.spread, .short').find((a) => a.pathname.replace(/\.html$/, '') === slug);
  if (!card) return;
  const art = $('.vista', card);
  const { top, bottom } = art.getBoundingClientRect();
  if (top >= innerHeight || bottom <= 0) return;
  art.style.viewTransitionName = 'project-sketch';
  transition.finished.finally(() => art.style.removeProperty('view-transition-name'));
}
if ($('#work')) {
  window.addEventListener('pageswap', (event) =>
    pairSketch(event.viewTransition, event.activation?.entry?.url),
  );
  window.addEventListener('pagereveal', (event) =>
    pairSketch(event.viewTransition, window.navigation?.activation?.from?.url),
  );
}
const memories = $$('.memory');
if (memories.length) {
  const pictures = $$('.story-art .recollection');
  const choose = (i) => {
    pictures.forEach((el, j) => el.classList.toggle('lit', j === i));
    memories.forEach((el, j) => el.classList.toggle('lit', i === j));
  };
  choose(0);
  const watcher = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) choose(Number(e.target.dataset.moment));
    },
    { rootMargin: '-42% 0px -42% 0px' },
  );
  memories.forEach((el) => watcher.observe(el));
}
