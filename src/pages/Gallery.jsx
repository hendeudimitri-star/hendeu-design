import { useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { galleryItems } from '../data/gallery';
import Lightbox from '../components/Lightbox';
import GalleryPreloader from '../components/GalleryPreloader';

export default function Gallery() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const [ready, setReady] = useState(false);

  const filtered = filter === 'all' ? galleryItems : galleryItems.filter(item => item.category === filter);

  return (
    <>
      {!ready && <GalleryPreloader onComplete={() => setReady(true)} />}

      <div
        className="section-pad pt-28 lg:pt-36"
        style={{
          opacity: ready ? 1 : 0,
          visibility: ready ? 'visible' : 'hidden',
          pointerEvents: ready ? 'auto' : 'none',
          transform: ready ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.45s ease, transform 0.45s ease',
          willChange: 'transform, opacity',
        }}
      >
      <div className="container">
        <div className="mb-12" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
            {t.gallery.eyebrow}
          </p>
          <h1 className="text-[clamp(32px,5vw,60px)] font-bold leading-tight mb-4">
            {t.gallery.headline}
          </h1>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            {t.gallery.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10" data-aos="fade-up">
          {[
            { key: 'all', label: t.gallery.filter_all },
            { key: 'brand', label: t.gallery.filter_brand },
            { key: 'ui', label: t.gallery.filter_ui },
            { key: 'print', label: t.gallery.filter_print },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: filter === f.key ? 'var(--accent)' : 'var(--bg-card)',
                color: filter === f.key ? '#fff' : 'var(--text-secondary)',
                border: filter === f.key ? 'none' : '1px solid var(--border)',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              className="gallery-item cursor-pointer overflow-hidden rounded-xl mb-4 break-inside-avoid"
              onClick={() => setLightbox(index)}
              data-aos="fade-up"
            >
              <img
                src={item.src}
                alt={lang === 'fr' ? item.alt_fr : item.alt_en}
                className="w-full h-auto transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox
          items={filtered}
          initialIndex={lightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
    </>
  );
}
