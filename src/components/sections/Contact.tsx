'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Mail, Phone, MapPin, CheckCircle2, MessageCircle, ExternalLink, Send } from 'lucide-react';

export default function Contact() {
  const { t, dir } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const socials = [
    { name: 'WhatsApp', href: 'https://wa.me/201225254772', icon: MessageCircle },
    { name: 'Email', href: 'mailto:ahmedabuelsaud163290@gmail.com', icon: Mail },
    { name: 'Instagram', href: 'https://instagram.com', icon: ExternalLink },
    { name: 'Behance', href: 'https://behance.net', icon: ExternalLink },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: ExternalLink },
  ];

  return (
    <section id="contact" className="relative py-32 bg-black text-white overflow-hidden border-t border-zinc-900">
      {/* Background ambient graphite lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-zinc-800/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-zinc-800 bg-zinc-950/80 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-mono">
              {t('contact_badge')}
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4 uppercase">
            {t('contact_headline')}
          </h2>
          <p className="text-lg sm:text-xl text-zinc-400 font-light tracking-wide uppercase">
            {t('contact_subheadline')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          {/* Direct Details Sidebar */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 border border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] font-mono tracking-wider mb-8">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {t('availability_badge')}
              </div>

              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-8">
                {t('contact_direct_title')}
              </h3>

              <div className="space-y-6">
                {/* Email Item */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 text-white flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 mb-1">
                      {t('contact_email_label')}
                    </div>
                    <a
                      href={`mailto:${t('contact_email_val')}`}
                      className="text-sm font-mono text-zinc-200 hover:text-white transition-colors underline-offset-4 hover:underline select-all"
                    >
                      {t('contact_email_val')}
                    </a>
                  </div>
                </div>

                {/* Phone & WhatsApp Item */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 text-white flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 mb-1">
                      {t('contact_phone_label')}
                    </div>
                    <div className="flex flex-col gap-3">
                      <a
                        href={`tel:${t('contact_phone_val')}`}
                        className="text-sm font-mono text-zinc-200 hover:text-white transition-colors underline-offset-4 hover:underline select-all"
                      >
                        {t('contact_phone_val')}
                      </a>
                      <a
                        href="https://wa.me/201225254772"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold tracking-wider transition-all w-fit"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WHATSAPP DIRECT</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Location Item */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 text-white flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 mb-1">
                      {t('contact_location_label')}
                    </div>
                    <div className="text-sm text-zinc-200 font-mono">
                      {t('contact_location_val')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials / Creative Portals */}
            <div className="mt-12 pt-8 border-t border-zinc-900">
              <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 mb-4">
                {t('contact_socials_title')}
              </div>
              <div className="flex flex-wrap gap-2">
                {socials.map((soc, idx) => {
                  const Icon = soc.icon;
                  return (
                    <a
                      key={idx}
                      href={soc.href}
                      target={soc.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
                    >
                      <Icon className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{soc.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 border border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
            {submitted ? (
              <div className="py-20 text-center flex flex-col items-center justify-center">
                <div className="w-14 h-14 bg-white/10 border border-white/20 flex items-center justify-center text-white mb-6">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight uppercase">Message Received</h3>
                <p className="text-zinc-400 max-w-md mx-auto text-sm leading-relaxed">
                  {t('form_success_alert')}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 px-6 py-2.5 bg-zinc-900 border border-zinc-800 text-xs font-mono font-semibold text-zinc-300 hover:text-white transition-colors"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400 mb-2">
                      {t('form_name_label')}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t('form_name_placeholder')}
                      className="w-full px-4 py-3 bg-black border border-zinc-800 text-white placeholder:text-zinc-700 focus:outline-none focus:border-white text-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400 mb-2">
                      {t('form_email_label')}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={t('form_email_placeholder')}
                      className="w-full px-4 py-3 bg-black border border-zinc-800 text-white placeholder:text-zinc-700 focus:outline-none focus:border-white text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400 mb-2">
                      {t('form_service_label')}
                    </label>
                    <select
                      className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-white text-sm transition-colors"
                    >
                      <option>{t('form_service_opt1')}</option>
                      <option>{t('form_service_opt2')}</option>
                      <option>{t('form_service_opt3')}</option>
                      <option>{t('form_service_opt4')}</option>
                      <option>{t('form_service_opt5')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400 mb-2">
                      {t('form_budget_label')}
                    </label>
                    <select
                      className="w-full px-4 py-3 bg-black border border-zinc-800 text-white focus:outline-none focus:border-white text-sm transition-colors"
                    >
                      <option>{t('form_budget_opt1')}</option>
                      <option>{t('form_budget_opt2')}</option>
                      <option>{t('form_budget_opt3')}</option>
                      <option>{t('form_budget_opt4')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400 mb-2">
                    {t('form_message_label')}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={t('form_message_placeholder')}
                    className="w-full px-4 py-3 bg-black border border-zinc-800 text-white placeholder:text-zinc-700 focus:outline-none focus:border-white text-sm transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-bold text-xs tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                  ) : (
                    <>
                      <span>{t('form_submit_btn')}</span>
                      <Send className={`w-3.5 h-3.5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
