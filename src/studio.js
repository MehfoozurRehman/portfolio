// Only animate below-fold elements, and never hold the page waiting for JS.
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
