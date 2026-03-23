import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { t } from '../translations';
import Stars from '../components/Stars';
import FaqAccordion from '../components/FaqAccordion';
import MagneticButton from '../components/MagneticButton';

const slowItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: 'easeOut' } },
};

export default function Process() {
  const { lang } = useLang();
  const text = t[lang];
  const navigate = useNavigate();

  const steps = [
    { num: '01', title: text.process_step1_title, text: text.process_step1_desc, badge: text.process_step1_badge, image: '/oldhouse.webp' },
    { num: '02', title: text.process_step2_title, text: text.process_step2_desc, badge: text.process_step2_badge, image: '/images/project-02.webp' },
    { num: '03', title: text.process_step3_title, text: text.process_step3_desc, badge: text.process_step3_badge, image: '/images/project-03.webp' },
    { num: '04', title: text.process_step4_title, text: text.process_step4_desc, badge: text.process_step4_badge, image: '/images/process-04.webp' },
    { num: '05', title: text.process_step5_title, text: text.process_step5_desc, badge: text.process_step5_badge, image: '/images/project-01.webp' },
    { num: '06', title: text.process_step6_title, text: text.process_step6_desc, badge: text.process_step6_badge, image: '/images/project-03.webp' },
  ];

  const faqs = [
    { q: text.faq_q1, a: text.faq_a1 },
    { q: text.faq_q2, a: text.faq_a2 },
    { q: text.faq_q3, a: text.faq_a3 },
    { q: text.faq_q4, a: text.faq_a4 },
  ];

  const handleCtaClick = () => {
    navigate('/#contact');
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center border-b border-white/5 pt-20 overflow-hidden">
        <Stars />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-[#FFCC00] text-3xl md:text-5xl tracking-[0.3em] font-bold"
        >
          {text.process_label}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="relative z-10 font-headline text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 uppercase leading-tight mt-4"
        >
          {text.process_title}
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.3 }}
          className="relative z-10 h-[2px] w-32 bg-[#FFCC00] mb-8"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-10 text-neutral-400 font-body text-base md:text-lg max-w-2xl leading-relaxed font-bold"
        >
          {text.process_hero_subtitle}
        </motion.p>
      </section>

      {/* Steps */}
      <section className="py-24 bg-bg-surface relative border-b border-white/5">
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/5 md:-translate-x-1/2 z-0 hidden md:block" />
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 4, ease: 'linear' }}
          viewport={{ once: true }}
          className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-[#FFCC00]/50 md:-translate-x-1/2 z-10 origin-top hidden md:block"
        />

        <div className="max-w-[1400px] mx-auto px-6 relative z-20">
          {steps.map((step, idx) => {
            const isEven = idx % 2 !== 0;
            return (
              <div key={idx} className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 mb-32 last:mb-0 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  viewport={{ once: true, margin: '-100px' }}
                  className="w-full md:w-1/2 aspect-[4/3] relative group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10 duration-700 pointer-events-none" />
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]" loading="lazy" width="800" height="600" />
                  <div className="absolute top-6 right-6 z-20 cursor-default">
                    <span className="font-headline text-5xl md:text-7xl font-black text-transparent opacity-50" style={{ WebkitTextStroke: '1px #FFCC00' }}>{step.num}</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                  viewport={{ once: true, margin: '-100px' }}
                  className="w-full md:w-1/2 flex flex-col items-start"
                >
                  <h3 className="font-headline text-2xl md:text-3xl font-bold text-white mb-6 uppercase flex items-center gap-4">
                    <span className="text-[#FFCC00] font-black">{step.num}</span> {step.title}
                  </h3>
                  <p className="font-body text-neutral-400 text-base md:text-lg leading-relaxed mb-8 max-w-lg font-bold">
                    {step.text}
                  </p>
                  {step.badge && (
                    <span className="bg-transparent border border-[#FFCC00] text-[#FFCC00] px-6 py-2 rounded-full font-label text-xs tracking-widest uppercase font-bold">
                      {step.badge}
                    </span>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-[#0a0a0a] border-b border-white/5">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowItemVariants} className="text-center mb-16">
            <span className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.faq_subtitle}</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.faq_title}</h2>
          </motion.div>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="w-full bg-[#FFCC00] py-24 md:py-32 px-6 text-black text-center relative overflow-hidden">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowItemVariants} className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="font-headline text-4xl md:text-5xl lg:text-7xl font-black mb-6 uppercase leading-tight">
            {text.cta_title}
          </h2>
          <p className="font-body text-lg md:text-xl lg:text-2xl opacity-80 mb-12 font-bold">
            {text.cta_subtitle}
          </p>
          <MagneticButton
            onClick={handleCtaClick}
            className="bg-black text-white px-12 py-5 font-headline font-bold tracking-[0.2em] uppercase text-sm md:text-base hover:bg-neutral-900 transition-all hover:-translate-y-1 shadow-2xl"
          >
            {text.cta_button}
          </MagneticButton>
        </motion.div>
      </section>
    </>
  );
}
