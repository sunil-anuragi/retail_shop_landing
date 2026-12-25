'use client';

import { useRef } from 'react';
import { Barcode } from '@/components/ui/Barcode';
import { ProductIcon } from '@/components/ui/ProductIcon';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

export function Features() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = root.current!;
    const mm = gsap.matchMedia(root);

    // The one pinned section: scrolling follows one sale through the shop.
    mm.add(`${MOTION_OK} and (min-width: 900px) and (min-height: 600px)`, () => {
      const steps = gsap.utils.toArray<HTMLElement>('.step');
      const show = (n: number) => steps.forEach((step, i) => step.classList.toggle('on', i === n));
      section.classList.add('pinned');
      ScrollTrigger.create({
        trigger: section,
        start: 'top 68px',
        end: '+=1500',
        pin: true,
        refreshPriority: 1, // measured first, so triggers further down include its extra scroll length
        onUpdate: self => show(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
      });
      return () => {
        section.classList.remove('pinned');
        show(0);
      };
    });

    mm.add(MOTION_OK, () => {
      gsap.fromTo('.beam', { y: -34 }, {
        y: 62,
        duration: 1.1,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
      });
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, { scope: root });

  // The wrapper keeps React's own node in place while GSAP wraps the pinned section.
  return (
    <div>
      <section id="features" className="band" ref={root}>
        <h2>One sale updates the whole shop</h2>
        <div className="story">
          <article className="step on">
            <div className="say"><h3>Scan the items</h3><p>Use the phone camera as a barcode scanner, or type a product name.</p></div>
            <div className="show scan" aria-hidden="true">
              <Barcode /><i className="beam" />
              <p className="entry"><span><ProductIcon name="atta" />Wheat atta 5 kg</span><b>₹265.00</b></p>
            </div>
          </article>
          <article className="step">
            <div className="say"><h3>Stock comes down</h3><p>Every sale, purchase and return moves stock. You get an alert at the reorder level you set.</p></div>
            <div className="show" aria-hidden="true">
              <p className="entry"><span><ProductIcon name="atta" />Wheat atta 5 kg</span><b><s>24</s> 23</b></p>
              <p className="entry"><span><ProductIcon name="dal" />Toor dal, loose</span><b><s>18.000</s> 17.250 kg</b></p>
              <p className="entry"><span><ProductIcon name="detergent" />Detergent 1 kg</span><b><s>9</s> 8</b></p>
              <p className="flag">Detergent has reached its reorder level of 8</p>
            </div>
          </article>
          <article className="step">
            <div className="say"><h3>Khata stays right</h3><p>Sell on credit up to each customer’s limit. Dues, payments and the full ledger are kept for you.</p></div>
            <div className="show" aria-hidden="true">
              <p className="entry"><span>Earlier due</span><b>₹1,200.00</b></p>
              <p className="entry"><span>This bill on credit</span><b>₹535.00</b></p>
              <p className="entry big"><span>Due now</span><b>₹1,735.00</b></p>
              <div className="meter"><i style={{ width: '57.8%' }} /></div>
              <p className="entry quiet"><span>Credit limit</span><b>₹3,000.00</b></p>
            </div>
          </article>
          <article className="step">
            <div className="say"><h3>GST is already worked out</h3><p>Taxable value, CGST and SGST from each bill add up to your monthly summary.</p></div>
            <div className="show" aria-hidden="true">
              <p className="entry"><span>0% on ₹120.00</span><b>₹0.00</b></p>
              <p className="entry"><span>5% on ₹252.38</span><b>₹12.62</b></p>
              <p className="entry"><span>18% on ₹127.12</span><b>₹22.88</b></p>
              <p className="entry big"><span>GST on this bill</span><b>₹35.50</b></p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
