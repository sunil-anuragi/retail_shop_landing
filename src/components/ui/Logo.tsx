import Image from 'next/image';

export function Logo({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      src="/logo/logo-on-purple.svg"
      alt="Retail Billing"
      width={171}
      height={40}
      loading={eager ? 'eager' : 'lazy'}
    />
  );
}
