import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/dimitri_ngadjeu/',
    path: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dimitri-hendeu-496316308/',
    path: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://web.facebook.com/profile.php?id=100093044817020',
    path: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/237696573184',
    path: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
    ),
  },
];

const navItems = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'portfolio', path: '/portfolio' },
  { key: 'contact', path: '/contact' },
];

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2.5 rounded-lg text-[var(--text-muted)] transition-all duration-200 hover:scale-110 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      aria-label={label}
    >
      {children}
    </a>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="text-sm text-[var(--text-muted)] transition-all duration-200 hover:translate-x-1 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      {children}
    </Link>
  );
}

function ContactItem({ icon, children, href }) {
  const content = (
    <>
      <span className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--accent-light)' }}>
        {icon}
      </span>
      {children}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className="flex items-center gap-3 text-sm text-[var(--text-muted)] transition-all duration-200 hover:translate-x-1 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm text-[var(--text-muted)]">
      {content}
    </div>
  );
}

export default function Footer() {
  const { t } = useLang();

  return (
    <footer style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container py-12 md:py-16 lg:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link to="/" className="inline-block mb-5 transition-all duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" aria-label="Accueil">
              <img src={`${import.meta.env.BASE_URL}assets/logo.png`} alt="Hendeu Design" className="logo-img h-10 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-muted)' }}>
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-2 mt-6">
              {socials.map((s) => (
                <SocialLink key={s.label} href={s.href} label={s.label}>
                  {s.path}
                </SocialLink>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold mb-5" style={{ color: 'var(--text-primary)' }}>
              {t.footer.nav_title}
            </h4>
            <nav className="flex flex-col gap-3" aria-label="Navigation footer">
              {navItems.map((item) => (
                <FooterLink key={item.key} to={item.path}>
                  {t.nav[item.key]}
                </FooterLink>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-sm font-semibold mb-5" style={{ color: 'var(--text-primary)' }}>
              {t.footer.contact_title}
            </h4>
            <div className="flex flex-col gap-4">
              <ContactItem href="mailto:hendeudimitri@gmail.com" icon={<Mail size={14} style={{ color: 'var(--accent)' }} />}>
                hendeudimitri@gmail.com
              </ContactItem>
              <ContactItem href="tel:+237696573184" icon={<Phone size={14} style={{ color: 'var(--accent)' }} />}>
                +237 696 573 184
              </ContactItem>
              <ContactItem icon={<MapPin size={14} style={{ color: 'var(--accent)' }} />}>
                {t.contact.info.location_value}
              </ContactItem>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-center sm:text-left" style={{ color: 'var(--text-muted)' }}>
            {t.footer.rights}
          </p>
          <p className="text-xs text-center sm:text-left" style={{ color: 'var(--text-muted)' }}>
            {t.footer.made_with}
          </p>
        </div>
      </div>
    </footer>
  );
}
