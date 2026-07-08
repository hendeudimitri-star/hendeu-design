import { useLang } from '../context/LanguageContext';
import { projects } from '../data/projects';

export default function Portfolio() {
  const { t, lang } = useLang();

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container">
        <div className="mb-12" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
            {t.portfolio.eyebrow}
          </p>
          <h1 className="text-[clamp(32px,5vw,60px)] font-bold leading-tight mb-4">
            {t.portfolio.headline}
          </h1>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            {t.portfolio.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
              data-aos="fade-up"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-56 overflow-hidden relative group"
              >
                <img
                  src={project.cover}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </a>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
                    {project.category === 'brand' ? t.portfolio.filter_brand : t.portfolio.filter_ui}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{project.year}</span>
                </div>
                <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'fr' ? project.subtitle_fr : project.subtitle_en}
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {lang === 'fr' ? project.desc_fr : project.desc_en}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-2.5 py-0.5 rounded text-xs font-medium"
                      style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold transition-colors hover:gap-2"
                  style={{ color: 'var(--accent)' }}
                >
                  {t.portfolio.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
