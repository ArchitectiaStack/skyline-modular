import { PencilRuler, Factory, Truck, Construction, KeyRound } from 'lucide-react';

const steps = [
  { icon: PencilRuler, title: 'Plan', desc: 'We collaborate and design to bring your vision to life.' },
  { icon: Factory, title: 'Build', desc: 'Modules are built in our factory with precision and quality control.' },
  { icon: Truck, title: 'Deliver', desc: 'Modules are transported to your site, ready for quick installation.' },
  { icon: Construction, title: 'Install', desc: 'Our team assembles modules quickly and efficiently on-site.' },
  { icon: KeyRound, title: 'Enjoy', desc: 'Move in sooner and enjoy a better building experience.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cloud py-20 sm:py-24">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="kicker mb-3 inline-block">How It Works</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            A Smarter Way to Build
          </h2>
          <p className="mt-4 text-base text-ink-700">
            Five streamlined steps from concept to keys in hand.
          </p>
        </div>

        <div className="relative mt-16">
          {/* dotted connector (desktop) */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px border-t-2 border-dashed border-line lg:block"
            aria-hidden
          />

          <ol className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-5 lg:gap-x-4">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <li
                key={title}
                className="reveal relative flex flex-col items-center text-center"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="relative">
                  <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-brand text-white shadow-float ring-8 ring-cloud">
                    <Icon className="h-7 w-7" strokeWidth={1.75} />
                  </span>
                  <span className="absolute -bottom-1.5 -left-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-ink-900 text-[11px] font-bold text-white shadow-soft">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-ink-900">{title}</h3>
                <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-ink-700">
                  {desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
