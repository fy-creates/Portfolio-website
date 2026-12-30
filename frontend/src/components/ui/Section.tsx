import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = { id: string; title: string; children: ReactNode };

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16">
      <Reveal>
        <div className="mx-auto w-full max-w-3xl px-5">
        <h2 id={`${id}-title`} className="font-display tracking-tight text-2xl font-semibold">{title}</h2>
        <div className="mt-8">{children}</div>
        </div>
      </Reveal>
    </section>
  );
}
