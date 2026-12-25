import { Logo } from '@/components/ui/Logo';
import { navLinks } from '@/data/navigation';

export function Footer() {
  return (
    <footer className="band">
      <Logo />
      <div>
        {navLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <a href="#main">Back to top</a>
      </div>
      <span>© {new Date().getFullYear()} Retail Billing</span>
    </footer>
  );
}
