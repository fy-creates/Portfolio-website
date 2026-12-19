import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, socials } from '../../data/site';
import { GithubIcon } from '../ui/Icons';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const github = socials.find((s) => s.id === 'github')!;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? 'border-b border-line bg-bg/90 backdrop-blur' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-xl font-bold tracking-tight text-fg" aria-label="FY, back to top">
          FY<span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.filter((n) => n.label !== 'Contact').map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted transition-colors hover:text-fg">
              {n.label}
            </a>
          ))}
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="FY on GitHub"
            className="text-muted transition-colors hover:text-accent"
          >
            <GithubIcon />
          </a>
          <a
            href="#contact"
            className="bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="p-2 text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-bg md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-4 font-display text-xl text-fg"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-4 font-display text-xl text-accent"
              >
                <GithubIcon /> GitHub
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
