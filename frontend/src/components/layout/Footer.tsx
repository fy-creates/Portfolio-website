import { SocialIcon } from '../ui/Icons';
import { site, socials } from '../../data/site';

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 px-5">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <ul className="flex gap-2">
          {socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-line text-muted hover:border-accent hover:text-accent"
              >
                <SocialIcon id={s.id} width={14} height={14} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
