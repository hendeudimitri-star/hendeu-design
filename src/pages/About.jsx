import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../context/LanguageContext';
import useCountAnimation from '../hooks/useCountAnimation';

gsap.registerPlugin(ScrollTrigger);

const journeyData = {
  fr: [
    { year: '2020', title: 'Lancement de Hendeu Design', desc: 'Création de mon studio freelance avec une mission : offrir un design de qualité aux entreprises africaines.' },
    { year: '2021', title: 'Premiers clients internationaux', desc: 'Collaboration avec des startups européennes et nord-américaines pour leur branding et UI.' },
    { year: '2022', title: 'Expansion en développement web', desc: 'Ajout du développement React/Tailwind à mon offre pour livrer des projets clé en main.' },
    { year: '2023', title: '+25 projets livrés', desc: 'Un cap franchi avec des clients dans 5 pays.' },
    { year: '2024', title: 'Nouveaux horizons', desc: 'Partenariats avec des agences internationales et élargissement de mes services.' },
  ],
  en: [
    { year: '2020', title: 'Hendeu Design Launch', desc: 'Started my freelance studio with a mission: delivering quality design to African businesses.' },
    { year: '2021', title: 'First International Clients', desc: 'Collaboration with European and North American startups on branding and UI.' },
    { year: '2022', title: 'Web Development Expansion', desc: 'Added React/Tailwind development to my offering for turnkey project delivery.' },
    { year: '2023', title: '+25 Projects Delivered', desc: 'A milestone reached with clients across 5 countries.' },
    { year: '2024', title: 'New Horizons', desc: 'Partnerships with international agencies and expansion of my services.' },
  ],
};

function StatCard({ value, suffix, label }) {
  const [count, ref] = useCountAnimation(value);
  return (
    <div
      ref={ref}
      className="relative p-6 md:p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <span className="text-[clamp(28px,4vw,44px)] font-black leading-none block mb-2" style={{ color: 'var(--accent)' }}>
        {count}{suffix}
      </span>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{label}</p>
    </div>
  );
}

