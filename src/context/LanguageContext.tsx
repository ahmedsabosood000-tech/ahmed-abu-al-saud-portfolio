'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'ar';

export interface Translations {
  [key: string]: {
    en: string;
    ar: string;
  };
}

export const translations: Translations = {
  // Brand & Placeholders
  brand_name: { en: 'AHMED ABU AL-SAUD', ar: 'أحمد أبو السعود' },
  brand_title: { en: 'MULTIDISCIPLINARY DESIGNER', ar: 'مصمم متعدد التخصصات' },
  brand_tagline: { en: 'Creative visuals. Powerful storytelling.', ar: 'مرئيات إبداعية. سرد قصصي قوي.' },

  // Navbar
  nav_home: { en: 'HOME', ar: 'الرئيسية' },
  nav_work: { en: 'WORK', ar: 'أعمالي' },
  nav_about: { en: 'ABOUT', ar: 'عني' },
  nav_contact: { en: 'CONTACT', ar: 'تواصل' },
  nav_cta: { en: "LET'S TALK", ar: 'فلنتحدث' },

  // Hero Section
  hero_tag: { en: 'MULTIDISCIPLINARY DESIGNER', ar: 'مصمم متعدد التخصصات' },
  hero_title_1: { en: 'AHMED', ar: 'أحمد' },
  hero_title_2: { en: 'ABU AL-SAUD', ar: 'أبو السعود' },
  hero_description: {
    en: 'Professional Video Editing & Post-Production. Graphic Design & Image Manipulation. Advertising Creatives. Motion Graphics. Visual Storytelling.',
    ar: 'مونتاج فيديو احترافي وما بعد الإنتاج. تصميم جرافيك ومعالجة صور. تصميمات إعلانية. موشن جرافيك. سرد قصصي بصري.',
  },
  hero_btn_explore: { en: 'EXPLORE MY WORK', ar: 'استكشف أعمالي' },
  hero_btn_contact: { en: "LET'S TALK", ar: 'فلنتحدث' },
  hero_scroll: { en: 'SCROLL TO EXPLORE', ar: 'مرر للاستكشاف' },

  // About Section
  about_headline: { en: 'I TURN IDEAS INTO VISUAL EXPERIENCES.', ar: 'أحول الأفكار إلى تجارب بصرية.' },
  about_description: {
    en: 'Ahmed Abu Al-Saud is a multidisciplinary designer combining visual creativity, video editing, graphic design, and modern digital storytelling. With a focus on high-end experimental design and cinematic quality.',
    ar: 'أحمد أبو السعود مصمم متعدد التخصصات يجمع بين الإبداع البصري، ومونتاج الفيديو، والتصميم الجرافيكي، والسرد القصصي الرقمي الحديث. مع التركيز على التصميم التجريبي الراقي والجودة السينمائية.',
  },
  about_skills_title: { en: 'SOFTWARE & SKILLS', ar: 'البرامج والمهارات' },

  // Work Categories
  category_video: { en: 'VIDEO EDITING', ar: 'مونتاج الفيديو' },
  category_graphic: { en: 'GRAPHIC DESIGN', ar: 'التصميم الجرافيكي' },

  // Video Editing Subcategories
  video_commercial: { en: 'Commercial Advertising', ar: 'الإعلانات التجارية' },
  video_realestate: { en: 'Real Estate Videos', ar: 'عقارات' },
  video_social: { en: 'Social Media Reels', ar: 'فيديوهات قصيرة' },
  video_cinematic: { en: 'Cinematic Editing', ar: 'مونتاج سينمائي' },
  video_motion: { en: 'Motion Graphics', ar: 'موشن جرافيك' },

  // Graphic Design Subcategories
  graphic_advertising: { en: 'Advertising Designs', ar: 'تصميمات إعلانية' },
  graphic_campaigns: { en: 'Social Media Campaigns', ar: 'حملات تواصل اجتماعي' },
  graphic_posters: { en: 'Posters', ar: 'بوسترات' },
  graphic_compositions: { en: 'Creative Compositions', ar: 'تكوينات إبداعية' },
  graphic_manipulation: { en: 'Image Manipulation', ar: 'معالجة الصور' },

  // Projects Gallery
  projects_badge: { en: 'SELECTED WORKS', ar: 'أعمال مختارة' },
  projects_title: { en: 'FEATURED PORTFOLIO', ar: 'معرض الأعمال المميزة' },
  projects_subtitle: {
    en: 'A curated showcase of video editing, graphic design, advertising creatives, and motion storytelling.',
    ar: 'مجموعة مختارة من أعمال المونتاج، والتصميم الجرافيكي، والتصميمات الإعلانية، والسرد الحركي.',
  },
  filter_all: { en: 'All Disciplines', ar: 'كافة التخصصات' },
  filter_3d: { en: '3D CGI', ar: 'ثلاثي الأبعاد' },
  filter_motion: { en: 'Motion', ar: 'موشن جرافيك' },
  filter_video: { en: 'Video Editing', ar: 'مونتاج فيديو' },
  filter_graphic: { en: 'Graphic Design', ar: 'تصميم جرافيكي' },
  project_view_details: { en: 'Inspect Project', ar: 'عرض تفاصيل المشروع' },
  project_modal_role: { en: 'Role & Responsibilities', ar: 'الدور والمهام' },
  project_modal_tools: { en: 'Software & Tools', ar: 'البرامج والأدوات' },
  project_modal_client: { en: 'Client / Purpose', ar: 'الجهة / الغرض' },
  project_modal_overview: { en: 'Project Overview', ar: 'نظرة عامة على المشروع' },
  project_modal_year: { en: 'Production Year', ar: 'سنة الإنتاج' },

  // Video Editing Section
  video_badge: { en: 'POST-PRODUCTION & CUTS', ar: 'المونتاج وما بعد الإنتاج' },
  video_title: { en: 'PROFESSIONAL VIDEO EDITING', ar: 'مونتاج الفيديو الاحترافي' },
  video_subtitle: {
    en: 'Pacing, narrative rhythm, sound design, and color grading that captivate audiences from first frame to last.',
    ar: 'إيقاع بصري وسرد سينمائي وهندسة صوت وتصحيح ألوان يأسر المشاهدين من اللحظة الأولى.',
  },
  video_player_placeholder: { en: 'Interactive Video Reel Player', ar: 'مشغل الفيديو التفاعلي' },
  video_replace_tip: { en: '[Replace with your Showreel URL or Video Link]', ar: '[استبدل برابط شو ريل أو ملف الفيديو الخاص بك]' },
  video_res_tag: { en: '4K DCI · 24fps · ProRes 4444 XQ', ar: '4K DCI · 24fps · ProRes 4444 XQ' },

  // Motion Graphics Section
  motion_badge: { en: 'KINETIC MOTION & VFX', ar: 'الموشن جرافيك والمؤثرات' },
  motion_title: { en: 'MOTION GRAPHICS & ANIMATION', ar: 'الموشن جرافيك والتحريك' },
  motion_subtitle: {
    en: 'Transforming concepts into choreographed kinetic motion, title design, and broadcast branding.',
    ar: 'تحويل الأفكار إلى حركات متناسقة، ومقدمات سينمائية، وتصميمات بصرية للقنوات والعلامات.',
  },

  // Graphic Design Section
  graphic_badge: { en: 'EDITORIAL & VISUALS', ar: 'التصميم والهوية البصرية' },
  graphic_title: { en: 'GRAPHIC DESIGN & MANIPULATION', ar: 'التصميم الجرافيكي ومعالجة الصور' },
  graphic_subtitle: {
    en: 'High-impact advertising designs, creative image compositions, posters, and brand visuals.',
    ar: 'تصميمات إعلانية عالية التأثير، وتكوينات صور إبداعية، وبوسترات، وهويات بصرية متكاملة.',
  },

  // Contact Section
  contact_headline: { en: 'HAVE A PROJECT IN MIND?', ar: 'لديك مشروع في بالك؟' },
  contact_subheadline: { en: "LET'S CREATE SOMETHING EXTRAORDINARY.", ar: 'لنصنع شيئاً استثنائياً.' },
  contact_badge: { en: 'GET IN TOUCH', ar: 'تواصل معي' },
  availability_badge: { en: 'Available for new projects', ar: 'متاح للمشاريع الجديدة' },
  contact_direct_title: { en: 'Direct Communication', ar: 'بيانات التواصل المباشر' },
  contact_email_label: { en: 'Email', ar: 'البريد الإلكتروني' },
  contact_phone_label: { en: 'Phone / WhatsApp', ar: 'الهاتف / واتساب' },
  contact_location_label: { en: 'Location', ar: 'الموقع' },
  contact_email_val: { en: 'ahmedabuelsaud163290@gmail.com', ar: 'ahmedabuelsaud163290@gmail.com' },
  contact_phone_val: { en: '01225254772', ar: '01225254772' },
  contact_whatsapp_val: { en: 'https://wa.me/201225254772', ar: 'https://wa.me/201225254772' },
  contact_location_val: { en: 'Mansoura, Egypt', ar: 'المنصورة، مصر' },
  contact_socials_title: { en: 'Creative Portals & Socials', ar: 'المنصات وحسابات التواصل' },
  form_name_label: { en: 'Full Name', ar: 'الاسم الكامل' },
  form_name_placeholder: { en: 'e.g. Sarah Jenkins', ar: 'مثال: أحمد عبد الله' },
  form_email_label: { en: 'Email Address', ar: 'البريد الإلكتروني' },
  form_email_placeholder: { en: 'e.g. sarah@company.com', ar: 'مثال: ahmed@example.com' },
  form_service_label: { en: 'Service Needed', ar: 'الخدمة المطلوبة' },
  form_service_opt1: { en: 'Professional Video Editing', ar: 'مونتاج فيديو احترافي' },
  form_service_opt2: { en: 'Graphic Design & Manipulation', ar: 'تصميم جرافيكي ومعالجة صور' },
  form_service_opt3: { en: 'Advertising Creatives', ar: 'تصميمات إعلانية' },
  form_service_opt4: { en: 'Motion Graphics', ar: 'موشن جرافيك' },
  form_service_opt5: { en: 'Comprehensive Creative Package', ar: 'حزمة إبداعية شاملة' },
  form_budget_label: { en: 'Approximate Budget', ar: 'الميزانية التقديرية' },
  form_budget_placeholder: { en: 'Select budget range', ar: 'اختر نطاق الميزانية' },
  form_budget_opt1: { en: 'Custom / Flexible', ar: 'مرنة / حسب المتطلبات' },
  form_budget_opt2: { en: '$1,000 - $3,000', ar: '$1,000 - $3,000' },
  form_budget_opt3: { en: '$3,000 - $7,000', ar: '$3,000 - $7,000' },
  form_budget_opt4: { en: '$7,000 - $15,000+', ar: '+$7,000 - $15,000' },
  form_message_label: { en: 'Project Details & Goals', ar: 'تفاصيل المشروع وأهدافه' },
  form_message_placeholder: {
    en: 'Describe your vision, timeline, and any reference materials...',
    ar: 'اشرح فكرة مشروعك، والجدول الزمني المتوقع، وأي مراجع أو روابط مهمة...',
  },
  form_submit_btn: { en: 'Send Inquiries', ar: 'إرسال تفاصيل المشروع' },
  form_success_alert: {
    en: 'Thank you! Your inquiry has been received. I will reply within 24–48 hours.',
    ar: 'شكراً لك! تم استلام رسالتك بنجاح. سأتواصل معك خلال 24–48 ساعة.',
  },
  footer_rights: { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' },
  footer_credit: {
    en: 'Designed and built as an immersive 3D bilingual portfolio.',
    ar: 'صُمم ونُفذ كمعرض أعمال إبداعي تفاعلي ثلاثي الأبعاد.',
  },
  footer_top: { en: 'Back to Top', ar: 'العودة للأعلى' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
  dir: 'ltr',
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir: language === 'ar' ? 'rtl' : 'ltr' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
