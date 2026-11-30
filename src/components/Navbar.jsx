import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuSun, LuMoon, LuMenu, LuX } from 'react-icons/lu';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
];

const Navbar = () => {
  const { toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < window.innerHeight * 0.5) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers = NAV_LINKS.map(({ href }) => {
      const el = document.querySelector(href);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(href); },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-150 ${
        scrolled || mobileOpen ? 'border-hairline' : 'border-transparent'
      }`}
      style={{
        background: scrolled || mobileOpen
          ? 'color-mix(in srgb, var(--bg) 94%, transparent)'
          : 'transparent',
      }}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <a
          href="/"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="text-base font-medium text-ink"
          aria-label="Kashyap Ajudiya, back to top"
        >
          Kashyap Ajudiya
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={(e) => go(e, href)}
                aria-current={active === href ? 'true' : undefined}
                className={`inline-flex h-8 items-center rounded-lg px-3 text-sm transition-colors duration-150 ${
                  active === href ? 'bg-raised text-ink' : 'text-soft hover:text-ink'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button onClick={toggleTheme} aria-label="Toggle theme" className="icon-btn">
            {/* Both icons render; CSS shows the right one, so prerendered HTML matches every visitor */}
            <LuSun size={16} className="hidden dark:block" />
            <LuMoon size={16} className="block dark:hidden" />
          </button>
          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="icon-btn md:hidden"
          >
            {mobileOpen ? <LuX size={18} /> : <LuMenu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="container-page flex flex-col gap-1 pb-4 md:hidden"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => go(e, href)}
                  className={`flex h-10 w-full items-center rounded-lg px-3 text-left text-sm transition-colors duration-150 ${
                    active === href ? 'bg-raised text-ink' : 'text-soft hover:text-ink'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
