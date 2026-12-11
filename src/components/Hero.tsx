import { ArrowRight, Sparkles } from 'lucide-react';
import HeroBackground from './HeroBackground';
import GaneshBanner from './GaneshBanner';
import { useCountUp } from '../hooks/useCountUp';

function StatCounter({ target, label }: { target: number; label: string }) {
  const { ref, value } = useCountUp(target);
  return (
    <div className="rounded-2xl glass px-3 py-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="font-display text-2xl font-bold text-white sm:text-3xl">
        <span ref={ref}>{value}</span>+
      </div>
      <div className="mt-1 text-[11px] text-slate-400 sm:text-xs">{label}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen flex-col items-center overflow-hidden">
      <HeroBackground />
      <GaneshBanner />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-14 text-center sm:px-8">
        <div className="max-w-4xl">
          <div className="reveal is-visible mb-7 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-slate-300 sm:text-sm">
            <Sparkles className="h-4 w-4 text-sky-400" />
            Creative Digital Agency
          </div>

          <h1 className="reveal is-visible font-display text-4xl font-bold leading-[1.12] text-white sm:text-6xl lg:text-7xl">
            Turning Ideas Into{' '}
            <span className="text-gradient">Powerful Digital Experiences.</span>
          </h1>

          <p className="reveal is-visible mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg lg:text-xl">
            We design stunning websites and creative digital experiences that help businesses grow.
          </p>

          <div className="reveal is-visible mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#services"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-sky-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:brightness-110 sm:w-auto"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              Let's Work Together
            </a>
          </div>

          {/* Stats with animated counter */}
          <div className="reveal is-visible mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCounter target={100} label="Projects Designed" />
            <StatCounter target={50} label="Happy Clients" />
            <StatCounter target={100} label="% Commitment To Quality" />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-500 transition-colors hover:text-sky-400"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-current p-1.5">
          <div className="h-2 w-1 rounded-full bg-current animate-bounce" />
        </div>
      </a>
    </section>
  );
}
