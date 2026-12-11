export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-hero-radial" />

      {/* Animated gradient orbs */}
      <div className="absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full bg-sky-500/20 blur-[120px] animate-float-slow" />
      <div
        className="absolute top-1/3 right-[8%] h-[380px] w-[380px] rounded-full bg-violet-500/20 blur-[110px] animate-float-slow"
        style={{ animationDelay: '-3s' }}
      />

      {/* Perspective grid floor */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[55%] opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.55) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          transform: 'perspective(600px) rotateX(62deg)',
          transformOrigin: 'bottom',
          maskImage: 'linear-gradient(to top, black 20%, transparent 90%)',
          WebkitMaskImage: 'linear-gradient(to top, black 20%, transparent 90%)',
        }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute top-[22%] left-[8%] h-16 w-16 rounded-2xl border border-sky-400/30 rotate-12 animate-float-slow backdrop-blur-sm" />
      <div
        className="absolute top-[58%] left-[16%] h-9 w-9 rounded-lg bg-gradient-to-br from-sky-400/30 to-violet-400/30 animate-float-slow"
        style={{ animationDelay: '-2.4s' }}
      />
      <div
        className="absolute top-[18%] right-[14%] h-12 w-12 rounded-full border border-violet-400/40 animate-float-slow"
        style={{ animationDelay: '-4.2s' }}
      />
      <div
        className="absolute top-[64%] right-[22%] h-20 w-20 rounded-3xl border border-white/10 -rotate-6 animate-float-slow"
        style={{ animationDelay: '-1.6s' }}
      />

      {/* Subtle noise-free vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-950" />
    </div>
  );
}
