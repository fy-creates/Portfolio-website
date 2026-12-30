import { useState } from 'react';
import { Download, Mail } from 'lucide-react';
import { SocialIcon } from '../ui/Icons';
import { site, socials } from '../../data/site';

const button = 'inline-flex items-center gap-2 rounded-sm border border-line px-4 py-2 text-sm hover:border-accent hover:text-accent';

export default function About() {
  // Put your picture at public/me.jpg. Initials show until then.
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <section id="about" aria-labelledby="about-title" className="pt-24 pb-16">
      <div className="mx-auto grid w-full max-w-3xl items-center gap-10 px-5 sm:grid-cols-[1fr_auto]">
        <div className="enter sm:order-2" style={{ animationDelay: '120ms' }}>
          {hasPhoto ? (
            <img
              src="/me.jpg"
              alt={site.fullName}
              width={208}
              height={208}
              onError={() => setHasPhoto(false)}
              className="h-40 w-40 rounded-full border border-line object-cover sm:h-52 sm:w-52"
            />
          ) : (
            <div aria-hidden className="flex h-40 w-40 items-center justify-center rounded-full border border-line bg-surface font-display tracking-tight text-4xl sm:h-52 sm:w-52">
              FY
            </div>
          )}
        </div>
        <div className="enter">
          <h1 id="about-title" className="font-display tracking-tight text-4xl font-semibold leading-tight sm:text-5xl">{site.fullName}</h1>
          <p className="mt-2 text-lg text-accent">Software and frontend engineer</p>
          <p className="mt-5 leading-relaxed text-muted">
            I’m FY, a Computer Science student who enjoys turning real problems into clear, responsive web
            applications. I work mostly in React and Tailwind CSS on the frontend, with Python and FastAPI behind it,
            and I’m exploring how AI can make everyday tools more useful.
          </p>
        </div>
        <ul className="enter flex flex-wrap gap-2 sm:order-3 sm:col-span-2" style={{ animationDelay: '240ms' }}>
          {socials.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={button}>
                <SocialIcon id={s.id} width={15} height={15} /> {s.label}
              </a>
            </li>
          ))}
          <li><a href={`mailto:${site.email}`} className={button}><Mail size={15} /> Email</a></li>
          {site.resumes.map((r) => (
            <li key={r.href}>
              <a href={r.href} download={r.filename} className={button}><Download size={15} /> {r.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
