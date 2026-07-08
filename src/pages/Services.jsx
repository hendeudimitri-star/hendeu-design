import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChevronDown } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const iconMap = {
  Layers: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
  ),
  Monitor: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  ),
  Code2: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  ),
  Smartphone: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
  ),
};

const faqData = {
  fr: [
    { q: 'Quels sont vos délais de livraison ?', a: "Un projet de branding ou UI/UX prend en moyenne 2 à 4 semaines. Le développement web peut prendre 3 à 6 semaines selon la complexité." },
    { q: 'Proposez-vous des forfaits ?', a: 'Oui, je propose des forfaits adaptés aux startups, PME et grandes entreprises. Contactez-moi pour un devis personnalisé.' },
    { q: 'Comment se déroule la collaboration ?', a: 'Tout se fait à distance via Figma et WhatsApp. Je livre en étapes avec des validations à chaque phase.' },
    { q: 'Acceptez-vous les clients internationaux ?', a: 'Absolument ! Je travaille avec des clients en Afrique, Europe et Amérique du Nord. Paiements par virement, Payoneer ou Mobile Money.' },
  ],
  en: [
    { q: 'What are your delivery timelines?', a: 'A branding or UI/UX project takes 2 to 4 weeks on average. Web development can take 3 to 6 weeks depending on complexity.' },
    { q: 'Do you offer packages?', a: 'Yes, I offer packages tailored for startups, SMEs, and large enterprises. Contact me for a custom quote.' },
    { q: 'How does the collaboration work?', a: 'Everything is done remotely via Figma and WhatsApp. I deliver in stages with approvals at each phase.' },
    { q: 'Do you accept international clients?', a: 'Absolutely! I work with clients across Africa, Europe, and North America. Payments via bank transfer, Payoneer, or Mobile Money.' },
  ],
};

export default function Services() {
  const { t, lang } = useLang();
  const [openFaq, setOpenFaq] = useState(null);
  const faq = faqData[lang];

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container">
        <div className="mb-12 max-w-2xl" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
            {t.services.eyebrow}
          </p>
          <h1 className="text-[clamp(32px,5vw,60px)] font-bold leading-tight whitespace-pre-line mb-4">
            {t.services.headline}
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.services.items.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={i}
                className="p-8 rounded-xl transition-all duration-300 hover:-translate-y-1.5"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div className="mb-4" style={{ color: 'var(--accent)' }}>
                  {Icon && <Icon />}
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
                    {item.price}
                  </span>
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {item.desc}
                </p>
                <ul className="flex flex-col gap-2 mb-6">
                  {item.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <CheckCircle size={14} style={{ color: '#22C55E' }} /> {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                  style={{ color: 'var(--accent)' }}
                >
                  {t.services.cta}
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-20 mb-16" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-8 text-center" style={{ color: 'var(--accent)' }}>
            {lang === 'fr' ? 'Questions fréquentes' : 'Frequently Asked Questions'}
          </p>
          <div className="max-w-2xl mx-auto space-y-3">
            {faq.map((item, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden transition-all"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {item.q}
                  <ChevronDown
                    size={16}
                    className="transition-transform duration-200"
                    style={{
                      transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)',
                      color: 'var(--accent)',
                    }}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="section-pad relative overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ backgroundColor: 'var(--bg-primary)', opacity: 0.65 }} />
        </div>
        <div className="container relative z-10 text-center">
          <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
            Portfolio
          </p>
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold leading-tight mb-4 max-w-2xl mx-auto">
            {lang === 'fr' ? 'Prêt à donner vie à votre projet ?' : 'Ready to bring your project to life?'}
          </h2>
          <p className="text-base leading-relaxed mb-8 max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'fr'
              ? 'Discutons de vos besoins et trouvons ensemble la meilleure solution pour votre projet.'
              : "Let's discuss your needs and find the best solution for your project together."}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold text-white transition-all duration-300 hover:opacity-90 shadow-lg"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {t.nav.cta}
          </Link>
        </div>
      </section>
    </div>
  );
}
