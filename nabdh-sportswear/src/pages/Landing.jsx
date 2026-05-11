import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { content } from '../data/content';
import { Check, ArrowRight, Star } from 'lucide-react';

const Landing = () => {
  const { language } = useAppContext();
  const c = content;

  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover opacity-40" 
            alt="Athlete" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--dynamic-gradient)] transition-all duration-500"></div>
        </div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={revealVariants}
          className="relative z-10 text-center px-4 max-w-5xl"
        >
          <span className="accent-text font-black tracking-[0.3em] uppercase text-sm mb-4 block">
            {c.hero.badge[language]}
          </span>
          <h1 className="text-5xl md:text-9xl font-black mb-8 leading-[1.1] tracking-tighter">
            {c.hero.title[language]}
          </h1>
          <p className="text-xl md:text-3xl mb-12 text-gray-300 font-light max-w-3xl mx-auto leading-relaxed">
            {c.hero.subtitle[language]}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#offer" className="accent-bg text-black font-black py-6 px-14 rounded-full text-xl glow transition-all shadow-xl hover:scale-105">
              {c.hero.ctaStart[language]}
            </a>
            <a href="#collection" className="border-2 border-white/20 hover:bg-white/10 font-black py-6 px-14 rounded-full text-xl transition-all hover:scale-105">
              {c.hero.ctaView[language]}
            </a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase">{c.about.title[language]}</h2>
            <p className="text-lg text-gray-400 leading-relaxed mb-8">{c.about.desc[language]}</p>
            <ul className="space-y-4">
              {c.about.points.map((p, i) => (
                <li key={i} className="flex items-center gap-4">
                  <span className="accent-text font-black"><Check size={20} /></span>
                  <span>{p[language]}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80" 
              className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
              alt="Brand Story" 
            />
            <div className="absolute -bottom-10 -left-10 glass p-8 rounded-2xl hidden lg:block animate-float shadow-2xl">
              <span className="text-5xl font-black accent-text">+10k</span>
              <p className="text-xs uppercase font-bold">{c.about.stats[language]}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 transition-all duration-500 bg-[var(--dynamic-section)]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6 uppercase">{c.features.title[language]}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-xl">{c.features.subtitle[language]}</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {c.features.items.map((item, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={revealVariants}
                transition={{ delay: i * 0.1 }}
                className="glass p-12 rounded-[3rem] border-none group hover:scale-[1.02] transition-all"
              >
                <div className="w-20 h-20 accent-bg flex items-center justify-center rounded-2xl mb-8 group-hover:bg-white group-hover:shadow-[0_10px_20px_rgba(204,255,0,0.3)] transition-all">
                  <Star size={40} className="text-black transition-transform group-hover:scale-110" />
                </div>
                <h3 className="text-3xl font-black mb-6">{item.title[language]}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{item.desc[language]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase">{c.collection.title[language]}</h2>
            <a href="#" className="accent-text font-bold underline underline-offset-8 decoration-2 hover:text-white transition-colors">
              {c.collection.shopAll[language]}
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.collection.items.map((item, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={revealVariants}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-3xl h-[500px] cursor-pointer"
              >
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt={item.title[language]} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-10 flex flex-col justify-end">
                  <h4 className="text-2xl font-black mb-2">{item.title[language]}</h4>
                  <p className="text-lime-400 font-bold text-xl">{item.price[language]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 py-32 transition-all duration-500 bg-[var(--dynamic-section)]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-4">{c.testimonials.title[language]}</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">{c.testimonials.subtitle[language]}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.testimonials.items.map((t, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={revealVariants}
                transition={{ delay: i * 0.1 }}
                className="glass p-10 rounded-3xl hover:scale-105 transition-transform"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.img} className="w-16 h-16 rounded-full object-cover border-2 border-lime-400/20" alt={t.name[language]} />
                  <div>
                    <h4 className="font-bold text-lg">{t.name[language]}</h4>
                    <p className="text-lime-400 text-sm font-bold uppercase tracking-widest">{t.role[language]}</p>
                  </div>
                </div>
                <p className="text-gray-400 italic text-lg leading-relaxed">"{t.quote[language]}"</p>
                <div className="text-lime-400 mt-6 text-xl">★★★★★</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section id="offer" className="accent-bg py-32 text-black text-center relative overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={revealVariants}
          className="max-w-4xl mx-auto px-4 relative z-10"
        >
          <h2 className="text-6xl md:text-9xl font-black mb-8 leading-none uppercase">{c.offer.title[language]}</h2>
          <p className="text-2xl md:text-4xl font-black mb-12 uppercase italic">{c.offer.desc[language]}</p>
          
          <div className="flex justify-center gap-4 md:gap-6 mb-16">
            <div className="bg-black text-white p-6 rounded-3xl w-24 md:w-32 shadow-2xl">
              <span className="text-3xl md:text-5xl font-black block">12</span>
              <span className="text-[10px] md:text-xs uppercase font-bold opacity-60">{c.offer.timer.h[language]}</span>
            </div>
            <div className="bg-black text-white p-6 rounded-3xl w-24 md:w-32 shadow-2xl">
              <span className="text-3xl md:text-5xl font-black block">45</span>
              <span className="text-[10px] md:text-xs uppercase font-bold opacity-60">{c.offer.timer.m[language]}</span>
            </div>
            <div className="bg-black text-white p-6 rounded-3xl w-24 md:w-32 shadow-2xl">
              <span className="text-3xl md:text-5xl font-black block">08</span>
              <span className="text-[10px] md:text-xs uppercase font-bold opacity-60">{c.offer.timer.s[language]}</span>
            </div>
          </div>

          <button className="bg-black text-white font-black py-6 md:py-8 px-12 md:px-20 rounded-full text-xl md:text-2xl hover:scale-105 transition-all shadow-2xl uppercase tracking-wider">
            {c.offer.cta[language]}
          </button>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-32">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={revealVariants}
          className="max-w-4xl mx-auto glass p-12 rounded-[3rem] border-none shadow-2xl bg-[var(--dynamic-section)]"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">{c.contact.title[language]}</h2>
            <p className="text-gray-500 text-lg">{c.contact.desc[language]}</p>
            <p className="text-lime-400 font-bold mt-6 text-2xl tracking-tighter">{c.contact.phone}</p>
          </div>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-500 uppercase">{c.contact.labels.name[language]}</label>
                <input type="text" className="w-full bg-black/10 border border-black/10 p-4 rounded-xl focus:outline-none focus:border-lime-400 transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-500 uppercase">{c.contact.labels.email[language]}</label>
                <input type="email" className="w-full bg-black/10 border border-black/10 p-4 rounded-xl focus:outline-none focus:border-lime-400 transition-colors" placeholder="john@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-500 uppercase">{c.contact.labels.message[language]}</label>
              <textarea rows="4" className="w-full bg-black/10 border border-black/10 p-4 rounded-xl focus:outline-none focus:border-lime-400 transition-colors" placeholder="How can we help?"></textarea>
            </div>
            <button type="button" className="w-full accent-bg text-black font-black py-4 rounded-xl hover:scale-[1.02] transition-transform text-xl uppercase shadow-lg">
              {c.contact.labels.send[language]}
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
};

export default Landing;
