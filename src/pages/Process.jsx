import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

export default function Process() {
  const { t } = useLang();
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container">
        <div className="mb-16 max-w-2xl" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
            {t.process.eyebrow}
          </p>
          <h1 className="text-[clamp(32px,5vw,60px)] font-bold leading-tight whitespace-pre-line mb-4">
            {t.process.headline}
          </h1>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            {t.process.subtitle}
          </p>
        </div>

        <div className="relative mb-20">
          <div className="absolute left-[19px] top-0 bottom-0 w-px hidden md:block" style={{ backgroundColor: 'var(--border)' }} />
          {t.process.steps.map((step, i) => (
            <div
              key={i}
              className={`flex flex-col md:flex-row gap-6 md:gap-12 mb-12 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              data-aos="fade-up"
            >
              <div className="hidden md:flex md:w-1/2 justify-end">
                {i % 2 === 0 && (
                  <div className="max-w-md">
                    <div className="text-[80px] font-black leading-none mb-2" style={{ color: 'var(--accent)', opacity: 0.15 }}>
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                      {step.desc}
                    </p>
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                      style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}
                    >
                      {step.duration}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex md:hidden items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: 'var(--accent)', color: '#fff' }}>
                  {step.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {step.desc}
                  </p>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}
                  >
                    {step.duration}
                  </span>
                </div>
              </div>

              <div className="hidden md:flex md:w-1/2">
                {i % 2 === 1 && (
                  <div className="max-w-md">
                    <div className="text-[80px] font-black leading-none mb-2" style={{ color: 'var(--accent)', opacity: 0.15 }}>
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                      {step.desc}
                    </p>
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                      style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}
                    >
                      {step.duration}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-8 text-center" style={{ color: 'var(--accent)' }}>
            {t.process.faq_eyebrow}
          </p>
          <div className="max-w-2xl mx-auto space-y-3">
            {t.process.faq.map((item, i) => (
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

        <div className="text-center" data-aos="fade-up">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-base font-semibold text-white transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
