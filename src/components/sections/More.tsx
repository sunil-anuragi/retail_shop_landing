import { Reveal } from '@/components/ui/Reveal';

const week = [46, 58, 41, 66, 72, 100, 84];

export function More() {
  return (
    <section id="more" className="band">
      <h2>Made for a busy counter</h2>
      <Reveal className="bento" targets="article" from={{ y: 28, opacity: 0, stagger: 0.07 }}>
        <article className="w2 purple">
          <div><h3>Split payments</h3><p>Record cash, UPI, card and credit, together on one bill if needed.</p></div>
          <Reveal className="split" decorative targets="span" from={{ scaleX: 0, transformOrigin: 'left', stagger: 0.15 }}>
            <span style={{ flex: 300 }}>Cash<b>₹300</b></span>
            <span style={{ flex: 235 }}>UPI<b>₹235</b></span>
          </Reveal>
        </article>
        <article className="gold">
          <div><h3>Loose items by weight</h3><p>Bill part of a kilo as easily as a packet.</p></div>
          <p className="scale" aria-hidden="true">0.350<small>kg</small></p>
        </article>
        <article>
          <div><h3>Hold a bill</h3><p>Serve the next customer, then pick it up again.</p></div>
          <div className="held" aria-hidden="true"><span>3 items<b>₹410</b></span><span>5 items<b>₹760</b></span></div>
        </article>
        <article>
          <div><h3>Print or share</h3><p>58 mm and 80 mm thermal rolls, or a PDF.</p></div>
          <div className="rolls" aria-hidden="true"><span>58</span><span>80</span></div>
        </article>
        <article>
          <div><h3>Purchases and suppliers</h3><p>Enter supplier bills, track what you owe and keep costs current.</p></div>
        </article>
        <article className="w2 tint">
          <div><h3>Reports and cash drawer</h3><p>Sales, estimated profit, stock value and top products. Open and close shifts, and record expenses.</p></div>
          <Reveal className="week" decorative targets="i" from={{ scaleY: 0, stagger: 0.06, duration: 0.6 }}>
            {week.map(height => <i key={height} style={{ height: `${height}%` }} />)}
          </Reveal>
        </article>
      </Reveal>
      <p className="fine">Figures shown are samples.</p>
    </section>
  );
}
