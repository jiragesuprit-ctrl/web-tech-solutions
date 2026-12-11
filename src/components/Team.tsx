import { Phone } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { FOUNDERS, WHATSAPP_LINK } from '../data/site';

export default function Team() {
  return (
    <section id="team" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Team"
          title={
            <>
              The People <span className="text-gradient">Behind The Work</span>
            </>
          }
          subtitle="Always one message away — reach out directly to discuss your project."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FOUNDERS.map((founder, i) => (
            <div
              key={founder.name}
              className="reveal group relative overflow-hidden rounded-3xl glass p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-sky-400/30 hover:shadow-2xl hover:shadow-violet-500/10"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <h3 className="font-display text-xl font-semibold text-white">{founder.name}</h3>
              <p className="mt-1.5 text-sm text-sky-300">{founder.role}</p>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={WHATSAPP_LINK(founder.phone, `Hi ${founder.name}, I found Web Tech Solutions online and I'd like to discuss a project.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:brightness-110"
                >
                  <Phone className="h-4 w-4" />
                  WhatsApp {founder.phone}
                </a>
                <a href={`tel:+91${founder.phone}`} className="text-xs text-slate-500 transition-colors hover:text-slate-300">
                  Call: +91 {founder.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
