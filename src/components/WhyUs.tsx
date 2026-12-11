import { BadgeCheck, Heart, Lightbulb, Smartphone, Sparkles, Wallet } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { WHY_US } from '../data/site';

const WHY_ICONS = [Sparkles, Smartphone, Wallet, Heart, Lightbulb, BadgeCheck];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Choose Us?"
          title={
            <>
              Why Teams & Businesses <span className="text-gradient">Trust Us</span>
            </>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((item, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <div
                key={item.title}
                className="reveal group flex items-start gap-4 rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30"
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 text-violet-300 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
