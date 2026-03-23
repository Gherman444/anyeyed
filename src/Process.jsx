import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReactLenis } from '@studio-freight/react-lenis';
import { Link } from 'react-router-dom';
import { useLang } from './LanguageContext';
import { t } from './translations';

const slowItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
};

const Stars = () => {
  const [stars, setStars] = useState([]);
  useEffect(() => {
    setStars(Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? '#FFCC00' : '#ffffff',
      opacity: Math.random() * 0.6 + 0.2,
      randomX: (Math.random() - 0.5) * 50, // -25 to 25
      randomY: (Math.random() - 0.5) * 50, // -25 to 25
      duration: Math.random() * 4 + 4, // 4-8s
      delay: Math.random() * 5
    })));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full"
          style={{ 
            left: `${s.left}%`, top: `${s.top}%`, 
            width: s.size, height: s.size, 
            backgroundColor: s.color, opacity: s.opacity 
          }}
          animate={{
            x: [0, s.randomX, 0],
            y: [0, s.randomY, 0]
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: s.delay
          }}
        />
      ))}
    </div>
  );
};

export default function Process() {
  const { lang, setLang } = useLang();
  const text = t[lang];
  const [openFaq, setOpenFaq] = useState(null);

  const steps = [
    {
      num: "01",
      title: text.process_step1_title,
      text: text.process_step1_desc,
      badge: text.process_step1_badge,
      image: "/oldhouse.jpg"
    },
    {
      num: "02",
      title: text.process_step2_title,
      text: text.process_step2_desc,
      badge: text.process_step2_badge,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD43zIgYk-gjoC2IrRpHQyfQ7n-fSVXsll0j2RAIuoRB8ZKhzo2-LPybgLL3-Flohf7m-iaW1CZ9C38_858OlnegBaNg04G2GaHjRi_PCnx1OqpHJEZs5iRQzQhE3nXc9r6vJGG9OWpXAsQy_m1jR7bN1cJ14xE09zE8P_qhT2Iy4itrzaL3r3TulhhHRZtbv7pSmzsEDsm3DqeuN1XFCoiIle4avgj9kp1Ek1P5zwUFwa_Xy-KE11Hd4MfBVceiOEXp5kMSbRTpmU"
    },
    {
      num: "03",
      title: text.process_step3_title,
      text: text.process_step3_desc,
      badge: text.process_step3_badge,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBReJzUwgZxqQeCXW02p4eh-v6WFZBudIPYnX-XsDfmr1-A-zkSPmd8lra6sQ3h6OjVVDODmGA8Ux8ot3z--KyWbqpUqSzaWJZ8afDzyatWYL4zK1y2naHnPGNW9s11L9JOYFmB5Fs-zjswCOpqL2Hgr0VWlwktpvA_87X00feuvz90UhI8isCduMu9eSmZwrdArzaB-FBYtYv9odD8ZIZgfpn0EI9BkxqXYynEpsiuxc9ioNo0-4hOZfFYk-afT4BxcgXiOCQcnw0"
    },
    {
      num: "04",
      title: text.process_step4_title,
      text: text.process_step4_desc,
      badge: text.process_step4_badge,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjK_9uM6f0Zkf5Yk8V2QcHj0wu_R5Z1MT84bs7XgBOscNuf-dAywyQqL9tWGZMXYlFJXct8wjVZWXO5NU39OZ7G-sZsTWvEVpCjx9x-aJu9BO7vsj96_KU6FkT2tL79xDuxiiGEg92o3Nb6kXjG9XvmLEhD6O3bHsBrkaYZEeogXugrmrylpm3TM98AsgS4pNj7s7vGbdlNFWZ9r7uKZIxOnVGJeb32LuF0QQOmvmBKbYCoFP1hSpN9_OK_mDYQY4qhirgmZOcbbg"
    },
    {
      num: "05",
      title: text.process_step5_title,
      text: text.process_step5_desc,
      badge: text.process_step5_badge,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGmkdjfRSIicDZ6g2A1lAAqx2uKzRdmF4lRWyXBp6fMU3kBfX-y3zKfLNDH1HKL8ZbCRH2uYMh3jF1WNsuLqf8D7DHODqDFjJNKYAlOeFwyagSKAEvKZkzyxQzmsDi7_Cnhydy2lc8TMChbQRJ-MnE68ayAbzAoV0m2Iz9fcaruNyVg_XnQOGkk_JZS5a0M-cUWtXRN9Dd2pHSbVuaIqzXS_365AeCh_qsi6l5jloVbS0ew5pK3-pzIWbS-0BRtdO8IMc567zWf3E"
    },
    {
      num: "06",
      title: text.process_step6_title,
      text: text.process_step6_desc,
      badge: text.process_step6_badge,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2kn8MWEARJNn0WA6BSk_pfz3PPF9T7nx7n6VUXf4lcTbwbOEx-wYb1ovFykN4x-1cpkG65uh9KXh9SdKgMQ0rkVL1k-foCRW1WLM2bCjtwRTODFLqffSw0tWpjCJpItrft_A7WgAdb7PGDovre8tS6RQUekJWCAEZTB57f4mwthHWPDSwQcQRmyny2ZScFAmenrqOy4RjnzSXQGKs1wqnTawAO2vvYXvQ8kPsTkrbPnG_ObD0pOanGPY9i2wd-fHF6EQgNcYLW3c"
    }
  ];

  const faqs = [
    { q: text.faq_q1, a: text.faq_a1 },
    { q: text.faq_q2, a: text.faq_a2 },
    { q: text.faq_q3, a: text.faq_a3 },
    { q: text.faq_q4, a: text.faq_a4 }
  ];

  return (
    <>
      <ReactLenis root>
      <div className="bg-[#111] min-h-screen text-white font-sans overflow-x-hidden relative selection:bg-[#FFCC00] selection:text-black">
        
        {/* Simple Navbar */}
        <nav className="absolute top-0 w-full p-8 z-50 flex justify-between items-center mix-blend-difference" dir="ltr">
          <Link to="/" className="text-xl font-headline font-bold tracking-tight text-white uppercase flex gap-2" style={{ fontFamily: "system-ui, sans-serif" }}>
            <span>Abu Eyad</span> <span className="text-neutral-500">Modernization</span>
          </Link>
          <div className="flex gap-4 items-center">
            <button 
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="border border-[#FFCC00]/50 text-[#FFCC00] px-4 py-2 text-xs font-bold tracking-widest hover:bg-[#FFCC00] hover:text-black transition-all mx-4 pointer-events-auto"
              style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "system-ui, sans-serif" }}
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <Link to="/" className="font-headline font-bold tracking-wider uppercase text-xs text-[#FFCC00] border-b border-[#FFCC00] transition-colors pointer-events-auto" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
              {text.nav_projects}
            </Link>
          </div>
        </nav>

        {/* Section 1: Hero */}
        <section className="relative h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center border-b border-white/5 pt-20 overflow-hidden">
          <Stars />
          <p style={{fontSize: '48px', color: '#FFCC00', letterSpacing: '0.3em', fontWeight: '700', position: 'relative', zIndex: 10}}>
            {text.process_label}
          </p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }}
            className="relative z-10 font-headline text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 uppercase leading-tight" 
            style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit", direction: 'rtl' }}
          >
            {text.process_title}
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
            className="relative z-10 h-[2px] w-32 bg-[#FFCC00] mb-8"
          />
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}
            className="relative z-10 text-neutral-400 font-body text-base md:text-lg max-w-2xl leading-relaxed font-bold" 
            style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit", direction: 'rtl' }}
          >
            {text.process_hero_subtitle}
          </motion.p>
        </section>

        {/* Section 2: The Steps */}
        <section className="py-24 bg-[#111] relative border-b border-white/5">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/5 md:-translate-x-1/2 z-0 hidden md:block"></div>
          <motion.div 
            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} transition={{ duration: 4, ease: "linear" }} viewport={{ once: true }}
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-[#FFCC00]/50 md:-translate-x-1/2 z-10 origin-top hidden md:block"
          ></motion.div>

          <div className="max-w-[1400px] mx-auto px-6 relative z-20">
            {steps.map((step, idx) => {
              const isEven = idx % 2 !== 0; // Alternating
              return (
                <div key={idx} className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 mb-32 last:mb-0 ${isEven ? 'md:flex-row-reverse' : ''}`} style={{ direction: 'rtl' }}>
                  {/* Image Side */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: "easeOut" }} viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-1/2 aspect-[4/3] relative group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10 duration-700 pointer-events-none"></div>
                    <img src={step.image} alt={step.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]" />
                    <div className="absolute top-6 right-6 md:right-auto md:left-6 z-20 cursor-default">
                      <span className="font-headline text-5xl md:text-7xl font-black text-transparent opacity-50" style={{ WebkitTextStroke: "1px #FFCC00" }}>{step.num}</span>
                    </div>
                  </motion.div>

                  {/* Text Side */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut", delay: 0.2 }} viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-1/2 flex flex-col items-start md:items-start text-right"
                  >
                    <h3 className="font-headline text-3xl font-bold text-white mb-6 uppercase flex items-center gap-4" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
                       <span className="text-[#FFCC00] font-black">{step.num}</span> {step.title}
                    </h3>
                    <p className="font-body text-neutral-400 text-lg leading-relaxed mb-8 max-w-lg font-bold" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
                      {step.text}
                    </p>
                    {step.badge && (
                      <span className="bg-transparent border border-[#FFCC00] text-[#FFCC00] px-6 py-2 rounded-full font-label text-xs tracking-widest uppercase font-bold" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
                        {step.badge}
                      </span>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: FAQ */}
        <section className="py-24 px-6 bg-[#0a0a0a] border-b border-white/5">
          <div className="max-w-3xl mx-auto" style={{ direction: 'rtl' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowItemVariants} className="text-center mb-16">
              <span className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>{text.faq_subtitle}</span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>{text.faq_title}</h2>
            </motion.div>

            <div className="flex flex-col gap-4">
              {faqs.map((faq, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.1 }} viewport={{ once: true }}
                  key={idx} 
                  className={`border border-white/10 bg-[#111] overflow-hidden transition-all duration-500 ${openFaq === idx ? 'border-[#FFCC00]/50 shadow-[0_10px_30px_rgba(255,204,0,0.05)]' : ''}`}
                >
                  <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full px-8 py-6 flex justify-between items-center text-right group cursor-pointer focus:outline-none">
                    <span className="font-headline text-lg md:text-xl font-bold text-white group-hover:text-[#FFCC00] transition-colors" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>{faq.q}</span>
                    <span className="material-symbols-outlined text-[#FFCC00] transform transition-transform duration-300 pointer-events-none" style={{ transform: openFaq === idx ? 'rotate(45deg)' : 'rotate(0)' }}>add</span>
                  </button>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="px-8 pb-6 origin-top"
                      >
                        <p className="font-body text-neutral-400 text-base md:text-lg leading-relaxed pt-4 border-t border-white/5 font-bold" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: CTA Banner */}
        <section className="w-full bg-[#FFCC00] py-32 px-6 text-black text-center relative overflow-hidden">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowItemVariants} className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="font-headline text-5xl md:text-7xl font-black mb-6 uppercase leading-tight" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit", direction: 'rtl' }}>
              {text.cta_title}
            </h2>
            <p className="font-body text-xl md:text-2xl opacity-80 mb-12 font-bold" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit", direction: 'rtl' }}>
              {text.cta_subtitle}
            </p>
            <Link to="/#contact" className="bg-black text-white px-12 py-5 font-headline font-bold tracking-[0.2em] uppercase text-sm md:text-base hover:bg-neutral-900 transition-all hover:-translate-y-1 shadow-2xl" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit", direction: 'rtl' }}>
              {text.cta_button}
            </Link>
          </motion.div>
        </section>

      </div>
      </ReactLenis>
    </>
  );
}
