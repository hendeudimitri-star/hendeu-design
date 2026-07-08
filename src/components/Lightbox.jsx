import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

export default function Lightbox({ items = [], initialIndex = 0, onClose = () => {} }) {
  const { t, lang } = useLang();

  const safeInit = Number.isFinite(initialIndex) && initialIndex >= 0 && initialIndex < items.length ? initialIndex : 0;
  const [active, setActive] = useState(safeInit);
  const [loaded, setLoaded] = useState(false);
  const [container, setContainer] = useState(null);

  const overlayRef = useRef(null);
  const imgRef = useRef(null);
  const touchStartX = useRef(null);
  const touchDelta = useRef(0);

  // create portal container on mount
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const el = document.createElement('div');
    el.setAttribute('data-lightbox-portal', '');
    document.body.appendChild(el);
    setContainer(el);
    return () => {
      if (el.parentNode) el.parentNode.removeChild(el);
    };
  }, []);

  // sync initial index if parent changes it
  useEffect(() => {
    setActive(safeInit);
    setLoaded(false);
  }, [safeInit, items]);

  const total = items.length;
  const single = total <= 1;
  const current = items?.[active] ?? null;

  // lock scroll while open
  useEffect(() => {
    const prev = { overflow: document.body.style.overflow };
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev.overflow || ''; };
  }, []);

  // preload neighbors
  useEffect(() => {
    if (!current || single) return;
    const prevIdx = active === 0 ? total - 1 : active - 1;
    const nextIdx = active === total - 1 ? 0 : active + 1;
    [items[prevIdx], items[nextIdx]].forEach((it) => {
      if (it?.src) {
        const im = new Image();
        im.src = it.src;
      }
    });
  }, [active, items, total, single, current]);

  const go = useCallback((dir) => {
    if (single) return;
    setLoaded(false);
    setActive((i) => {
      const next = (i + dir + total) % total;
      return next;
    });
  }, [total, single]);

  const goNext = useCallback(() => go(1), [go]);
  const goPrev = useCallback(() => go(-1), [go]);

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, onClose]);

  // focus trap (simple): keep focus on close button
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const focusable = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const onTab = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };
    overlay.addEventListener('keydown', onTab);
    return () => overlay.removeEventListener('keydown', onTab);
  }, [container]);

  // touch handlers for swipe
  const onTouchStart = (e) => {
    if (!e.touches || e.touches.length === 0) return;
    touchStartX.current = e.touches[0].clientX;
    touchDelta.current = 0;
  };
  const onTouchMove = (e) => {
    if (touchStartX.current === null) return;
    const x = e.touches[0].clientX;
    touchDelta.current = x - touchStartX.current;
    if (imgRef.current) imgRef.current.style.transform = `translateX(${touchDelta.current}px)`;
  };
  const onTouchEnd = () => {
    const d = touchDelta.current;
    if (Math.abs(d) > 80) {
      if (d > 0) goPrev(); else goNext();
    } else {
      if (imgRef.current) imgRef.current.style.transform = 'translateX(0)';
    }
    touchStartX.current = null;
    touchDelta.current = 0;
  };

  if (!container || !current) return null;

  const overlay = (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={t?.gallery?.lightbox_close || 'Lightbox'}
      className="fixed inset-0 z-[99999] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.9)' }}
      onClick={onClose}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label={t?.gallery?.lightbox_close || 'Close'}
        className="absolute top-5 right-5 z-30 text-white/80 hover:text-white p-2 rounded-md focus:outline-2 focus:outline-white"
      >
        <X size={26} />
      </button>

      {!single && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            aria-label={t?.gallery?.lightbox_prev || 'Previous'}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-30 text-white/70 hover:text-white p-2 rounded-md"
          >
            <ChevronLeft size={36} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            aria-label={t?.gallery?.lightbox_next || 'Next'}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-30 text-white/70 hover:text-white p-2 rounded-md"
          >
            <ChevronRight size={36} />
          </button>

          <div className="absolute top-5 left-5 z-30 text-white/60 text-sm">
            {active + 1} / {total}
          </div>
        </>
      )}

      <div
        className="w-full h-full flex items-center justify-center p-6"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div style={{ maxWidth: '92vw', maxHeight: '88vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            ref={imgRef}
            src={current.src}
            alt={lang === 'fr' ? current.alt_fr : current.alt_en}
            onLoad={() => setLoaded(true)}
            className="max-w-full max-h-[88vh] object-contain rounded-lg select-none"
            draggable={false}
            style={{ transition: 'opacity 240ms ease, transform 240ms ease', opacity: loaded ? 1 : 0 }}
          />
        </div>
      </div>
    </div>
  );

  return createPortal(overlay, container);
}
