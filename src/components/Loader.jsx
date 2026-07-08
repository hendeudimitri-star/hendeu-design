import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Loader() {
  const [loaded, setLoaded] = useState(false);
  const loaderRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setLoaded(true);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => setLoaded(true),
    });

    tl.fromTo(logoRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 })
      .to(logoRef.current, { scale: 1.05, duration: 0.3 }, '+=0.6')
      .to(loaderRef.current, { y: '-100%', duration: 0.8, ease: 'power3.inOut' }, '+=0.1');

    return () => { tl.kill(); };
  }, []);

  if (loaded) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <img
        ref={logoRef}
        src={`${import.meta.env.BASE_URL}assets/logo.png`}
        alt="Hendeu Design"
        className="logo-img h-16 w-auto"
      />
    </div>
  );
}
