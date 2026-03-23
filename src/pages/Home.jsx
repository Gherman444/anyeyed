import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { t } from '../translations';
import MagneticButton from '../components/MagneticButton';
import AnimatedCounter from '../components/AnimatedCounter';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

const slowContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const slowItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: 'easeOut' } },
};

const fastContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const fastItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};
const fastImageRevealVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

export default function Home() {
  const { lang } = useLang();
  const text = t[lang];
  const navigate = useNavigate();

  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: 'villa',
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    try {
      const emailjs = (await import('@emailjs/browser')).default;
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          phone: formData.phone,
          project_type: formData.projectType,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setSubmitStatus('success');
      setFormData({ name: '', phone: '', projectType: 'villa', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSending(false);
      setTimeout(() => setSubmitStatus(null), 4000);
    }
  };

  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 800], [1, 0.95]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const heroY = useTransform(scrollY, [0, 800], [0, -150]);

  const projectTypeOptions = [
    { value: 'villa', label: text.option_villa },
    { value: 'building', label: text.option_building },
    { value: 'commercial', label: text.option_commercial },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-bg-surface">
        <motion.div
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 z-0 h-full w-full"
        >
          <img
            alt={lang === 'ar' ? 'واجهة معمارية حديثة' : 'Modern Architecture'}
            className="w-full h-full object-cover object-[center_30%]"
            src="/fronpic.webp"
            fetchPriority="high"
            width="1920"
            height="1080"
          />
        </motion.div>

        <div className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-0 w-full md:w-[50%] lg:w-[45%] bg-gradient-to-r rtl:bg-gradient-to-l from-[#111111] via-[#111111]/70 to-transparent pointer-events-none z-10" />

        <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:ps-16 lg:ps-24 xl:ps-32 pointer-events-none">
          <div className="max-w-2xl flex flex-col gap-5 pt-20 md:pt-0 pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: 48 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="h-[2px] bg-[#FFCC00]"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
              viewport={{ once: true }}
              className="mb-2"
            >
              <span className="font-headline tracking-[0.3em] text-[#FFCC00] uppercase text-xs md:text-sm font-bold animate-glimmer">
                {text.hero_badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
              viewport={{ once: true }}
              className="text-white text-3xl md:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] font-black leading-[1.05] mb-4 max-w-3xl uppercase"
            >
              {text.hero_title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.3 }}
              viewport={{ once: true }}
              className="text-neutral-300 font-body text-base md:text-lg max-w-xl mb-6 leading-relaxed"
            >
              {text.hero_subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 items-stretch sm:items-center justify-start w-full"
            >
              <MagneticButton
                onClick={() => {
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#FFCC00] text-black px-10 py-4 font-headline font-bold tracking-[0.2em] uppercase text-xs md:text-sm hover:bg-yellow-400 transition-all w-full sm:w-auto"
              >
                {text.hero_cta1}
              </MagneticButton>
              <MagneticButton
                onClick={() => navigate('/process')}
                className="bg-transparent border border-white/30 text-white px-10 py-4 font-headline font-bold tracking-[0.2em] uppercase text-xs md:text-sm hover:bg-white/10 hover:border-white transition-all w-full sm:w-auto"
              >
                {text.hero_cta2}
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom Right Stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut', delay: 0.5 }}
          className="absolute bottom-12 right-6 md:right-12 lg:right-24 z-20 hidden md:flex flex-col items-end gap-6 pointer-events-auto"
        >
          <div className="text-right">
            <AnimatedCounter from={0} to={150} duration={2} suffix="+" className="block text-white font-black text-4xl font-headline leading-none" />
            <span className="block text-neutral-400 font-bold text-[10px] tracking-widest uppercase mt-2">{text.hero_stat_projects}</span>
          </div>
          <div className="text-right">
            <AnimatedCounter from={0} to={12} duration={2} className="block text-white font-black text-4xl font-headline leading-none" />
            <span className="block text-neutral-400 font-bold text-[10px] tracking-widest uppercase mt-2">{text.hero_stat_awards}</span>
          </div>
        </motion.div>
      </section>

      {/* THE METAMORPHOSIS - Before/After */}
      <section className="pt-24 pb-0 bg-[#141414] relative w-full overflow-hidden border-t border-white/5">
        <div className="w-full px-6 md:ps-16 lg:ps-24 xl:ps-32 mb-10 flex flex-col">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="font-headline text-2xl md:text-3xl font-black tracking-[0.1em] text-white uppercase"
          >
            {text.metamorphosis_title}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="h-[3px] bg-[#FFCC00] mt-3"
          />
        </div>

        <BeforeAfterSlider beforeSrc="/oldhouse.webp" afterSrc="/newhouse.webp" />
      </section>

      {/* Modernization DNA (Bento Grid) */}
      <section className="py-24 px-6 md:px-8 bg-bg-elevated">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="mb-12">
            <motion.span variants={slowItemVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.dna_label}</motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.dna_title}</motion.h2>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={slowContainerVariants}
            className="grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            <motion.div variants={slowItemVariants} className="md:col-span-8 group relative overflow-hidden bg-bg-overlay p-8 md:p-12 aspect-auto md:aspect-[2/1] flex flex-col justify-end">
              <div className="absolute inset-0 z-0 opacity-100 group-hover:scale-105 transition-transform duration-1000 w-full h-full">
                <img alt={text.facade_title} className="w-full h-full object-cover block" src="/images/project-01.webp" loading="lazy" width="1200" height="600" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-[1]" />
              <div className="relative z-10 w-full">
                <span className="material-symbols-outlined text-[#FFCC00] text-3xl mb-4 block">grid_view</span>
                <h3 className="font-headline text-2xl md:text-3xl font-bold mb-3 text-white uppercase">{text.facade_title}</h3>
                <p className="font-body text-base leading-relaxed text-white max-w-sm">{text.facade_desc}</p>
              </div>
            </motion.div>

            <motion.div variants={slowItemVariants} className="md:col-span-4 group relative overflow-hidden bg-bg-overlay p-8 md:p-12 aspect-square md:aspect-auto flex flex-col justify-end">
              <div className="absolute inset-0 z-0 opacity-50 group-hover:scale-105 transition-transform duration-1000 w-full h-full">
                <img alt={text.lighting_title} className="w-full h-full object-cover" src="/images/lighting.webp" loading="lazy" width="600" height="600" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-[1]" />
              <div className="relative z-10 w-full">
                <span className="material-symbols-outlined text-[#FFCC00] text-3xl mb-4 block">light</span>
                <h3 className="font-headline text-2xl md:text-3xl font-bold mb-3 text-white uppercase leading-tight">{text.lighting_title}</h3>
                <p className="font-body text-base leading-relaxed text-white">{text.lighting_desc}</p>
              </div>
            </motion.div>

            <motion.div variants={slowItemVariants} className="md:col-span-4 group relative overflow-hidden bg-bg-overlay p-8 md:p-12 aspect-square md:aspect-auto flex flex-col justify-end">
              <div className="absolute inset-0 z-0 opacity-50 group-hover:scale-105 transition-transform duration-1000 w-full h-full">
                <img alt={text.material_title} className="w-full h-full object-cover" src="/images/texture.webp" loading="lazy" width="600" height="600" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-[1]" />
              <div className="relative z-10 w-full">
                <span className="material-symbols-outlined text-[#FFCC00] text-3xl mb-4 block">texture</span>
                <h3 className="font-headline text-2xl md:text-3xl font-bold mb-3 text-white uppercase">{text.material_title}</h3>
                <p className="font-body text-base leading-relaxed text-white">{text.material_desc}</p>
              </div>
            </motion.div>

            <motion.div variants={slowItemVariants} className="md:col-span-8 group relative overflow-hidden bg-[#FFCC00] p-8 md:p-12 aspect-auto md:aspect-[2/1] flex flex-col justify-center items-start">
              <h3 className="font-headline text-3xl md:text-5xl font-bold text-black mb-4 leading-tight uppercase">{text.precision_title}</h3>
              <p className="font-body text-black/80 text-sm md:text-base mb-8 max-w-sm">{text.precision_desc}</p>
              <MagneticButton className="bg-black text-white px-8 py-3 font-label font-bold tracking-widest uppercase text-xs hover:bg-neutral-900 transition-colors">
                {text.download_specs}
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* THE PROCESS Section */}
      <section className="py-24 px-6 md:px-8 bg-[#141414]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="mb-16 text-center">
            <motion.span variants={slowItemVariants} className="text-[#FFCC00] text-lg md:text-xl font-bold block mb-4">
              {text.timeline_subtitle}
            </motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.timeline_title}</motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fastContainerVariants} className="relative flex flex-col md:flex-row justify-between gap-12 md:gap-4">
            <div className="hidden md:block absolute top-[45px] left-0 right-[45px] h-[1px] bg-white/10 z-0">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
                viewport={{ once: true }}
                className="h-full bg-[#FFCC00] origin-right"
              />
            </div>

            {[
              { num: '01', title: text.step1_short, desc: text.step1_short_desc },
              { num: '02', title: text.step2_short, desc: text.step2_short_desc },
              { num: '03', title: text.step3_short, desc: text.step3_short_desc },
              { num: '04', title: text.step4_short, desc: text.step4_short_desc },
            ].map((step, idx) => (
              <motion.div key={idx} variants={fastItemVariants} className="relative z-10 flex-1 flex flex-col items-center md:items-start text-center md:text-right">
                <div className="w-[90px] h-[90px] rounded-full bg-bg-elevated border border-[#FFCC00]/50 shadow-[0_0_20px_rgba(255,204,0,0.1)] flex items-center justify-center mb-6 mx-auto md:mx-0 shrink-0">
                  <span className="font-headline text-2xl font-black text-[#FFCC00]">{step.num}</span>
                </div>
                <h3 className="font-headline text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="font-body text-neutral-400 text-sm leading-relaxed max-w-[250px] mx-auto md:mx-0">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-12 bg-[#0a0a0a] border-y border-white/5 relative z-10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} variants={fastContainerVariants} className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-x-reverse divide-white/10">
            {[
              { val: 300, suffix: '%', prefix: '+', label: text.stat_value_increase },
              { val: 21, suffix: lang === 'ar' ? ' يوم' : ' days', label: text.stat_avg_time },
              { val: 150, suffix: '+', label: text.stat_projects_done },
              { val: 100, suffix: '%', label: text.stat_satisfaction },
            ].map((stat, idx) => (
              <motion.div key={idx} variants={slowItemVariants} className="flex-1 w-full flex flex-col items-center justify-center py-6 md:py-0">
                <div className="flex items-baseline gap-1 text-[#FFCC00] mb-2" dir="ltr">
                  {stat.prefix && <span className="font-headline text-3xl md:text-5xl font-black">{stat.prefix}</span>}
                  <AnimatedCounter from={0} to={stat.val} duration={2.5} className="font-headline text-4xl md:text-6xl font-black tracking-tighter" suffix={stat.suffix} />
                </div>
                <span className="font-label text-white tracking-widest text-[11px] font-bold uppercase mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY ABU EYAD */}
      <section className="py-24 px-6 md:px-8 bg-bg-surface">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="text-center mb-16">
            <motion.span variants={slowItemVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.why_us_label}</motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.why_us_title}</motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} variants={slowContainerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'security', title: text.why1_title, desc: text.why1_desc },
              { icon: 'verified', title: text.why2_title, desc: text.why2_desc },
              { icon: 'architecture', title: text.why3_title, desc: text.why3_desc },
            ].map((card, idx) => (
              <motion.div key={idx} variants={slowItemVariants} className="group bg-bg-elevated p-8 md:p-10 border-t border-[#FFCC00]/30 hover-shimmer-border cursor-default flex flex-col items-start hover:-translate-y-2 transition-transform">
                <span className="material-symbols-outlined text-[#FFCC00] text-4xl mb-6 opacity-80 group-hover:opacity-100 transition-opacity">{card.icon}</span>
                <h3 className="font-headline text-2xl font-bold text-white mb-4">{card.title}</h3>
                <p className="font-body text-neutral-400 text-base leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="projects" className="py-24 px-6 md:px-8 bg-bg-surface">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fastContainerVariants} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
            <motion.div variants={fastItemVariants}>
              <span className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.portfolio_label}</span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter uppercase text-white">{text.portfolio_title}</h2>
            </motion.div>
            <motion.div variants={fastItemVariants} className="flex gap-6">
              <button className="text-white hover:text-[#FFCC00] transition-colors flex items-center justify-center w-12 h-12" aria-label={lang === 'ar' ? 'السابق' : 'Previous'}>
                <span className="material-symbols-outlined text-2xl">west</span>
              </button>
              <button className="text-white hover:text-[#FFCC00] transition-colors flex items-center justify-center w-12 h-12" aria-label={lang === 'ar' ? 'التالي' : 'Next'}>
                <span className="material-symbols-outlined text-2xl">east</span>
              </button>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} variants={fastContainerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { src: '/images/project-01.webp', title: text.project1_title, location: text.project1_location },
              { src: '/images/project-02.webp', title: text.project2_title, location: text.project2_location },
              { src: '/images/project-03.webp', title: text.project3_title, location: text.project3_location },
            ].map((project, idx) => (
              <motion.div key={idx} variants={fastImageRevealVariants} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden mb-6 relative w-full border border-white/5">
                  <img alt={project.title} className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-[1.2s] ease-[cubic-bezier(0.23,1,0.32,1)]" src={project.src} loading="lazy" width="600" height="750" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="translate-y-[20px] group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                      <h4 className="font-headline text-xl md:text-2xl font-bold mb-2 text-white uppercase">{project.title}</h4>
                      <p className="font-label text-[10px] text-[#FFCC00] tracking-widest uppercase font-bold">{project.location}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-24 px-6 md:px-8 bg-bg-elevated">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="text-center mb-16">
            <motion.span variants={slowItemVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.testimonials_label}</motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.testimonials_title}</motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} variants={slowContainerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: text.testimonial1, name: text.testimonial1_name, location: text.testimonial1_location },
              { text: text.testimonial2, name: text.testimonial2_name, location: text.testimonial2_location },
              { text: text.testimonial3, name: text.testimonial3_name, location: text.testimonial3_location },
            ].map((item, idx) => (
              <motion.div key={idx} variants={slowItemVariants} className="bg-bg-surface p-8 md:p-10 border border-white/5 flex flex-col relative">
                <span className="font-headline text-6xl text-[#FFCC00] absolute top-6 right-8 opacity-20">&ldquo;</span>
                <p className="font-body text-neutral-300 text-base md:text-lg leading-relaxed mb-8 flex-grow">
                  &ldquo;{item.text}&rdquo;
                </p>
                <div>
                  <h4 className="font-headline font-bold text-white uppercase text-lg">{item.name}</h4>
                  <p className="font-label text-[10px] text-[#FFCC00] tracking-widest uppercase font-bold mt-1">{item.location}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Visionaries Preview */}
      <section className="py-24 px-6 md:px-8 bg-[#161616]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="text-center mb-16">
            <motion.span variants={slowItemVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.visionaries_label}</motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter uppercase text-white">{text.visionaries_title}</motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={slowContainerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div variants={slowItemVariants} className="flex flex-col md:flex-row items-center gap-8 p-8 bg-bg-elevated border border-white/5 group">
              <div className="w-32 h-32 aspect-square flex-shrink-0 relative">
                <img alt={text.vis_founder_name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="/images/founder.webp" loading="lazy" width="128" height="128" />
              </div>
              <div>
                <h3 className="font-headline text-2xl font-bold mb-1 text-white uppercase">{text.vis_founder_name}</h3>
                <p className="font-label text-[#FFCC00] text-[10px] font-bold tracking-widest uppercase mb-4">{text.founder_role}</p>
                <p className="font-body text-neutral-400 text-sm leading-relaxed mb-4">{text.vis_founder_quote}</p>
                <div className="flex gap-4">
                  <button aria-label={lang === 'ar' ? 'مشاركة' : 'Share'} className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] cursor-pointer text-sm">share</button>
                  <button aria-label={lang === 'ar' ? 'بريد إلكتروني' : 'Email'} className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] cursor-pointer text-sm">mail</button>
                </div>
              </div>
            </motion.div>

            <motion.div variants={slowItemVariants} className="flex flex-col md:flex-row items-center gap-8 p-8 bg-bg-elevated border border-white/5 group">
              <div className="w-32 h-32 aspect-square flex-shrink-0 relative">
                <img alt={text.engineer_role} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="/images/engineer.webp" loading="lazy" width="128" height="128" />
              </div>
              <div>
                <h3 className="font-headline text-2xl font-bold mb-1 text-white uppercase">{text.engineer_name}</h3>
                <p className="font-label text-[#FFCC00] text-[10px] font-bold tracking-widest uppercase mb-4">{text.engineer_role}</p>
                <p className="font-body text-neutral-400 text-sm leading-relaxed mb-4">{text.engineer_bio}</p>
                <div className="flex gap-4">
                  <button aria-label={lang === 'ar' ? 'مشاركة' : 'Share'} className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] cursor-pointer text-sm">share</button>
                  <button aria-label={lang === 'ar' ? 'بريد إلكتروني' : 'Email'} className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] cursor-pointer text-sm">mail</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-24 px-6 md:px-8 bg-[#141414]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-16 items-start">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: true }} className="w-full md:w-1/2 flex flex-col justify-center">
            <span className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.contact_label}</span>
            <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tighter text-white uppercase mb-8 leading-none">{text.contact_title}</h2>
            <div className="flex flex-col gap-6 text-neutral-400">
              <div className="flex gap-4 items-start justify-start">
                <span className="material-symbols-outlined text-[#FFCC00]">location_on</span>
                <p className="font-body text-sm leading-relaxed">
                  {lang === 'ar' ? 'حي 14، المركز التجاري' : 'District 14, Commercial Hub'}<br />
                  {lang === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                </p>
              </div>
              <div className="flex gap-4 items-start justify-start">
                <span className="material-symbols-outlined text-[#FFCC00]">call</span>
                <p className="font-body text-sm leading-relaxed" dir="ltr">+966 50 000 0000<br />Mon - Sat: 9AM - 6PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }} viewport={{ once: true }} className="w-full md:w-1/2">
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label className="font-label text-[12px] text-neutral-500 tracking-widest font-bold">{text.contact_name}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#1F1F1F] border-b-2 border-transparent border-b-[#FFCC00] p-4 text-white font-body transition-colors min-h-[48px] focus-visible:ring-2 focus-visible:ring-[#FFCC00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]"
                  placeholder={text.contact_name_placeholder}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label text-[12px] text-neutral-500 tracking-widest font-bold">{text.contact_phone}</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-[#1F1F1F] border-b-2 border-transparent border-b-[#FFCC00] p-4 text-white font-body transition-colors min-h-[48px] focus-visible:ring-2 focus-visible:ring-[#FFCC00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]"
                  placeholder="+966 5X XXX XXXX"
                  dir="ltr"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label text-[12px] text-neutral-500 tracking-widest font-bold">{text.contact_type}</label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="bg-[#1F1F1F] border-b-2 border-transparent border-b-[#FFCC00] p-4 text-white font-body transition-colors appearance-none cursor-pointer min-h-[48px] focus-visible:ring-2 focus-visible:ring-[#FFCC00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]"
                >
                  {projectTypeOptions.map((opt) => (
                    <option key={opt.value} className="bg-[#111] text-white" value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2 mt-2">
                <label className="font-label text-[12px] text-neutral-500 tracking-widest font-bold">{text.contact_message}</label>
                <textarea
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-[#1F1F1F] border-b-2 border-transparent border-b-[#FFCC00] p-4 text-white font-body transition-colors resize-none mb-4 min-h-[48px] focus-visible:ring-2 focus-visible:ring-[#FFCC00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]"
                  placeholder={text.contact_message_placeholder}
                />
              </div>
              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-[#FFCC00] text-black py-4 font-bold tracking-[0.2em] font-headline uppercase text-sm hover:bg-yellow-400 transition-all disabled:opacity-70 min-h-[48px]"
              >
                {isSending ? text.contact_sending : text.contact_submit}
              </button>
              {submitStatus && (
                <p
                  className={`text-center font-bold mt-4 tracking-wider ${submitStatus === 'success' ? 'text-green-400' : 'text-red-400'}`}
                  aria-live="polite"
                >
                  {submitStatus === 'success' ? text.contact_success : text.contact_error}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
