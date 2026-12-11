import { Globe, Mail, Palette } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SERVICES } from '../data/site';

const SERVICE_ICONS = [Globe, Mail, Palette];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/60 to-navy-950" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              Everything Your Business Needs <span className="text-gradient">To Go Digital</span>
            </>
          }
          subtitle="From your first website to a wedding invitation your guests will remember — we handle it end to end."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[i];
            return (
              <div
                key={service.title}
                className="reveal group relative overflow-hidden rounded-3xl glass p-8 transition-all duration-500 hover:-translate-y-2 hover:border-sky-400/30 hover:shadow-2xl hover:shadow-sky-500/10"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Hover glow */}
                <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-sky-500/0 blur-3xl transition-all duration-500 group-hover:bg-sky-500/20" />

                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 text-sky-400 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </span>

                <h3 className="relative mt-6 font-display text-xl font-semibold text-white">{service.title}</h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-slate-400">{service.description}</p>

                <ul className="relative mt-6 space-y-2.5 border-t border-white/10 pt-6">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-sky-400 to-violet-400" />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-violet-300"
                >
                  Enquire Now
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
