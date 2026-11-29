'use client';

import { useLanguage } from '@/context/LanguageContext';
import { ArrowUp, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-black text-zinc-400 py-16 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
          {/* Logo & Brand */}
          <div className="md:col-span-5 flex flex-col">
            <span className="font-bold text-2xl tracking-tighter text-white">
              {t('brand_name')}
            </span>
            <span className="text-[10px] tracking-[0.25em] text-zinc-500 uppercase font-semibold mt-1">
              {t('brand_title')}
            </span>
            <p className="text-zinc-400 text-xs mt-4 max-w-sm leading-relaxed">
              {t('brand_tagline')}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-[11px] font-bold tracking-widest text-white uppercase">Navigation</span>
            <div className="flex flex-col gap-2 text-xs text-zinc-400">
              <a href="#home" className="hover:text-white transition-colors">
                {t('nav_home')}
              </a>
              <a href="#work" className="hover:text-white transition-colors">
                {t('nav_work')}
              </a>
              <a href="#about" className="hover:text-white transition-colors">
                {t('nav_about')}
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                {t('nav_contact')}
              </a>
            </div>
          </div>

          {/* Contact Details in Footer */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-[11px] font-bold tracking-widest text-white uppercase">Contact & Location</span>
            <div className="flex flex-col gap-2.5 text-xs text-zinc-400 font-mono">
              <a
                href="mailto:ahmedabuelsaud163290@gmail.com"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-zinc-300" />
                <span>ahmedabuelsaud163290@gmail.com</span>
              </a>
              <a
                href="tel:01225254772"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-zinc-300" />
                <span>01225254772</span>
              </a>
              <a
                href="https://wa.me/201225254772"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: +201225254772</span>
              </a>
              <div className="inline-flex items-center gap-2 text-zinc-400">
                <MapPin className="w-4 h-4 text-zinc-300" />
                <span>{t('contact_location_val')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & scroll-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <div>© {new Date().getFullYear()} {t('brand_name')}. {t('footer_rights')}</div>
          <a
            href="#home"
            className="flex items-center gap-2 px-4 py-2 border border-zinc-900 bg-zinc-950 text-xs font-mono text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
          >
            <span>{t('footer_top')}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
