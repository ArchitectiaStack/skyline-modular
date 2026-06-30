import { useEffect, useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import Logo from './Logo';

const links = ['Solutions', 'Projects', 'How It Works', 'Why Modular', 'About Us'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-soft' : 'shadow-none'
      }`}
    >
      <div className="border-b border-line/70">
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <a href="#top" className="shrink-0">
            <Logo />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                className="group relative text-sm font-medium text-ink-700 transition-colors duration-300 hover:text-brand"
              >
                {l}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-brand transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="tel:+18887598230"
              className="flex items-center gap-2 text-sm font-semibold text-ink-800 transition-colors duration-300 hover:text-brand"
            >
              <Phone className="h-4 w-4 text-brand" strokeWidth={2.25} />
              (888) SKY-8230
            </a>
            <a href="#quote" className="btn-primary">
              Get a Quote
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink-800 transition-colors hover:bg-cloud lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-b border-line bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-x flex flex-col gap-1 py-4">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:bg-cloud hover:text-brand"
            >
              {l}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-3 border-t border-line pt-4">
            <a
              href="tel:+18887598230"
              className="flex items-center gap-2 px-3 text-sm font-semibold text-ink-800"
            >
              <Phone className="h-4 w-4 text-brand" strokeWidth={2.25} />
              (888) SKY-8230
            </a>
            <a href="#quote" onClick={() => setOpen(false)} className="btn-primary w-full">
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
