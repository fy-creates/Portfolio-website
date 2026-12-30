import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = { id: string; title: string; children: ReactNode };

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16">
      <div className="mx-auto w-full max-w-3xl px-5">
        <Reveal>
          <h2 id={`${id}-title`} className="font-display text-2xl font-semibold tracking-tight">{title}</h2>
        </Reveal>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
