import { Clock, DollarSign, ShieldCheck, Leaf } from 'lucide-react';

const metrics = [
  { icon: Clock, value: '50%', label: 'Faster Delivery' },
  { icon: DollarSign, value: '20%', label: 'Cost Savings' },
  { icon: ShieldCheck, value: 'High', label: 'Quality Control' },
  { icon: Leaf, value: 'Low', label: 'Environmental Impact' },
];

export default function BlueprintBanner() {
  return (
    <section className="bg-brand py-16 sm:py-20">
      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: blueprint render */}
          <div className="reveal relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-6 shadow-float">
              <div
                className="absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
                aria-hidden
              />
              <img
                src="https://images.pexels.com/photos/8961063/pexels-photo-8961063.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="3D architectural blueprint render of a modular structure"
                className="relative z-10 mx-auto w-full max-w-md rounded-xl object-cover mix-blend-luminosity opacity-90"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: copy + metrics */}
          <div className="order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/80">
              Speed &amp; Efficiency
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Better Buildings.
              <br />
              Better Outcomes.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">
              Our controlled factory process delivers measurable advantages over
              traditional construction — without sacrificing design or quality.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {metrics.map(({ icon: Icon, value, label }) => (
                <div key={label} className="reveal">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <p className="mt-3 text-2xl font-extrabold text-white">{value}</p>
                  <p className="mt-0.5 text-sm font-medium text-white/80">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
