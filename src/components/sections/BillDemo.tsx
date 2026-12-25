'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { ProductIcon } from '@/components/ui/ProductIcon';
import { products, tenders } from '@/data/products';
import { billTotals, changeQty, lineAmount, type CartLine } from '@/lib/bill';
import { gsap, MOTION_OK } from '@/lib/gsap';
import { rupees } from '@/lib/money';

const firstBill: CartLine[] = [{ item: 0, qty: 1000 }, { item: 2, qty: 750 }, { item: 4, qty: 1000 }];

/** The phone and printer in the hero: tap an item and it lands on the bill. */
export function BillDemo() {
  const [cart, setCart] = useState(firstBill);
  const [tender, setTender] = useState<string>('UPI');
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const paper = useRef<HTMLDivElement>(null);
  const printer = useRef<HTMLDivElement>(null);
  const totalText = useRef<HTMLElement>(null);
  const totalTween = useRef<gsap.core.Tween | null>(null);
  // What the bill looked like just before a tap, for the animation that follows it.
  const before = useRef<{ total: number; height: number; added: number | null } | null>(null);

  const totals = billTotals(cart);
  const total = totals.total;

  const change = (item: number, by: number) => {
    before.current = { total, height: paper.current!.offsetHeight, added: by > 0 ? item : null };
    const next = changeQty(cart, item, by);
    // The − button is about to disappear with its line, so move focus somewhere useful.
    if (!next.some(line => line.item === item)) tiles.current[item]?.focus({ preventScroll: true });
    setCart(next);
  };

  // The paper feeds out, the total counts up and the item flies to the bill.
  useLayoutEffect(() => {
    const was = before.current;
    before.current = null;
    totalTween.current?.kill();
    totalText.current!.textContent = rupees(total);
    if (!was || !window.matchMedia(MOTION_OK).matches) return;

    const count = { v: was.total };
    totalTween.current = gsap.to(count, {
      v: total,
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => {
        if (totalText.current) totalText.current.textContent = rupees(Math.round(count.v / 100) * 100);
      },
    });
    const grew = paper.current!.offsetHeight - was.height;
    if (grew > 0) gsap.fromTo(paper.current, { y: grew }, { y: 0, duration: 0.4, ease: 'steps(6)', overwrite: true });
    if (was.added !== null) flyToPrinter(tiles.current[was.added]?.querySelector('svg'), printer.current);
  }, [cart, total]);

  return (
    <div className="stage">
      <div className="phone">
        <div className="screen">
          <p className="app"><b>New bill</b><span>Counter A</span></p>
          <div id="items" role="group" aria-label="Tap an item to bill it">
            {products.map((product, i) => (
              <button key={product.icon} ref={node => { tiles.current[i] = node; }} type="button" onClick={() => change(i, product.step)}>
                <ProductIcon name={product.icon} />
                <span>{product.name}</span>
                <b>{`₹${product.price / 100}${product.unit === 'kg' ? '/kg' : ''}`}</b>
              </button>
            ))}
          </div>
          <fieldset id="tenders">
            <legend>Paid by</legend>
            {tenders.map(name => (
              <label key={name}>
                <input type="radio" name="tender" checked={tender === name} onChange={() => setTender(name)} />
                {name}
              </label>
            ))}
          </fieldset>
          <button id="clear" type="button" onClick={() => setCart([])}>Start a new bill</button>
        </div>
      </div>

      <div className="printer">
        <div className="feed">
          <div className="paper" ref={paper}>
            <p className="shop">Sample Kirana Store</p>
            <div className="pair dash"><span>Bill</span><b>KR-A26-000124</b></div>
            <ul id="lines">
              {cart.map(line => <BillLine key={line.item} line={line} onChange={change} />)}
              {!cart.length && <li className="empty">No items yet. Tap one to add it.</li>}
            </ul>
            <div id="sums" className="dash">
              <div className="pair"><span>Taxable value</span><span>{rupees(totals.taxable)}</span></div>
              <div className="pair"><span>CGST</span><span>{rupees(totals.cgst)}</span></div>
              <div className="pair"><span>SGST</span><span>{rupees(totals.sgst)}</span></div>
              <div className="pair"><span>Round off</span><span>{(totals.round < 0 ? '−' : '') + rupees(Math.abs(totals.round))}</span></div>
            </div>
            <div className="total dash">
              <span>Total</span>
              <strong ref={totalText} aria-hidden="true">{rupees(total)}</strong>
              <span className="sr" aria-live="polite">{rupees(total)}</span>
            </div>
            <p className="paid">Paid by <span>{tender}</span></p>
          </div>
        </div>
        <div className="body" ref={printer} aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}

function BillLine({ line, onChange }: { line: CartLine; onChange: (item: number, by: number) => void }) {
  const { name, unit, rate, step } = products[line.item];
  const qty = unit === 'kg' ? (line.qty / 1000).toFixed(3) : line.qty / 1000;
  return (
    <li>
      <b>{name}</b>
      <b>{rupees(lineAmount(line))}</b>
      <small>{`${qty} ${unit}, GST ${rate}%`}</small>
      <span className="qty">
        <button type="button" aria-label={`Less ${name}`} onClick={() => onChange(line.item, -step)}>−</button>
        <button type="button" aria-label={`More ${name}`} onClick={() => onChange(line.item, step)}>+</button>
      </span>
    </li>
  );
}

function flyToPrinter(icon: SVGSVGElement | null | undefined, printer: HTMLElement | null) {
  if (!icon || !printer) return;
  const from = icon.getBoundingClientRect();
  const to = printer.getBoundingClientRect();
  if (to.top > window.innerHeight) return;
  const fly = icon.cloneNode(true) as SVGSVGElement;
  fly.classList.add('fly');
  document.body.append(fly);
  gsap.timeline({ onComplete: () => fly.remove() })
    .set(fly, { x: from.x, y: from.y })
    .to(fly, { x: to.x + to.width / 2 - 23, duration: 0.5, ease: 'power1.in' })
    .to(fly, { y: to.y - 20, duration: 0.5, ease: 'back.in(1.6)' }, '<')
    .to(fly, { scale: 0.3, opacity: 0, duration: 0.15 }, '-=0.12');
}
