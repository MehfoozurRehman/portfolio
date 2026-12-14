// Small local examples. No project data or external services are used.
export const comparison = `<div class="compare-view"><div class="wipe"><img src="assets/dsme.webp" loading="lazy" alt="Later DSME homepage with a mobile product"><img src="assets/dsme-early.webp" loading="lazy" alt="Original illustrated DSME homepage"><span>↔</span><input type="range" min="0" max="100" value="50" aria-label="Portion of earlier design shown"></div><div class="captions"><span>Earlier design</span><span>Later design</span></div></div>`;
const range = (id, label, min, max, value, step, display) =>
  `<label for="${id}">${label}<output id="${id}-value" for="${id}">${display}</output></label><input type="range" id="${id}" min="${min}" max="${max}" value="${value}" step="${step}">`;
const row = (name, id, text) => `<div><span>${name}</span><b id="${id}">${text}</b></div>`;
const calc = (controls, lines) =>
  `<div class="calc">${controls}<div class="totals" aria-live="polite">${lines}</div></div>`;
const options = (buttons, initial) =>
  `<div class="demo-controls">${buttons.map(([label, result]) => `<button data-result="${result}">${label}</button>`).join('')}</div><div class="response" role="status">${initial}</div>`;
const examples = {
  schooliee: [
    'Split a family payment',
    'Two siblings owe Rs 3,000 and Rs 2,000. Move the slider to pay Sara’s fees first, then Ali’s. Anything above Rs 5,000 stays with the family as an advance.',
    calc(
      range('payment', 'Parent pays', 0, 6500, 4000, 250, 'Rs 4,000'),
      row('Sara still owes', 'sara', 'Rs 0') +
        row('Ali still owes', 'ali', 'Rs 1,000') +
        row('Family advance', 'credit', 'Rs 0'),
    ),
  ],
  leadprofit: [
    'When does a sale become a loss?',
    'The item costs $20 and the marketplace takes $6. Try a different shipping cost or sale price to see what the seller keeps.',
    calc(
      range('price', 'Sale price', 20, 70, 40, 1, '$40') + range('shipping', 'Shipping', 0, 20, 4, 1, '$4'),
      row('Profit per sale', 'profit', '$10') + row('Margin', 'margin', '25%'),
    ),
  ],
  dsme: [
    'See the redesign',
    'Drag the divider to go from the original illustration to the product-led homepage.',
    comparison,
  ],
  risala: [
    'How busy are those inboxes?',
    'Try twenty addresses that each receive just two messages a month. Change the volume to see how a usage-based model compares with a flat mailbox fee.',
    calc(
      range('addresses', 'Mailboxes', 1, 50, 20, 1, '20') +
        range('volume', 'Emails per address each month', 1, 20, 2, 1, '2'),
      row('Flat plan per month', 'fixed', '$60') +
        row('Flat plan per year', 'annual', '$720') +
        row('Monthly traffic', 'traffic', '40 emails') +
        row('Usage model per year', 'usage', '$0.65'),
    ) +
      '<p class="hint">Sample rates only. The flat plan assumes $3 per mailbox each month. The usage model assumes $0.10 per 1,000 messages plus $0.05 monthly for storage. Actual AWS costs vary. <a href="https://aws.amazon.com/ses/pricing/" target="_blank" rel="noopener">See Amazon SES pricing ↗</a></p>',
  ],
  aida: [
    'Which side are you on?',
    'Choose a visitor to see how the starting point changes.',
    options(
      [
        ['I’m hiring', 'Describe the role and the skills you need to get a shortlist of candidates.'],
        [
          'I’m looking for work',
          'Share your skills and experience so employers can consider you for relevant roles.',
        ],
      ],
      'Choose a path to get started.',
    ),
  ],
  mobile: [
    'One trip, three people',
    'Choose a role to see which part of this sample shipment matters to each person.',
    options(
      [
        ['Broker', 'Load 28 · Compare two bids and assign a truck.'],
        ['Driver', 'Trip 28 · Collect the shipment at Dock 4 at 9 am.'],
        ['Shipper', 'Order 28 · Track the assigned truck on the map and check delivery status.'],
      ],
      'Lahore to Faisalabad · Select a role to see the trip.',
    ),
  ],
  gateway: [
    'At the counter',
    'Add two sample payments, then process the queue one receipt at a time.',
    `<div class="demo-controls"><button id="enqueue">Record payment</button><button disabled id="send">Send next</button></div><div class="response" role="status">No receipts waiting.</div>`,
  ],
};
export function demo(id) {
  const [title, summary, widget] = examples[id];
  return `<div class="demo"><div><small>Interactive example</small><h2>${title}</h2><p>${summary}</p>${['dsme', 'risala'].includes(id) ? '' : '<p class="hint">Simulation with sample data. Nothing is sent.</p>'}</div><div>${widget}</div></div>`;
}
