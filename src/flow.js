// Keep the document as the scroller so sticky artwork, focus and browser history still work.
{
  let frame = 0;
  let wheel = null;

  const clamp = (y) => Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight));
  const move = (top) => window.scrollTo({ top, behavior: 'instant' });

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    wheel = null;
  }

  // Integrate at subpixel precision. Rounding each frame would stall the tail on high refresh displays.
  function glide(now) {
    const elapsed = Math.max(0, now - wheel.last);
    wheel.last = now;
    wheel.position += (wheel.target - wheel.position) * (1 - Math.exp(-elapsed / 118));
    if (Math.abs(wheel.target - wheel.position) < 0.65) {
      move(wheel.target);
      stop();
      return;
    }
    move(wheel.position);
    frame = requestAnimationFrame(glide);
  }

  function onWheel(event) {
    const { deltaMode, deltaX, deltaY } = event;
    // Leave fine trackpad gestures, horizontal movement, zoom and form controls to the browser.
    if (
      reduce.matches ||
      !event.cancelable ||
      event.defaultPrevented ||
      event.ctrlKey ||
      event.shiftKey ||
      event.metaKey ||
      event.altKey ||
      deltaX ||
      !deltaY ||
      event.target.closest?.('input,select,textarea,[data-native]') ||
      (!deltaMode && (Math.abs(deltaY) < 24 || (!Number.isInteger(deltaY) && Math.abs(deltaY) < 40)))
    ) {
      stop();
      return;
    }

    const distance = deltaY * (deltaMode === 1 ? 18 : deltaMode === 2 ? innerHeight : 1);
    // A reversal should move immediately, even halfway through a long glide.
    if (!wheel || Math.sign(distance) !== Math.sign(wheel.target - wheel.position)) {
      stop();
      wheel = { position: scrollY, target: scrollY, last: performance.now() };
    }
    wheel.target = clamp(wheel.target + distance);
    if (wheel.target === wheel.position) {
      stop();
      return;
    }
    event.preventDefault();
    if (!frame) frame = requestAnimationFrame(glide);
  }

  function onJump(event) {
    if (
      reduce.matches ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target.closest?.('a[href^="#"]:not([target]):not([download])');
    if (!link || link.classList.contains('skip')) return;
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;

    stop();
    const from = scrollY;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const to = clamp(from + section.getBoundingClientRect().top - padding);
    const distance = to - from;
    if (Math.abs(distance) < 2) return;

    // Other documents, skip links and history traversal retain normal browser navigation.
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    event.preventDefault();
    const start = performance.now();
    const duration = Math.min(1150, 360 + 9 * Math.sqrt(Math.abs(distance)));
    function jump(now) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = t * t * t * (10 + t * (6 * t - 15));
      move(from + distance * eased);
      if (t < 1) {
        frame = requestAnimationFrame(jump);
        return;
      }
      frame = 0;
      // Put the next Tab at the destination without triggering a second scroll.
      const temporary = !section.hasAttribute('tabindex');
      if (temporary) section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
      if (temporary) section.removeAttribute('tabindex');
    }
    frame = requestAnimationFrame(jump);
  }

  window.addEventListener('wheel', onWheel, { passive: false });
  document.addEventListener('click', onJump);
  for (const event of [
    'keydown',
    'pointerdown',
    'touchstart',
    'resize',
    'pagehide',
    'hashchange',
    'popstate',
  ])
    window.addEventListener(event, stop, { passive: true });
  reduce.addEventListener('change', stop);
}
