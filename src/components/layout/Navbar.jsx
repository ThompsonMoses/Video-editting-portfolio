import { useState } from 'react';
import { CAL_URL, NAV_LINKS } from '../../constants';
import Button from '../ui/Button';
import { cn } from '../../utils/cn';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold tracking-tight font-[family-name:var(--font-hero)]">FlowCut</a>
        <nav className={cn('md:flex md:static md:flex-row md:items-center md:gap-8 md:bg-transparent md:p-0 md:opacity-100', open ? 'flex flex-col items-center justify-center gap-8 fixed inset-0 bg-[#0D0D0D]/98 pt-20' : 'hidden')} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu} className="text-sm text-gray-300 hover:text-white transition">{link.label}</a>
          ))}
          <Button href={CAL_URL} variant="outline" size="sm" className="md:hidden" onClick={closeMenu}>Book a call</Button>
        </nav>
        <div className="flex items-center gap-4">
          <Button href={CAL_URL} variant="outline" size="sm" className="hidden md:inline-flex">Book a call</Button>
          <button type="button" className="md:hidden flex flex-col gap-1.5 p-2" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className={cn('block w-6 h-0.5 bg-white transition', open && 'translate-y-2 rotate-45')} />
            <span className={cn('block w-6 h-0.5 bg-white transition', open && 'opacity-0')} />
            <span className={cn('block w-6 h-0.5 bg-white transition', open && '-translate-y-2 -rotate-45')} />
          </button>
        </div>
      </div>
    </header>
  );
}
