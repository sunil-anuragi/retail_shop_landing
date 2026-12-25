import { Reveal } from '@/components/ui/Reveal';

export function Staff() {
  return (
    <section id="staff" className="band">
      <h2>Staff see only what their job needs</h2>
      <Reveal className="roles" targets=":scope > div" from={{ y: 20, opacity: 0, stagger: 0.1 }}>
        <div><h3>Cashier</h3><p>Bills, customers, past sales and their own shift. Discounts above the limit you set need a manager’s PIN.</p></div>
        <div><h3>Manager</h3><p>Everything a cashier does, plus stock, purchases, suppliers, expenses, returns and reports.</p></div>
        <div><h3>Owner</h3><p>Everything, plus shop settings, GST export and an audit log that shows if a past entry was altered.</p></div>
      </Reveal>
    </section>
  );
}
