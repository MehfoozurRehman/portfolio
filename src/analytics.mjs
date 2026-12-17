// First-party plumbing for our existing, production-only Simple Analytics embed.
export const portfolioAnalytics = `
(() => {
  const optedOut = [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack]
    .some((value) => value === '1' || value === 'yes') || navigator.globalPrivacyControl === true;
  if (location.hostname !== 'mehfooz-ur-rehman.web.app' || optedOut) return;

  const allowed = new Set(["hero_inquiry_click","hero_work_click","offer_dashboard_click","offer_whatsapp_click","offer_expo_click","contact_email_click","contact_copy_email_click","case_demo_start"]);
  const pending = [];
  let ready = false, failed = false, demoStarted = false;

  function track(name) {
    if (!allowed.has(name) || failed) return;
    if (!ready) {
      if (pending.length < 16) pending.push(name);
      return;
    }
    try {
      window.sa_event(name);
    } catch {
      // Analytics never changes navigation, contact actions, or demos.
    }
  }

  function startDemo() {
    if (!demoStarted) {
      demoStarted = true;
      track('case_demo_start');
    }
  }

  document.addEventListener('click', (event) => {
    if (!event.isTrusted || event.button !== 0) return;
    const named = event.target.closest?.('[data-portfolio-event]');
    if (named) track(named.dataset.portfolioEvent);
    else if (event.target.closest?.('#try button:not(:disabled)')) startDemo();
  }, { capture: true, passive: true });

  document.addEventListener('input', (event) => {
    if (event.isTrusted && event.target.matches?.('#try input[type="range"]')) startDemo();
  }, { passive: true });

  const vendor = document.createElement('script');
  vendor.async = true;
  vendor.src = 'https://scripts.simpleanalyticscdn.com/latest.js';
  vendor.addEventListener('load', () => {
    ready = typeof window.sa_event === 'function';
    failed = !ready;
    for (const name of pending.splice(0)) track(name);
  }, { once: true });
  vendor.addEventListener('error', () => {
    failed = true;
    pending.length = 0;
  }, { once: true });
  document.head.appendChild(vendor);
})();
`;
