import { products } from '@/data/products';

// Money is in paise and quantity in thousandths, with the same rounding as
// retail_shop/lib/util/tax_engine.dart (GST-inclusive prices, same state).

/** One bill line: index into `products`, and quantity in thousandths. */
export type CartLine = { item: number; qty: number };

const divRound = (a: number, b: number) => Math.floor((2 * a + b) / (2 * b));

export const lineAmount = ({ item, qty }: CartLine) => divRound(qty * products[item].price, 1000);

export function billTotals(cart: CartLine[]) {
  let taxable = 0;
  let cgst = 0;
  let sgst = 0;
  for (const line of cart) {
    const net = lineAmount(line);
    const lineTaxable = divRound(net * 100, 100 + products[line.item].rate);
    const lineCgst = divRound(net - lineTaxable, 2);
    taxable += lineTaxable;
    cgst += lineCgst;
    sgst += net - lineTaxable - lineCgst;
  }
  const exact = taxable + cgst + sgst;
  const total = divRound(exact, 100) * 100;
  return { taxable, cgst, sgst, total, round: total - exact };
}

/** Adds `by` to an item. A line that reaches zero is removed. */
export function changeQty(cart: CartLine[], item: number, by: number): CartLine[] {
  if (!cart.some(line => line.item === item)) return by > 0 ? [...cart, { item, qty: by }] : cart;
  return cart
    .map(line => (line.item === item ? { item, qty: line.qty + by } : line))
    .filter(line => line.qty > 0);
}
