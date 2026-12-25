'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

type Props = {
  /** Selector, inside this element, for what moves in. */
  targets: string;
  /** GSAP values to animate from. Read once, on mount. */
  from: gsap.TweenVars;
  className?: string;
  decorative?: boolean;
  children: ReactNode;
};

/** Animates its children in once, when scrolled into view. */
export function Reveal({ targets, from, className, decorative, children }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => {
      gsap.from(targets, {
        duration: 0.5,
        ease: 'power2.out',
        ...from,
        scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root} className={className} aria-hidden={decorative || undefined}>
      {children}
    </div>
  );
}
