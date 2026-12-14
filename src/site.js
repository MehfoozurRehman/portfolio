const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const menu = $('#menu'),
  toggle = $('.toggle');
function openMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
}
toggle.onclick = () => openMenu(!menu.classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!toggle.contains(e.target)) openMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    openMenu(false);
    toggle.focus();
  }
});
for (const slider of $$('[data-slider]')) {
  const slides = $$('[data-slide]', slider);
  const buttons = $$('[data-select]', slider);
  let current = 0;
  function go(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach((el, k) => (el.hidden = k !== current));
    buttons.forEach((el, k) => el.setAttribute('aria-pressed', k === current));
  }
  buttons.forEach((el, i) => (el.onclick = () => go(i)));
  $$('[data-step]', slider).forEach((el) => (el.onclick = () => go(current + Number(el.dataset.step))));
}
const wipe = $('.wipe input');
if (wipe) wipe.oninput = () => wipe.parentNode.style.setProperty('--split', wipe.value + '%');
// Sample data only. Each case page has one calculator.
const bindCalculator = (selector, render) => {
  const controls = $$(selector);
  if (!controls.length) return;
  const update = () => render(...controls.map((input) => Number(input.value)));
  controls.forEach((input) => input.addEventListener('input', update));
  update();
};
function show(id, value) {
  const el = $('#' + id);
  el.textContent = value;
  if (el.tagName === 'OUTPUT') $('#' + el.htmlFor[0]).setAttribute('aria-valuetext', value);
}
const rupees = (n) => 'Rs ' + n.toLocaleString('en-US');
bindCalculator('#payment', (paid) => {
  show('payment-value', rupees(paid));
  show('sara', rupees(Math.max(3000 - paid, 0)));
  show('ali', rupees(Math.min(2000, Math.max(5000 - paid, 0))));
  show('credit', rupees(Math.max(paid - 5000, 0)));
});
bindCalculator('#price,#shipping', (sale, shipping) => {
  const profit = sale - 26 - shipping;
  show('price-value', '$' + sale);
  show('shipping-value', '$' + shipping);
  show('profit', (profit < 0 ? '−' : '') + '$' + Math.abs(profit));
  show('margin', +((profit / sale) * 100).toFixed(1) + '%');
});
bindCalculator('#addresses,#volume', (count, volume) => {
  show('addresses-value', count);
  show('volume-value', volume);
  show('fixed', '$' + count * 3);
  show('annual', '$' + count * 36);
  show('usage', '$' + ((count * volume * 0.0001 + 0.05) * 12).toFixed(2));
  show('traffic', count * volume + (count * volume === 1 ? ' email' : ' emails'));
});
const copy = $('#copy');
if (copy)
  copy.onclick = async () => {
    const email = $('.address a').textContent;
    try {
      await navigator.clipboard.writeText(email);
      $('#feedback').textContent = 'Email copied';
    } catch {
      getSelection().selectAllChildren($('.address a'));
      $('#feedback').textContent = 'Email selected. Copy to clipboard.';
    }
  };
const time = $('time');
if (time) {
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
  });
  const tick = () => {
    time.textContent = clock.format(new Date());
    const hour = Number(time.textContent.slice(0, 2));
    document.body.classList.toggle('evening', hour >= 18 || hour < 6);
  };
  tick();
  setInterval(tick, 30000);
}
const send = $('#send'),
  queue = [];
let receipt = 1042;
if (send) {
  const status = $('.response');
  function update(note) {
    send.disabled = !queue.length;
    status.textContent =
      note + ' · ' + (queue.length ? 'Waiting in order: ' + queue.join(', ') : 'Queue empty.');
  }
  $('#enqueue').onclick = () => {
    const id = '#' + receipt++;
    queue.push(id);
    update('Recorded ' + id);
  };
  send.onclick = () => {
    if (queue.length) update('Sent receipt ' + queue.shift());
  };
}
for (const option of $$('[data-result]'))
  option.onclick = () => {
    for (const sibling of $$('[data-result]')) sibling.setAttribute('aria-pressed', sibling === option);
    $('.response').textContent = option.dataset.result;
  };
