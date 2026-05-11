import React from 'react';
import { useAppContext } from '../context/AppContext';
import { content } from '../data/content';

const Footer = () => {
  const { language } = useAppContext();
  const t = content.footer;

  return (
    <footer className="py-24 px-6 border-t border-white/5 transition-all duration-500 bg-[var(--dynamic-gradient)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-start">
        <div className="md:text-right">
          <img src="/logo.png" alt="NABDH Logo" className="w-16 h-16 mx-auto md:mr-0 mb-4 rounded-xl" />
          <h2 className="text-5xl font-black accent-text mb-6">
            {language === 'ar' ? 'نبض' : 'NABDH'}
          </h2>
          <p className="text-gray-500 max-w-sm">
            {t.tagline[language]}
          </p>
          <p className="text-lime-400 font-bold mt-4 tracking-widest">
            {content.contact.phone}
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-12 text-sm font-bold uppercase tracking-widest text-gray-400">
          <a href="#" className="hover:text-lime-400 transition-colors">{t.links.privacy[language]}</a>
          <a href="#" className="hover:text-lime-400 transition-colors">{t.links.shipping[language]}</a>
          <a href="#contact" className="hover:text-lime-400 transition-colors">{t.links.contact[language]}</a>
        </div>

        <div className="flex gap-6">
          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-lime-400 cursor-pointer transition-colors font-bold">IG</div>
          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-lime-400 cursor-pointer transition-colors font-bold">TW</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
