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

// On small screens each drawing scrolls past. The sticky desktop scene instead
// gets its timing from the active paragraph in the story.
if (!reduce.matches && 'IntersectionObserver' in window) {
  const threshold = 0.35;
  const inView = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < threshold) continue;
        entry.target.classList.replace('waiting', 'ink');
        inView.unobserve(entry.target);
      }
    },
    { threshold },
  );
  for (const drawing of $$('.story-art, .accents')) {
    if (drawing.parentElement.closest('.story-art')) continue;
    drawing.classList.add('waiting');
    inView.observe(drawing);
  }
}

// Replay only on a deliberate return. Let an in-progress drawing finish.
for (const scene of $$('.spread, .desk-scene')) {
  const details = $('.steam', scene) || $('.accents', scene);
  if (!details) continue;
  const replay = () => {
    if (reduce.matches) return;
    // The card's scale transition starts on the same pointer event.
    const marks = details.getAnimations({ subtree: true }).filter((effect) => effect.animationName);
    if (marks.every((mark) => mark.playState === 'finished')) {
      for (const mark of marks) mark.play();
    }
  };
  scene.addEventListener('pointerenter', replay);
  scene.addEventListener('focus', replay);
}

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
