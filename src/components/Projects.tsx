import { MapPin, ArrowRight } from 'lucide-react';

const projects = [
  {
    name: 'Lakeside Retreat',
    location: 'Lake Arrowhead, CA',
    category: 'Modular Home',
    desc: 'A two-story prefab home with floor-to-ceiling glass framing panoramic lake views.',
    img: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'The Summit',
    location: 'Denver, CO',
    category: 'Multi-Family',
    desc: 'A modern eight-unit townhome community built in under six months end-to-end.',
    img: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Elevate Office',
    location: 'Austin, TX',
    category: 'Commercial',
    desc: 'A three-story commercial headquarters delivered with LEED Gold certification.',
    img: 'https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="kicker mb-3 inline-block">Featured Projects</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Real Projects. Real Results.
            </h2>
          </div>
          <a href="#projects" className="link-arrow shrink-0">
            <span className="label">View All Projects</span>
            <ArrowRight className="arrow h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ name, location, category, desc, img }, i) => (
            <article
              key={name}
              className="reveal group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={img}
                  alt={name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-1.5 text-sm font-medium text-ink-700">
                  <MapPin className="h-4 w-4 text-brand" strokeWidth={2} />
                  {location}
                </div>
                <h3 className="mt-2 text-xl font-bold text-ink-900">{name}</h3>
                <span className="mt-3 inline-flex w-fit items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand">
                  {category}
                </span>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">
                  {desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
