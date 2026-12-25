import { OfflineDemo } from './OfflineDemo';

export function Offline() {
  return (
    <section id="offline" className="band">
      <div className="two">
        <div>
          <h2>Internet gone? Keep billing.</h2>
          <p>The phone app saves each bill on the device and sends it when the connection returns. A bill that is sent twice is still counted once.</p>
          <p>Credit sales need a connection, because the customer’s latest due has to be checked first.</p>
        </div>
        <OfflineDemo />
      </div>
    </section>
  );
}
