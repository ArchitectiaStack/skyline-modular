import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import Logo from './Logo';

const columns = [
  {
    title: 'Solutions',
    links: ['Modular Homes', 'Multi-Family', 'Commercial', 'Institutions'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Our Process', 'Careers', 'News'],
  },
  {
    title: 'Resources',
    links: ['Project Gallery', 'Blog', 'FAQs', 'Brochures'],
  },
];

const socials = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white">
      <div className="container-x py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {/* Brand col */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              Premium modular and prefab buildings engineered for quality,
              efficiency, and a better way to build.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.9} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/65 transition-colors duration-300 hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Get in touch */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3.5">
              <li>
                <a
                  href="tel:+18887598230"
                  className="flex items-center gap-2.5 text-sm text-white/65 transition-colors duration-300 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-brand" strokeWidth={2} />
                  (888) SKY-8230
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@skylinemodular.com"
                  className="flex items-center gap-2.5 text-sm text-white/65 transition-colors duration-300 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand" strokeWidth={2} />
                  hello@skylinemodular.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-white/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2} />
                <span>1200 Factory Way, Boise, ID 83702</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 text-center">
          <p className="text-sm text-white/55">
            © 2024 Skyline Modular. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
