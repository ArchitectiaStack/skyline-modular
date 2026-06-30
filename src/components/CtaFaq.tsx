import { useState } from 'react';
import { MessageSquare, ChevronDown, ArrowRight } from 'lucide-react';

const faqs = [
  {
    q: 'How is modular construction different?',
    a: 'Modular buildings are constructed in sections inside a controlled factory, then assembled on-site. This means higher quality control, less weather delay, and significantly faster timelines than traditional stick-built construction.',
  },
  {
    q: 'How much time and cost can I save?',
    a: 'Most projects complete 50% faster and save around 20% on total construction costs compared to conventional builds, thanks to parallel off-site and on-site work and reduced material waste.',
  },
  {
    q: 'Is modular construction as durable as traditional?',
    a: 'Yes. Our modules are engineered to meet or exceed the same International Building Codes as site-built structures and are often structurally stronger because they must withstand transport and crane installation.',
  },
  {
    q: 'Can modular buildings be customized?',
    a: 'Absolutely. Floor plans, finishes, and architectural details are fully customizable — modular is a construction method, not a design limitation. We tailor every project to your vision.',
  },
  {
    q: 'Do you handle permitting and site work?',
    a: 'We manage the full process end-to-end, including permitting, foundation, utility connections, and final site work, so you have a single accountable partner from concept to keys.',
  },
];

function AccordionItem({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-ink-900">{q}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
            open ? 'border-brand bg-brand text-white' : 'border-line text-ink-700'
          }`}
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            strokeWidth={2.25}
          />
        </span>
      </button>
      <div className={`accordion-content ${open ? 'open' : ''}`}>
        <div className="accordion-inner">
          <p className="pb-5 pr-12 text-sm leading-relaxed text-ink-700">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function CtaFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="quote" className="bg-cloud py-20 sm:py-24">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* CTA card */}
          <div className="reveal relative flex flex-col justify-between overflow-hidden rounded-2xl bg-brand p-8 text-white shadow-float sm:p-10">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/5"
              aria-hidden
            />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                <MessageSquare className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h2 className="mt-6 text-2xl font-extrabold leading-tight sm:text-3xl">
                Ready to Build Something Better?
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">
                Talk to our modular specialists and get a free, no-obligation
                quote tailored to your project — from single-family homes to
                large commercial builds.
              </p>
            </div>
            <a
              href="#quote"
              className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand shadow-soft transition-all duration-300 hover:bg-brand-50 hover:shadow-md active:scale-[0.98]"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* FAQ accordion */}
          <div className="reveal rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
            <span className="kicker mb-2 inline-block">FAQ</span>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-5">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  q={f.q}
                  a={f.a}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
