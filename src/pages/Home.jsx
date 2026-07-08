import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Layers, Monitor, Code2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../context/LanguageContext';
import useCountAnimation from '../hooks/useCountAnimation';
import { projects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

function StatItem({ value, suffix, label }) {
  const [count, ref] = useCountAnimation(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-[clamp(28px,4vw,48px)] font-black text-white">
        {count}{suffix}
      </div>
      <p className="text-sm text-blue-200 mt-1">{label}</p>
    </div>
  );
}

const iconMap = {
  Layers: Layers,
  Monitor: Monitor,
  Code2: Code2,
};

const servicesPreview = [
  { icon: 'Layers', titleKey: 'Identité de Marque', descKey: 'Logo, charte graphique et kit de marque complet.' },
  { icon: 'Monitor', titleKey: 'Design UI/UX', descKey: 'Interfaces centrées utilisateur conçues dans Figma.' },
  { icon: 'Code2', titleKey: 'Développement Web', descKey: 'Sites React/Tailwind CSS, responsives et performants.' },
];

export default function Home() {
  const { t, lang } = useLang();
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      const words = titleRef.current?.querySelectorAll('.hero-word');
      if (words?.length) {
        gsap.fromTo(words,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.07, duration: 0.6, ease: 'power2.out' }
        );
      }

      if (heroRef.current) {
        gsap.to(heroRef.current, {
          y: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  const heroTitle = `Hendeu Design\nDesigner UI/UX & Brand Identity`;
  const heroTitleEN = `Hendeu Design\nUI/UX & Brand Identity Designer`;

  return (
    <>
      <section ref={heroRef} className="relative min-h-screen flex items-center section-pad pt-28 lg:pt-36 overflow-hidden">
        <div className="absolute inset-0 z-0" style={{ backgroundColor: 'var(--bg-primary)' }}>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-gradient-to-bl from-[#10367D]/10 via-[#7AB4E0]/8 to-transparent blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#10367D]/12 via-[#7AB4E0]/6 to-transparent blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-gradient-to-r from-transparent via-[#10367D]/5 to-transparent blur-3xl"></div>
        </div>
        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#22C55E' }} />
                {lang === 'fr' ? 'Disponible pour de nouveaux projets' : 'Available for new projects'}
              </div>

              <div ref={titleRef}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--accent)' }}>
                  {t.home.hero_greeting}
                </p>
                <h1 className="text-[clamp(28px,4.5vw,56px)] font-bold leading-[1.1] mb-6" style={{ letterSpacing: '-0.03em' }}>
                  {(lang === 'fr' ? heroTitle : heroTitleEN).split('\n').map((line, i) => (
                    <span key={i} className="block">
                      {line.split(' ').map((word, j) => (
                        <span
                          key={j}
                          className={`hero-word inline-block mr-[0.3em] ${word === 'Design' || word === 'Designer' || word === 'Studio' ? 'text-accent-sky' : ''} ${word === 'Hendeu' ? 'text-accent' : ''}`}
                        >
                          {word}
                        </span>
                      ))}
                    </span>
                  ))}
                </h1>
              </div>

              <p className="text-base lg:text-lg mb-10 max-w-[560px] mx-auto lg:mx-0" style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                {t.home.hero_subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 shadow-lg shadow-[#10367D]/20"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  {t.home.hero_cta1}
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  style={{ border: '1.5px solid var(--border)', color: 'var(--text-primary)' }}
                >
                  {t.home.hero_cta2}
                </Link>
              </div>
            </div>

            <div className="flex-shrink-0" data-aos="fade-left" data-aos-delay="200">
              <div className="relative">
                <div className="absolute -inset-4 rounded-[32px]" style={{ background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-sky) 100%)', opacity: 0.15, filter: 'blur(12px)' }}></div>
                <div className="relative w-80 h-80 lg:w-[480px] lg:h-[480px] rounded-[32px] overflow-hidden shadow-2xl" style={{ border: '1px solid var(--border)' }}>
                  <img
                    src={`${import.meta.env.BASE_URL}assets/profil-2.png`}
                    alt="Dimitri Hendeu — Designer UI/UX"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs font-medium animate-bounce" style={{ color: 'var(--text-muted)' }}>
          <ChevronDown size={18} />
        </div>
      </section>

      <section className="section-pad" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="text-center mb-12" data-aos="fade-up">
            <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
              {t.home.services_eyebrow}
            </p>
            <h2 className="text-[clamp(28px,4vw,48px)] font-bold">{t.home.services_title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {servicesPreview.map((svc, i) => (
              <div
                key={i}
                className="p-8 rounded-xl transition-all duration-300 hover:-translate-y-1"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="mb-4" style={{ color: 'var(--accent)' }}>
                  {React.createElement(iconMap[svc.icon], { size: 28 })}
                </div>
                <h3 className="text-lg font-semibold mb-2">{svc.titleKey}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{svc.descKey}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
              style={{ color: 'var(--accent)' }}
            >
              {lang === 'fr' ? 'Voir tous les services' : 'View all services'}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden" ref={statsRef}>
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ backgroundColor: '#10367D', opacity: 0.85 }} />
        </div>
        <div className="container relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {t.home.stats.map((stat, i) => (
              <StatItem key={i} {...stat} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="text-center mb-12" data-aos="fade-up">
            <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
              {t.home.portfolio_eyebrow}
            </p>
            <h2 className="text-[clamp(28px,4vw,48px)] font-bold">{t.home.portfolio_title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.filter(p => p.featured).slice(0, 2).map((project) => (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 block"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                data-aos="fade-up"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.cover}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
                      {project.category === 'brand' ? 'Branding' : 'UI/UX'}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{project.year}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1">{project.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'fr' ? project.subtitle_fr : project.subtitle_en}
                  </p>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
              style={{ color: 'var(--accent)' }}
            >
              {t.home.portfolio_cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1550439062-609e1531270e?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ backgroundColor: 'var(--bg-primary)', opacity: 0.6 }} />
        </div>
        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div data-aos="fade-right">
              <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
                Portfolio
              </p>
              <h2 className="text-[clamp(28px,4vw,48px)] font-bold leading-tight mb-4">
                {lang === 'fr' ? 'Des identités qui marquent les esprits' : 'Identities that leave a mark'}
              </h2>
              <p className="text-base leading-relaxed mb-6 max-w-lg" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'fr'
                  ? "Du logo à l'interface, chaque détail est pensé pour raconter votre histoire. Prêt à donner vie à votre projet ?"
                  : 'From logo to interface, every detail is crafted to tell your story. Ready to bring your project to life?'}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-base font-semibold text-white transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {t.nav.cta}
              </Link>
            </div>
            <div className="flex-shrink-0" data-aos="fade-left">
              <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-light)' }}>
                <img
                  src={`${import.meta.env.BASE_URL}assets/logo.png`}
                  alt="Hendeu Design"
                  className="logo-img w-32 lg:w-44 h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
