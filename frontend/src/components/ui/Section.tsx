import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = { id: string; index: string; title: string; intro?: string; children: ReactNode };

export default function Section({ id, index, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-accent">{index} / {title.toUpperCase()}</p>
          <h2 id={`${id}-title`} className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight text-fg sm:text-5xl">
            {intro ?? title}
          </h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
