{
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => {
  const n = document.createElement(tag);
  if (text !== undefined) n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
const rupees = paise => '₹' + (paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---- Sample bill ----
   Money is in paise and quantity in thousandths, with the same rounding as
   retail_shop/lib/util/tax_engine.dart (GST-inclusive prices, same state). */
const items = [
  { name: 'Wheat atta 5 kg', price: 26500, rate: 5, unit: 'pcs', step: 1000 },
  { name: 'Butter 500 g', price: 27500, rate: 5, unit: 'pcs', step: 1000 },
  { name: 'Toor dal, loose', price: 16000, rate: 0, unit: 'kg', step: 250 },
  { name: 'Masala noodles', price: 6000, rate: 5, unit: 'pcs', step: 1000 },
  { name: 'Detergent 1 kg', price: 15000, rate: 18, unit: 'pcs', step: 1000 },
  { name: 'Glucose biscuits', price: 3000, rate: 5, unit: 'pcs', step: 1000 },
];
const cart = new Map([[0, 1000], [2, 750], [4, 1000]]);
const divRound = (a, b) => Math.floor((2 * a + b) / (2 * b));

function bill() {
  const t = { taxable: 0, cgst: 0, sgst: 0 };
  for (const [i, qty] of cart) {
    const net = divRound(qty * items[i].price, 1000);
    const taxable = divRound(net * 100, 100 + items[i].rate);
    const cgst = divRound(net - taxable, 2);
    t.taxable += taxable;
    t.cgst += cgst;
    t.sgst += net - taxable - cgst;
  }
  const exact = t.taxable + t.cgst + t.sgst;
  t.total = divRound(exact, 100) * 100;
  t.round = t.total - exact;
  return t;
}

function change(i, by) {
  const qty = (cart.get(i) || 0) + by;
  const before = { total: bill().total, height: $('paper').offsetHeight };
  if (qty > 0) cart.set(i, qty); else cart.delete(i);
  draw();
  // motion.js listens for this; the page works the same without it.
  document.dispatchEvent(new CustomEvent('bill', { detail: {
    item: by > 0 ? i : -1, from: before.total, to: bill().total, grew: $('paper').offsetHeight - before.height,
  } }));
}

function draw() {
  $('lines').replaceChildren(...[...cart].map(([i, qty]) => {
    const it = items[i], li = el('li'), box = el('span', undefined, 'qty');
    const amount = `${it.unit === 'kg' ? (qty / 1000).toFixed(3) : qty / 1000} ${it.unit}, GST ${it.rate}%`;
    for (const [sign, by, word] of [['−', -it.step, 'Less'], ['+', it.step, 'More']]) {
      const b = el('button', sign);
      b.type = 'button';
      b.setAttribute('aria-label', `${word} ${it.name}`);
      b.onclick = () => {
        change(i, by);
        const again = [...document.querySelectorAll('.qty button')].find(x => x.ariaLabel === b.ariaLabel);
        (again || $('items').children[i]).focus({ preventScroll: true });
      };
      box.append(b);
    }
    li.append(el('b', it.name), el('b', rupees(divRound(qty * it.price, 1000))), el('small', amount), box);
    return li;
  }));
  if (!cart.size) $('lines').append(el('li', 'No items yet. Tap one to add it.', 'empty'));

  const t = bill();
  $('sums').replaceChildren(...[
    ['Taxable value', rupees(t.taxable)], ['CGST', rupees(t.cgst)], ['SGST', rupees(t.sgst)],
    ['Round off', (t.round < 0 ? '−' : '') + rupees(Math.abs(t.round))],
  ].map(([k, v]) => {
    const row = el('div', undefined, 'pair');
    row.append(el('span', k), el('span', v));
    return row;
  }));
  $('total').textContent = rupees(t.total);
  $('say').textContent = rupees(t.total);
}

items.forEach((it, i) => {
  const b = el('button');
  b.type = 'button';
  b.insertAdjacentHTML('beforeend', `<svg aria-hidden="true"><use href="#p${i}"/></svg>`);
  b.append(el('span', it.name), el('b', `₹${it.price / 100}${it.unit === 'kg' ? '/kg' : ''}`));
  b.onclick = () => change(i, it.step);
  $('items').append(b);
});
['Cash', 'UPI', 'Card', 'Credit'].forEach((name, i) => {
  const label = el('label', name), input = el('input');
  Object.assign(input, { type: 'radio', name: 'tender', id: 'tender' + i, checked: i === 1 });
  input.onchange = () => { $('paid').textContent = name; };
  if (input.checked) $('paid').textContent = name;
  label.prepend(input);
  $('tenders').append(label);
});
window.rupees = rupees;
$('clear').onclick = () => { cart.clear(); draw(); };
draw();

/* ---- Offline example ---- */
const amounts = [34500, 12000, 8900, 56000, 21000];
let online = false, made = 2, number = 131;
let bills = [{ amount: 48500, no: 131 }, { amount: 34500 }, { amount: 12000 }];

function drawQueue() {
  if (online) for (const b of bills) b.no ??= ++number;
  $('net').setAttribute('aria-checked', online);
  $('queue').replaceChildren(...bills.slice(-3).reverse().map(b => {
    const li = el('li', undefined, b.no ? 'ok' : '');
    li.append(el('span', b.no ? `KR-A26-${String(b.no).padStart(6, '0')}` : 'New bill'), el('b', rupees(b.amount)),
      el('small', b.no ? 'Sent' : 'Saved on this phone. Number comes after sending.'));
    return li;
  }));
  const waiting = bills.filter(b => !b.no).length;
  $('state').textContent = waiting ? `${waiting} ${waiting === 1 ? 'bill' : 'bills'} waiting for internet` : 'All bills sent';
}
$('net').onclick = () => { online = !online; drawQueue(); document.dispatchEvent(new CustomEvent('net', { detail: online })); };
$('make').onclick = () => { bills.push({ amount: amounts[made++ % amounts.length] }); drawQueue(); };
drawQueue();

/* ---- Menu on small screens ---- */
const menu = open => {
  $('nav').classList.toggle('open', open);
  $('menu').setAttribute('aria-expanded', open);
};
$('menu').onclick = () => menu(!$('nav').classList.contains('open'));
$('nav').onclick = e => { if (e.target.closest('a')) menu(false); };
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('nav').classList.contains('open')) { menu(false); $('menu').focus(); }
});

