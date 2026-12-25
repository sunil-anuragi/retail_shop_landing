'use client';

import { useReducer, useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { rupees } from '@/lib/money';

/** `no` is the invoice number, given only once the bill has been sent. */
type Bill = { amount: number; no?: number };
type State = { online: boolean; bills: Bill[] };

const FIRST_NUMBER = 131;
const amounts = [34500, 12000, 8900, 56000, 21000];
const start: State = {
  online: false,
  bills: [{ amount: 48500, no: FIRST_NUMBER }, { amount: 34500 }, { amount: 12000 }],
};

// Bills are sent in the order they were made, so a bill's number follows from its position.
const send = (bills: Bill[]) => bills.map((bill, i) => ({ ...bill, no: FIRST_NUMBER + i }));

function reducer(state: State, action: 'toggle-internet' | 'make-bill'): State {
  const online = action === 'toggle-internet' ? !state.online : state.online;
  const bills = action === 'make-bill'
    ? [...state.bills, { amount: amounts[(state.bills.length - 1) % amounts.length] }]
    : state.bills;
  return { online, bills: online ? send(bills) : bills };
}

export function OfflineDemo() {
  const [{ online, bills }, dispatch] = useReducer(reducer, start);
  const queue = useRef<HTMLUListElement>(null);
  const waiting = bills.filter(bill => !bill.no).length;
  const latest = bills.map((bill, id) => ({ ...bill, id })).slice(-3).reverse();

  // Bills settle into place when they are sent.
  useGSAP(() => {
    if (!online || !window.matchMedia(MOTION_OK).matches) return;
    gsap.from('li', { x: 22, opacity: 0.3, duration: 0.35, stagger: 0.09, ease: 'power2.out' });
  }, { scope: queue, dependencies: [online], revertOnUpdate: true });

  return (
    <div className="sync">
      <div className="bar">
        <button id="net" type="button" role="switch" aria-checked={online} onClick={() => dispatch('toggle-internet')}>
          <i /><span>Internet</span>
        </button>
        <button className="btn dark small" type="button" onClick={() => dispatch('make-bill')}>Make a bill</button>
      </div>
      <ul id="queue" ref={queue}>
        {latest.map(({ id, no, amount }) => (
          <li key={id} className={no ? 'ok' : undefined}>
            <span>{no ? `KR-A26-${String(no).padStart(6, '0')}` : 'New bill'}</span>
            <b>{rupees(amount)}</b>
            <small>{no ? 'Sent' : 'Saved on this phone. Number comes after sending.'}</small>
          </li>
        ))}
      </ul>
      <p id="state" role="status">
        {waiting ? `${waiting} ${waiting === 1 ? 'bill' : 'bills'} waiting for internet` : 'All bills sent'}
      </p>
    </div>
  );
}
