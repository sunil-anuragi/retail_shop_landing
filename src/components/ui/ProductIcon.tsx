import type { ProductIconName } from '@/data/products';

export function ProductIcon({ name }: { name: ProductIconName }) {
  return (
    <svg aria-hidden="true">
      <use href={`/icons/products.svg#${name}`} />
    </svg>
  );
}
