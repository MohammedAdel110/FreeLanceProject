import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { content } from '../data/content';
import { Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const { theme, toggleTheme, language, toggleLanguage } = useAppContext();
  const t = content.nav;

  return (
    <nav className="fixed top-0 w-full z-[100] glass px-6 py-5 flex justify-between items-center transition-all duration-300">
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="NABDH Logo" className="w-10 h-10 rounded-lg logo-img transition-transform hover:scale-110" />
          <div className="text-3xl font-black accent-text tracking-tighter">
            {language === 'ar' ? 'نبض' : 'NABDH'}
          </div>
        </Link>
      </div>
      
      <div className="hidden lg:flex gap-10 text-sm font-bold uppercase tracking-widest">
        <a href="#hero" className="hover:text-lime-400 transition-colors">{t.home[language]}</a>
        <a href="#about" className="hover:text-lime-400 transition-colors">{t.about[language]}</a>
        <a href="#features" className="hover:text-lime-400 transition-colors">{t.features[language]}</a>
        <a href="#collection" className="hover:text-lime-400 transition-colors">{t.collection[language]}</a>
        <a href="#testimonials" className="hover:text-lime-400 transition-colors">{t.reviews[language]}</a>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        >
          {theme === 'dark-mode' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button 
          onClick={toggleLanguage}
          className="font-black text-sm glass px-4 py-2 rounded-full hover:bg-lime-400 hover:text-black transition-all cursor-pointer"
        >
          {language === 'ar' ? 'EN' : 'AR'}
        </button>
        <Link to="/login" className="hidden sm:block font-bold hover:text-lime-400 transition-colors">
          {t.login[language]}
        </Link>
        <a href="#offer" className="accent-bg text-black px-6 py-2 rounded-full font-black text-xs uppercase hidden sm:block glow shadow-lg">
          {t.shopNow[language]}
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
