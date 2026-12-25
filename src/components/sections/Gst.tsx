import { Reveal } from '@/components/ui/Reveal';

const rows = [
  { rate: '0%', taxable: '₹8,500', cgst: '₹0', sgst: '₹0' },
  { rate: '5%', taxable: '₹40,000', cgst: '₹1,000', sgst: '₹1,000' },
  { rate: '18%', taxable: '₹12,000', cgst: '₹1,080', sgst: '₹1,080' },
];

export function Gst() {
  return (
    <section id="gst" className="band">
      <h2>GST totals ready for your accountant</h2>
      <p className="lead">Prices can include GST. Each bill works out the taxable value, CGST and SGST, or IGST for a customer in another state.</p>
      <div className="two wide">
        <Reveal targets="tbody tr, tfoot tr" from={{ y: 14, opacity: 0, stagger: 0.09 }}>
          <table>
            <caption>Rate-wise summary, sample month</caption>
            <thead><tr><th scope="col">Rate</th><th scope="col">Taxable</th><th scope="col">CGST</th><th scope="col">SGST</th></tr></thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.rate}><th scope="row">{row.rate}</th><td>{row.taxable}</td><td>{row.cgst}</td><td>{row.sgst}</td></tr>
              ))}
            </tbody>
            <tfoot><tr><th scope="row">Total</th><td>₹60,500</td><td>₹2,080</td><td>₹2,080</td></tr></tfoot>
          </table>
        </Reveal>
        <div>
          <h3>What you get each month</h3>
          <ul className="plain">
            <li>B2B invoices with customer GSTIN</li>
            <li>B2C summary by rate</li>
            <li>HSN summary</li>
            <li>CSV export for the owner</li>
          </ul>
          <p>These are summaries. The software does not file returns or create e-invoices or e-way bills.</p>
        </div>
      </div>
    </section>
  );
}