/* ---- Barcode picture ---- */
let x = 10, bars = '';
for (const w of '3121132211312213112231121321131221132113') {
  if (x > 305) break;
  bars += `<rect x="${x}" y="8" width="${w * 2.4}" height="134"/>`;
  x += w * 2.4 + 4.2;
}
$('bars').innerHTML = bars;

/* ---- Contact ---- */
const site = window.SITE || {};
const wa = (site.whatsapp || '').replace(/\D/g, '');
const link = (href, text) => { const a = el('a', text); a.href = href; return a; };
if (site.loginUrl) { $('login').href = site.loginUrl; $('login').hidden = false; }
if (site.phone) $('direct').append(link('tel:' + site.phone.replace(/[^\d+]/g, ''), 'Call ' + site.phone));
if (site.email) $('direct').append(link('mailto:' + site.email, site.email));
if (wa) $('send').textContent = 'Send on WhatsApp';
$('year').textContent = new Date().getFullYear();

$('form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = [
    'I would like a demo of Retail Billing.',
    `Name: ${f.get('name')}`, `Shop: ${f.get('shop')}`, `Phone: ${f.get('phone')}`,
    f.get('msg') && `We sell: ${f.get('msg')}`,
  ].filter(Boolean).join('\n');
  if (wa) {
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    $('sent').textContent = 'WhatsApp is opening with your message. Press send there to finish.';
  } else if (site.email) {
    location.href = `mailto:${site.email}?subject=${encodeURIComponent('Demo request')}&body=${encodeURIComponent(text)}`;
    $('sent').textContent = 'Your email app is opening with your message. Press send there to finish.';
  } else {
    $('sent').textContent = 'Not sent: this site has no contact details yet. Add them in js/config.js.';
  }
};
}
