'use client';

import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/ui/Logo';
import { site } from '@/config/site';
import { navLinks } from '@/data/navigation';

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="top band">
      <a className="logo" href="#main"><Logo eager /></a>
      <nav id="nav" aria-label="Main" className={open ? 'open' : undefined}>
        {navLinks.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
        {site.loginUrl && <a href={site.loginUrl} onClick={close}>Sign in</a>}
      </nav>
      <a className="btn small" href="#demo">Ask for a demo</a>
      <button
        ref={menuButton}
        id="menu"
        type="button"
        aria-expanded={open}
        aria-controls="nav"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <i /><i />
      </button>
    </header>
  );
}
