import { ArrowRight, Factory, Clock, Shield, Leaf } from 'lucide-react';

const stats = [
  { icon: Factory, title: 'Built in Controlled Factory Settings' },
  { icon: Clock, title: '50% Faster Project Delivery' },
  { icon: Shield, title: 'Superior Quality & Durability' },
  { icon: Leaf, title: 'Sustainable by Design' },
];

export default function Hero() {
  return (
    <section id="top" className="relative bg-white">
      <div className="relative grid grid-cols-1 lg:grid-cols-2">
        {/* Left: copy */}
        <div className="relative flex items-center bg-white px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <div className="max-w-xl lg:ml-auto lg:pl-4">
            <span className="kicker mb-5 inline-block">Modular Construction</span>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.4rem]">
              Built Smarter.
              <br />
              <span className="text-brand">Delivered Faster.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-700 sm:text-lg">
              Premium modular and prefab buildings engineered for quality,
              efficiency, and a better way to build.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#solutions" className="btn-primary group">
                Explore Solutions
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href="#quote" className="btn-outline">
                Get a Free Quote
              </a>
            </div>
          </div>
        </div>

        {/* Right: image */}
        <div className="relative min-h-[420px] overflow-hidden lg:min-h-[640px]">
          <img
            src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Modern two-story black steel modular luxury home at dusk"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/0 to-transparent lg:from-white/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent" />
        </div>
      </div>

      {/* Floating stats badge */}
      <div className="container-x -mt-12 sm:-mt-16 lg:-mt-20">
        <div className="reveal mx-auto max-w-5xl rounded-2xl border border-line bg-white px-4 py-6 shadow-float sm:px-8 sm:py-7">
          <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {stats.map(({ icon: Icon, title }, i) => (
              <div
                key={title}
                className={`flex items-start gap-3.5 px-2 lg:px-5 ${
                  i === 0 ? 'lg:pl-0' : ''
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand/20 bg-brand-50 text-brand">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <p className="text-sm font-semibold leading-snug text-ink-800">
                  {title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
