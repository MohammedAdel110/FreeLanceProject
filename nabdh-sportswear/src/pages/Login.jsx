import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { content } from '../data/content';
import { Sun, Moon } from 'lucide-react';

const Login = () => {
  const { theme, toggleTheme, language, toggleLanguage } = useAppContext();
  const navigate = useNavigate();
  const t = content.nav;

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="h-screen flex items-center justify-center p-6 relative overflow-hidden transition-all duration-500">
      {/* Animated Background */}
      <div className="fixed inset-0 z-[-1] transition-all duration-500 bg-[radial-gradient(circle_at_center,#0a0a0a_0%,#000_100%)] dark:bg-[radial-gradient(circle_at_center,#0a0a0a_0%,#000_100%)] light-mode:bg-[radial-gradient(circle_at_center,#ffffff_0%,#f4f4f5_100%)]">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-lime-400 opacity-10 blur-[100px] rounded-full"
        />
        <motion.div 
          animate={{ x: [0, -80, 0], y: [0, -40, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-lime-400 opacity-10 blur-[100px] rounded-full"
        />
      </div>

      {/* Toggles */}
      <div className="fixed top-8 right-8 z-50 flex gap-4">
        <button onClick={toggleTheme} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
          {theme === 'dark-mode' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button onClick={toggleLanguage} className="font-black text-sm glass px-4 py-2 rounded-full hover:bg-lime-400 hover:text-black transition-all cursor-pointer">
          {language === 'ar' ? 'EN' : 'AR'}
        </button>
      </div>

      {/* Login Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass p-10 rounded-[2.5rem] shadow-2xl relative"
      >
        <div className="text-center mb-10">
          <Link to="/">
            <img src="/logo.png" alt="NABDH Logo" className="w-16 h-16 mx-auto mb-4 rounded-xl hover:scale-110 transition-transform" />
          </Link>
          <h1 className="text-3xl font-black accent-text mb-2">
            {language === 'ar' ? 'تسجيل الدخول' : 'Welcome Back'}
          </h1>
          <p className="text-gray-400">
            {language === 'ar' ? 'عد إلى مسار التميز' : 'Continue your journey to the top'}
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-500">
              {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
            </label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              className="w-full bg-black/20 border border-white/10 p-4 rounded-2xl focus:outline-none focus:border-lime-400 transition-all text-white" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-500">
              {language === 'ar' ? 'كلمة المرور' : 'Password'}
            </label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-black/20 border border-white/10 p-4 rounded-2xl focus:outline-none focus:border-lime-400 transition-all text-white" 
            />
          </div>

          <div className="flex justify-between items-center text-sm font-bold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-lime-400" />
              <span>{language === 'ar' ? 'تذكرني' : 'Remember me'}</span>
            </label>
            <a href="#" className="accent-text hover:underline">{language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}</a>
          </div>

          <button type="submit" className="w-full accent-bg text-black font-black py-4 rounded-2xl glow transition-all text-lg shadow-lg">
            {language === 'ar' ? 'دخول' : 'Login'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          <span>{language === 'ar' ? 'ليس لديك حساب؟' : "Don't have an account?"}</span>
          <a href="#" className="font-black text-white hover:text-lime-400 ml-1 transition-colors">
            {language === 'ar' ? 'اشترك الآن' : 'Sign Up'}
          </a>
        </div>

        <Link to="/" className="absolute -bottom-12 left-0 w-full text-center text-xs text-gray-600 hover:text-white transition-colors">
          {language === 'ar' ? '← العودة للرئيسية' : '← Back to Home'}
        </Link>
      </motion.div>
    </div>
  );
};

export default Login;
