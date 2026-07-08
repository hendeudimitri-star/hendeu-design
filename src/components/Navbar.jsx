import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LanguageContext';

const links = [
  { key: 'home',     path: '/' },
  { key: 'about',    path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'portfolio',path: '/portfolio' },
  { key: 'gallery',  path: '/gallery' },
  { key: 'process',  path: '/process' },
  { key: 'contact',  path: '/contact' },
];

const linkBase =
  'block w-full py-3 px-5 rounded-xl text-base font-medium transition-all duration-200';

const linkHover =
  'hover:bg-[var(--accent-light)] hover:text-[var(--accent)] hover:translate-x-1';

const linkFocus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

function MobileMenu({ open, onClose, links: navLinks, t }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
      document.documentElement.setAttribute('data-menu-open', '');
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      document.documentElement.removeAttribute('data-menu-open');
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      document.documentElement.removeAttribute('data-menu-open');
    };
  }, [open]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && panelRef.current) {
      panelRef.current.focus();
    }
  }, [open]);

  return (
    <div
      className={`fixed inset-0 transition-all duration-300 ${open ? 'visible' : 'invisible'}`}
      style={{ zIndex: 1100 }}
    >
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: open ? 'blur(4px)' : 'none' }}
        onClick={onClose}
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] shadow-2xl transition-transform duration-300 ease-out will-change-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ backgroundColor: 'var(--bg-primary)', overflowY: 'auto' }}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--accent-light)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-label="Fermer le menu"
        >
          <X size={22} />
        </button>
        <div className="flex flex-col items-stretch pt-24 px-6 pb-10 min-h-full">
          <nav className="flex flex-col gap-1" aria-label="Navigation principale">
            {navLinks.map((l) => (
              <NavLink
                key={l.key}
                to={l.path}
                end={l.path === '/'}
                className={({ isActive }) =>
                  `${linkBase} ${linkHover} ${linkFocus} ${
                    isActive
                      ? 'bg-[var(--accent-light)] text-[var(--accent)]'
                      : 'bg-transparent text-[var(--text-secondary)]'
                  }`
                }
                aria-current={({ isActive }) => isActive ? 'page' : undefined}
              >
                {t.nav[l.key]}
              </NavLink>
            ))}
          </nav>

          <div className="h-px my-6" style={{ backgroundColor: 'var(--border)' }} />

          <Link
            to="/contact"
            className="w-full text-center py-3.5 rounded-xl text-base font-semibold text-white transition-all duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ backgroundColor: 'var(--accent)' }}
            onClick={onClose}
          >
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full transition-all duration-300"
        style={{
          zIndex: 1000,
          backgroundColor: scrolled ? 'var(--nav-blur)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px) saturate(160%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px) saturate(160%)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <div className="container flex items-center justify-between h-16 lg:h-20">
          <Link to="/" aria-label="Accueil">
            <img src={`${import.meta.env.BASE_URL}assets/logo.png`} alt="Hendeu Design" className="logo-img h-9 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
            {links.map((l) => (
              <NavLink
                key={l.key}
                to={l.path}
                end={l.path === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-[var(--accent-light)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? 'bg-[var(--accent-light)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)]'
                  }`
                }
                aria-current={({ isActive }) => isActive ? 'page' : undefined}
              >
                {t.nav[l.key]}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}
              aria-label={lang === 'fr' ? 'Changer la langue en anglais' : 'Switch language to French'}
            >
              <span className="transition-opacity" style={{ opacity: lang === 'fr' ? 1 : 0.4 }}>FR</span>
              <span className="mx-0.5" style={{ opacity: 0.2 }}>/</span>
              <span className="transition-opacity" style={{ opacity: lang === 'en' ? 1 : 0.4 }}>EN</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-all duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              style={{ color: 'var(--text-secondary)' }}
              aria-label={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {t.nav.cta}
            </Link>

            <button
              className="lg:hidden p-2 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        links={links}
        t={t}
      />
    </>
  );
}
