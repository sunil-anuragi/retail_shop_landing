// Sample items for the hero bill. Price is in paise, step in thousandths of a unit.
// `icon` is the id of a symbol in public/icons/products.svg.
export const products = [
  { icon: 'atta', name: 'Wheat atta 5 kg', price: 26500, rate: 5, unit: 'pcs', step: 1000 },
  { icon: 'butter', name: 'Butter 500 g', price: 27500, rate: 5, unit: 'pcs', step: 1000 },
  { icon: 'dal', name: 'Toor dal, loose', price: 16000, rate: 0, unit: 'kg', step: 250 },
  { icon: 'noodles', name: 'Masala noodles', price: 6000, rate: 5, unit: 'pcs', step: 1000 },
  { icon: 'detergent', name: 'Detergent 1 kg', price: 15000, rate: 18, unit: 'pcs', step: 1000 },
  { icon: 'biscuits', name: 'Glucose biscuits', price: 3000, rate: 5, unit: 'pcs', step: 1000 },
] as const;

export type ProductIconName = (typeof products)[number]['icon'];

export const tenders = ['Cash', 'UPI', 'Card', 'Credit'] as const;
