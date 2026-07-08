import { useState } from 'react';
import { Mail, MapPin, CheckCircle, Loader2 } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

export default function Contact() {
  const { t, lang } = useLang();
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    const subject = encodeURIComponent(`[Portfolio] ${formData.service || 'Nouveau projet'}`);
    const body = encodeURIComponent(
      `Nom : ${formData.name}\nEmail : ${formData.email}\nService : ${formData.service}\n\nMessage :\n${formData.message}`
    );
    window.location.href = `mailto:hendeudimitri@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setSending(false);
      setSuccess(true);
      setFormData({ name: '', email: '', service: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    }, 800);
  };

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container">
        <div className="mb-12 max-w-2xl" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>
            {t.contact.eyebrow}
          </p>
          <h1 className="text-[clamp(32px,5vw,60px)] font-bold leading-tight whitespace-pre-line mb-4">
            {t.contact.headline}
          </h1>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6" data-aos="fade-up">
            <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-3 mb-4">
                <Mail size={18} style={{ color: 'var(--accent)' }} />
                <span className="text-sm font-medium">{t.contact.info.email_label}</span>
              </div>
              <a href="mailto:hendeudimitri@gmail.com" className="text-sm transition-colors" style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                hendeudimitri@gmail.com
              </a>
            </div>

            <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-3 mb-4">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent)' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span className="text-sm font-medium">{t.contact.info.phone_label}</span>
              </div>
              <a href="tel:+237696573184" className="text-sm transition-colors" style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                +237 696 573 184
              </a>
            </div>

            <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-3 mb-4">
                <MapPin size={18} style={{ color: 'var(--accent)' }} />
                <span className="text-sm font-medium">{t.contact.info.location_label}</span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t.contact.info.location_value}</p>
            </div>

            <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: '#22C55E' }} />
                <span className="text-sm font-medium">{t.contact.info.availability}</span>
              </div>
              <a
                href="https://wa.me/237696573184"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: '#25D366' }}
              >
                {t.contact.info.whatsapp_text}
              </a>
            </div>
          </div>

          <div className="lg:col-span-3" data-aos="fade-up" data-aos-delay="100">
            <form onSubmit={handleSubmit} className="p-8 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              {success && (
                <div className="flex items-center gap-2 mb-6 p-4 rounded-lg text-sm font-medium" style={{ backgroundColor: 'rgba(34,197,94,0.1)', color: '#22C55E' }}>
                  <CheckCircle size={18} /> {t.contact.form.success}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{t.contact.form.name}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-all duration-200"
                    style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{t.contact.form.email}</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-all duration-200"
                    style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{t.contact.form.service}</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-all duration-200"
                  style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                  onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                  onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <option value="">{lang === 'fr' ? 'Sélectionnez un service' : 'Select a service'}</option>
                  {t.contact.form.service_options.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{t.contact.form.message}</label>
                <textarea
                  required
                  rows="6"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg text-sm outline-none resize-none transition-all duration-200"
                  style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                  onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                  onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {sending ? <Loader2 size={18} className="animate-spin" /> : null}
                {t.contact.form.send}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
