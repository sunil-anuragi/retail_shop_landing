import { site } from '@/config/site';
import { DemoForm } from './DemoForm';

export function Demo() {
  return (
    <section id="demo" className="band">
      <div className="two">
        <div>
          <h2>See it with your own products</h2>
          <p>Tell us what you sell and how many counters you have. We’ll show you a bill the way your shop would make it.</p>
          <p id="direct">
            {site.phone && <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}>Call {site.phone}</a>}
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          </p>
        </div>
        <DemoForm />
      </div>
    </section>
  );
}
