import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark-mode');
  const [language, setLanguage] = useState(localStorage.getItem('lang') || 'ar');

  useEffect(() => {
    // Apply theme to body
    document.body.classList.remove('dark-mode', 'light-mode');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    // Apply language to html
    const dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem('lang', language);
  }, [language]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark-mode' ? 'light-mode' : 'dark-mode'));
  };

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, language, toggleLanguage }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
