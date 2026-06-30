import { Home, Building2, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';

const solutions = [
  {
    icon: Home,
    title: 'Modular Homes',
    desc: 'Custom-designed single and multi-story homes built with precision and delivered ready to enjoy.',
    img: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Building2,
    title: 'Multi-Family',
    desc: 'Scalable duplexes, townhomes, and apartment buildings that maximize livable square footage.',
    img: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Briefcase,
    title: 'Commercial',
    desc: 'Offices, retail, and hospitality spaces delivered fast without compromising on design.',
    img: 'https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: GraduationCap,
    title: 'Institutions',
    desc: 'Schools, clinics, and civic buildings engineered for durability and long-term performance.',
    img: 'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="kicker mb-3 inline-block">Modular Solutions</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Built for Every Need
          </h2>
          <p className="mt-4 text-base text-ink-700">
            From single-family homes to large-scale commercial developments, our
            modular approach adapts to any project.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map(({ icon: Icon, title, desc, img }, i) => (
            <article
              key={title}
              className="reveal group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute -bottom-6 left-5 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-brand text-white shadow-float">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
              </div>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-8">
                <h3 className="text-lg font-bold text-ink-900">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">
                  {desc}
                </p>
                <a
                  href="#solutions"
                  className="link-arrow mt-4"
                >
                  <span className="label">Learn More</span>
                  <ArrowRight className="arrow h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