export default function About() {
  const { t, lang } = useLang();
  const journey = journeyData[lang];
  const [reduced, setReduced] = useState(false);

  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const manifestoRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const ctaRef = useRef(null);
  const rightColRef = useRef(null);
  const boiteRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!rightColRef.current || !boiteRef.current || reduced) return;
    const rect = rightColRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(boiteRef.current, {
      rotation: x * 6,
      rotationX: y * -3,
      duration: 1.2,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }, [reduced]);

  const handleMouseLeave = useCallback(() => {
    if (!boiteRef.current || reduced) return;
    gsap.to(boiteRef.current, {
      rotation: 0,
      rotationX: 0,
      duration: 0.8,
      ease: 'power2.out',
    });
  }, [reduced]);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(badgeRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 });
      tl.fromTo(manifestoRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3');

      const lines = titleRef.current?.querySelectorAll('.title-line');
      if (lines?.length) {
        tl.fromTo(
          lines,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', stagger: 0.1 },
          '-=0.2'
        );
      }

      tl.fromTo(textRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.2');
      tl.fromTo(ctaRef.current, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, '-=0.2');

      if (rightColRef.current) {
        tl.fromTo(rightColRef.current, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7 }, '-=0.3');
      }

      if (boiteRef.current) {
        tl.fromTo(
          boiteRef.current,
          { scale: 0.88, rotation: -4, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: 'back.out(1.2)' },
          '-=0.3'
        );
      }

      if (boiteRef.current) {
        gsap.to(boiteRef.current, {
          y: -8,
          duration: 4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 1.5,
        });
      }
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced]);

  const titleLines = t.about.headline.split('\n');

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container">

        {/* ── Hero ── */}
        <div ref={heroRef} className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center mb-20 lg:mb-28">
          {/* Left */}
          <div className="relative z-10">
            <span
              ref={badgeRef}
              className="inline-block text-xs font-semibold uppercase tracking-widest mb-6 px-4 py-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}
            >
              {t.about.eyebrow}
            </span>

            <p
              ref={manifestoRef}
              className="text-sm font-medium mb-5 leading-relaxed max-w-md"
              style={{ color: 'var(--text-muted)' }}
            >
              {t.about.manifesto}
            </p>

            <h1
              ref={titleRef}
              className="font-bold mb-7 text-[clamp(27px,6.4vw,37px)] md:text-[clamp(37px,3.6vw,48px)] lg:text-[clamp(45px,4vw,58px)]"
              style={{
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
              }}
            >
              {titleLines.map((line, i) => (
                <span key={i} className="title-line block overflow-hidden">
                  <span className="inline-block">{line}</span>
                </span>
              ))}
            </h1>

            <div ref={textRef} className="space-y-4 mb-9 max-w-[620px]">
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {t.about.bio_p1}
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {t.about.bio_p2}
              </p>
            </div>

            <Link
              ref={ctaRef}
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {t.about.cta}
            </Link>
          </div>

          {/* Right — Composition éditoriale */}
          <div
            ref={rightColRef}
            className="relative flex items-center justify-center select-none"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Halo */}
            <div
              className="absolute pointer-events-none"
              style={{
                width: 'clamp(340px, 50vw, 600px)',
                aspectRatio: '1',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(16,54,125,0.2) 0%, rgba(16,54,125,0) 70%)',
                filter: 'blur(60px)',
              }}
            />

            {/* Points décoratifs */}
            <div className="absolute pointer-events-none">
              <span
                className="absolute block rounded-full"
                style={{
                  width: 4, height: 4,
                  backgroundColor: 'var(--accent)',
                  opacity: 0.25,
                  top: '15%', right: '5%',
                }}
              />
              <span
                className="absolute block rounded-full"
                style={{
                  width: 6, height: 6,
                  backgroundColor: 'var(--accent)',
                  opacity: 0.15,
                  top: '25%', left: '8%',
                }}
              />
              <span
                className="absolute block rounded-full"
                style={{
                  width: 3, height: 3,
                  backgroundColor: 'var(--accent)',
                  opacity: 0.2,
                  bottom: '30%', right: '2%',
                }}
              />
              <span
                className="absolute block"
                style={{
                  width: 40, height: 40,
                  borderRadius: '50%',
                  border: '1px solid var(--accent)',
                  opacity: 0.08,
                  bottom: '10%', right: '15%',
                }}
              />
              <span
                className="absolute block"
                style={{
                  width: 1, height: 60,
                  backgroundColor: 'var(--accent)',
                  opacity: 0.06,
                  top: '5%', left: '20%',
                  transform: 'rotate(30deg)',
                }}
              />
            </div>

            <div
              className="relative flex items-center justify-center"
              style={{
                width: 'clamp(300px, 42vw, 520px)',
                aspectRatio: '1',
              }}
            >
              <img
                ref={boiteRef}
                src={`${import.meta.env.BASE_URL}assets/boite-a-outils.png`}
                alt=""
                className="relative w-full h-auto pointer-events-none"
                style={{
                  filter: 'drop-shadow(0 12px 40px rgba(0,0,0,.18))',
                  willChange: 'transform, opacity',
                }}
                draggable="false"
              />
            </div>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20 lg:mb-28">
          {t.about.stats.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </div>

        {/* ── Mon Parcours (unchanged) ── */}
        <div className="mb-20" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-3 text-center" style={{ color: 'var(--accent)' }}>
            {lang === 'fr' ? 'Mon Parcours' : 'My Journey'}
          </p>
          <h2 className="text-[clamp(24px,3.5vw,40px)] font-bold text-center mb-12">
            {lang === 'fr' ? 'Mon parcours' : 'My journey'}
          </h2>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-[19px] top-0 bottom-0 w-px" style={{ backgroundColor: 'var(--border)' }}></div>
            {journey.map((item, i) => (
              <div key={i} className="relative flex gap-6 pb-10 last:pb-0">
                <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: 'var(--accent)', color: '#fff' }}>
                  {i + 1}
                </div>
                <div className="flex-1 pt-1">
                  <span className="inline-block px-3 py-0.5 rounded text-xs font-semibold mb-2" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
                    {item.year}
                  </span>
                  <h3 className="text-base font-bold mb-1">{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Values (unchanged) ── */}
        <div data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-3 text-center" style={{ color: 'var(--accent)' }}>
            {t.about.values_eyebrow}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {t.about.values.map((val, i) => (
              <div
                key={i}
                className="p-8 rounded-xl transition-all duration-300 hover:-translate-y-1"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <span className="text-3xl font-black mb-4 block" style={{ color: 'var(--accent)' }}>0{i + 1}</span>
                <h3 className="text-lg font-bold mb-2">{val.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA Banner (unchanged) ── */}
      <div className="section-pad relative overflow-hidden mt-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1600&q=80"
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
            {lang === 'fr' ? 'Envie de travailler ensemble ?' : 'Want to work together?'}
          </h2>
          <p className="text-base leading-relaxed mb-8 max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'fr'
              ? "Je suis toujours ouvert aux nouveaux projets et collaborations. Parlons de votre prochain projet."
              : "I'm always open to new projects and collaborations. Let's talk about your next project."}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold text-white transition-all duration-300 hover:opacity-90 shadow-lg"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
