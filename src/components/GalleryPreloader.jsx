import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { galleryItems } from '../data/gallery';

const MIN_DISPLAY_MS = 700;

function preloadImages(srcs) {
  return Promise.all(
    srcs.map((src) => {
      if (!src) return Promise.resolve();
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      });
    })
  );
}

export default function GalleryPreloader({ onComplete }) {
  const overlayRef = useRef(null);
  const logoRef = useRef(null);
  const haloRef = useRef(null);
  const breatheRef = useRef(null);
  const aliveRef = useRef(true);
  const [mounted, setMounted] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    aliveRef.current = true;
    const allSrcs = galleryItems.map((item) => item.src);
    const start = performance.now();
    let exitTimer = null;

    Promise.allSettled([preloadImages(allSrcs), new Promise((r) => setTimeout(r, MIN_DISPLAY_MS))]).then(() => {
      if (!aliveRef.current) return;
      const elapsed = performance.now() - start;
      const extra = Math.max(0, MIN_DISPLAY_MS - elapsed);
      exitTimer = setTimeout(() => {
        if (!aliveRef.current || !overlayRef.current || !logoRef.current) return;
        if (breatheRef.current) breatheRef.current.kill();

        if (onComplete) onComplete();

        if (reduced) {
          const tl = gsap.timeline({
            onComplete: () => { if (aliveRef.current) setMounted(false); },
          });
          tl.to(logoRef.current, { opacity: 0, duration: 0.15 }, 0);
          tl.to(overlayRef.current, { opacity: 0, duration: 0.15 }, 0.1);
          return;
        }

        const tl = gsap.timeline({
          onComplete: () => { if (aliveRef.current) setMounted(false); },
        });
        if (haloRef.current) {
          tl.to(haloRef.current, { opacity: 0, duration: 0.2, ease: 'power2.out' }, 0);
        }
        tl.to(logoRef.current, { scale: 1.08, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.05);
        tl.to(overlayRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' }, 0.15);
      }, extra);
    });

    return () => {
      aliveRef.current = false;
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, [onComplete, reduced]);

  useEffect(() => {
    const logo = logoRef.current;
    const halo = haloRef.current;
    if (!logo) return;

    if (reduced) {
      logo.style.opacity = '1';
      if (halo) halo.style.opacity = '0.6';
      return;
    }

    gsap.fromTo(logo, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' });

    if (halo) {
      gsap.fromTo(halo, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 0.6, duration: 0.8, ease: 'power2.out', delay: 0.1 });
      gsap.to(halo, { scale: 1.05, opacity: 0.4, duration: 2, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.3 });
    }

    breatheRef.current = gsap.to(logo, { scale: 1.02, duration: 2, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.3 });

    return () => {
      if (breatheRef.current) breatheRef.current.kill();
    };
  }, [reduced]);

  if (!mounted) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      aria-hidden="true"
    >
      <div
        ref={haloRef}
        className="absolute pointer-events-none select-none"
        style={{
          width: 'clamp(280px, 50vw, 600px)',
          aspectRatio: '1',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,54,125,0.25) 0%, rgba(16,54,125,0) 70%)',
          filter: 'blur(40px)',
          willChange: 'transform, opacity',
        }}
      />

      <img
        ref={logoRef}
        src={`${import.meta.env.BASE_URL}assets/logo-preloader-galerie-page.png`}
        alt=""
        className="logo-img pointer-events-none select-none relative"
        style={{
          width: 'clamp(220px, 40vw, 480px)',
          height: 'auto',
          willChange: 'transform, opacity',
        }}
        draggable="false"
      />
    </div>
  );
}
