import { site } from '../../data/site';

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <p className="mx-auto w-full max-w-3xl px-5 text-sm text-muted">
        © {new Date().getFullYear()} {site.fullName}
      </p>
    </footer>
  );
}
