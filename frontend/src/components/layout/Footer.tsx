import { nav, site, socials } from '../../data/site';
import { SocialIcon } from '../ui/Icons';

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold">
            FY<span className="text-accent">.</span>
          </p>
          <p className="mt-1 font-mono text-xs text-muted">
            © {new Date().getFullYear()} {site.fullName}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted transition-colors hover:text-fg">
              {n.label}
            </a>
          ))}
        </nav>
        <ul className="flex gap-5">
          {socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-muted transition-colors hover:text-accent"
              >
                <SocialIcon id={s.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
