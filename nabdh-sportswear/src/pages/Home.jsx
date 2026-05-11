import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => {
  const { language } = useAppContext();

  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const products = [
    { name: { ar: 'تيشيرت النبض الحراري', en: 'Pulse Thermal Tee' }, price: '2,250', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000' },
    { name: { ar: 'بنطال التعافي الضاغط', en: 'Compression Recovery Pants' }, price: '4,250', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1000' },
    { name: { ar: 'سترة النخبة', en: 'Elite Performance Hoodie' }, price: '5,500', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000' },
    { name: { ar: 'حذاء النبض السريع', en: 'Pulse Speed Shoes' }, price: '8,000', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000' },
  ];

  return (
    <div className="min-h-screen transition-all duration-500 overflow-x-hidden">
      <Navbar />

      <section className="pt-32 pb-12 px-6">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6"
        >
          <div>
            <h1 className="text-4xl md:text-6xl font-black mb-4 uppercase">
              {language === 'ar' ? 'مرحباً بك، أيها البطل' : 'Welcome, Athlete'}
            </h1>
            <p className="text-gray-500 text-lg">
              {language === 'ar' ? 'استكشف أحدث المعدات المصممة لتتجاوز حدودك.' : 'Explore the latest gear engineered to push your limits.'}
            </p>
          </div>
          <div className="glass p-6 rounded-2xl flex items-center gap-6 border-none shadow-xl">
            <div className="text-center">
              <span className="block text-2xl font-black accent-text">1,240</span>
              <span className="text-[10px] uppercase font-bold text-gray-500">
                {language === 'ar' ? 'نقاط النبض' : 'Pulse Points'}
              </span>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="text-center">
              <span className="block text-2xl font-black text-white">
                {language === 'ar' ? 'ذهبي' : 'Gold'}
              </span>
              <span className="text-[10px] uppercase font-bold text-gray-500">
                {language === 'ar' ? 'المستوى' : 'Tier'}
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Gym Gear', 'Running', 'Recovery'].map((cat, i) => (
            <motion.div 
              key={cat}
              initial="hidden"
              animate="visible"
              variants={revealVariants}
              transition={{ delay: 0.1 * i }}
              className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer"
            >
              <img 
                src={`https://images.unsplash.com/photo-${i === 0 ? '1534438327276-14e5300c3a48' : i === 1 ? '1476480862126-209bfaa8edc8' : '1544367567-0f2fcb009e0b'}?auto=format&fit=crop&q=80`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={cat}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h2 className="text-3xl font-black uppercase tracking-tighter text-white">
                  {language === 'ar' ? ['ملابس الجيم', 'الجري', 'التعافي'][i] : cat}
                </h2>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="transition-all duration-500 py-24 px-6 bg-[var(--dynamic-section)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-16">
            <h2 className="text-4xl font-black uppercase">
              {language === 'ar' ? 'أحدث الإصدارات' : 'Latest Drops'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={revealVariants}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 relative">
                  <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={p.name[language]} />
                  {i === 0 && <div className="absolute top-4 left-4 accent-bg text-black px-3 py-1 rounded-full text-[10px] font-black uppercase">{language === 'ar' ? 'جديد' : 'New'}</div>}
                </div>
                <h4 className="text-xl font-bold mb-1 group-hover:accent-text transition-colors">{p.name[language]}</h4>
                <p className="text-gray-500 font-bold">{p.price} {language === 'ar' ? 'ج.م' : 'EGP'}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
