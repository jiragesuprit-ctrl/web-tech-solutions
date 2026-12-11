import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
}

export default function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="reveal inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
        {eyebrow}
      </span>
      <h2 className="reveal mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl" style={{ transitionDelay: '80ms' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="reveal mt-4 text-base leading-relaxed text-slate-400 sm:text-lg" style={{ transitionDelay: '160ms' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
