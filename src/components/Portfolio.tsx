import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/site';

type Category = (typeof PORTFOLIO_CATEGORIES)[number];

export default function Portfolio() {
  const [active, setActive] = useState<Category>('All');

  const filtered = active === 'All' ? PORTFOLIO_PROJECTS : PORTFOLIO_PROJECTS.filter((p) => p.category === active);

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/60 to-navy-950" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title={
            <>
              A Glimpse Of <span className="text-gradient">What We Create</span>
            </>
          }
          subtitle="Demo mockups below — real client work will replace them as we deliver it."
        />

        {/* Category filter */}
        <div className="reveal mb-12 flex flex-wrap items-center justify-center gap-3">
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow-lg shadow-sky-500/25'
                  : 'glass text-slate-300 hover:border-sky-400/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl glass transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-sky-500/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.demo}
                  alt={`Demo mockup — ${project.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-navy-950/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-amber-300 backdrop-blur-sm">
                  Demo Project
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{project.title}</h3>
                  <p className="mt-0.5 text-xs text-slate-400">{project.category}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full glass text-slate-300 transition-all duration-300 group-hover:bg-sky-500/20 group-hover:text-sky-400">
                  <ExternalLink className="h-4 w-4" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="reveal mt-12 text-center text-sm text-slate-500">
          Your project could be here next.{' '}
          <a href="#contact" className="font-medium text-sky-400 transition-colors hover:text-violet-300">
            Let's build it together →
          </a>
        </p>
      </div>
    </section>
  );
}
