import { Code2, HeartHandshake, Rocket } from 'lucide-react';

const VALUES = [
  {
    icon: Rocket,
    title: 'Ambitious & Driven',
    text: 'A team that lives and breathes the web, driven by pure passion for technology.',
  },
  {
    icon: Code2,
    title: 'Modern Technology',
    text: 'We build with the same tools used by top international agencies.',
  },
  {
    icon: HeartHandshake,
    title: 'Global Quality Standards',
    text: 'Delivering work that competes on a worldwide stage, every single time.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Text column */}
          <div>
            <span className="reveal inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              About Us
            </span>
            <h2 className="reveal mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              One Agency. <span className="text-gradient">Endless Digital Possibilities.</span>
            </h2>
            <p className="reveal mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              Web Tech Solutions is a creative digital agency helping businesses establish a powerful online presence
              through modern website development, creative digital invitations and customized digital solutions.
            </p>
            <p className="reveal mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              Our mission is simple — help businesses, startups and individuals build a digital identity they can be
              proud of, at a price that makes sense.
            </p>

            <div className="reveal mt-8 flex items-center gap-4 rounded-2xl glass p-5">
              <span className="font-display text-4xl font-bold text-gradient">"</span>
              <p className="text-sm italic leading-relaxed text-slate-300 sm:text-base">
                Turning Ideas Into Powerful Digital Experiences — one idea, one pixel, one project at a time.
              </p>
            </div>
          </div>

          {/* Value cards */}
          <div className="space-y-5">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="reveal group flex items-start gap-5 rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 text-sky-400 transition-transform duration-300 group-hover:scale-110">
                  <v.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{v.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
