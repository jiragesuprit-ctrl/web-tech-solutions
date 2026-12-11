import SectionHeading from './SectionHeading';
import { PROCESS_STEPS } from '../data/site';

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/60 to-navy-950" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Work Process"
          title={
            <>
              From Idea To Launch, <span className="text-gradient">In Five Clear Steps</span>
            </>
          }
        />

        <div className="relative space-y-6 before:absolute before:left-6 before:top-4 before:h-[calc(100%-2rem)] before:w-px before:bg-gradient-to-b before:from-sky-500/60 before:via-violet-500/40 before:to-transparent sm:space-y-8 sm:before:left-1/2">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.step}
              className={`reveal relative flex ${i % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'}`}
            >
              {/* Node on timeline */}
              <div className="absolute left-6 top-7 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center sm:left-1/2">
                <span className="h-3 w-3 rounded-full bg-gradient-to-br from-sky-400 to-violet-500 shadow-lg shadow-sky-500/50" />
              </div>

              <div
                className={`ml-12 w-full rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30 sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                  i % 2 === 0 ? 'sm:mr-auto' : 'sm:ml-auto'
                }`}
              >
                <span className="font-display text-sm font-bold text-gradient">STEP {step.step}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
