import { BillDemo } from './BillDemo';

export function Hero() {
  return (
    <section className="hero band">
      <div className="pitch">
        <h1>GST billing for your shop counter</h1>
        <p>Scan the item, take the payment, hand over the bill. Stock, khata and GST totals update from the same sale.</p>
        <div className="row">
          <a className="btn" href="#demo">Ask for a demo</a>
          <a className="btn line" href="#features">See what it does</a>
        </div>
      </div>
      <BillDemo />
      <p className="note">Tap a product to bill it. Sample shop, items and prices.</p>
    </section>
  );
}
