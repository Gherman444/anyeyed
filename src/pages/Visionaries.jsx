import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { t } from '../translations';
import MagneticButton from '../components/MagneticButton';
import AnimatedCounter from '../components/AnimatedCounter';
import Stars from '../components/Stars';
import Particles from '../components/Particles';

const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const heroTextVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};
const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export default function Visionaries() {
  const { lang } = useLang();
  const text = t[lang];
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const quoteY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const handleCtaClick = () => {
    navigate('/#contact');
  };

  return (
    <>
      {/* Cinematic Hero */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center border-b border-white/5 overflow-hidden">
        <Stars />
        <Particles />

        <motion.div initial="hidden" animate="visible" variants={heroContainerVariants} className="relative z-10 w-full max-w-5xl pointer-events-none">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="flex flex-col items-center">
            <div className="flex items-center gap-4 mb-8">
              <motion.div variants={{ hidden: { width: 0, opacity: 0 }, visible: { width: 64, opacity: 1, transition: { duration: 0.5 } } }} className="h-[1px] bg-[#FFCC00]" />
              <motion.span variants={heroTextVariants} className="font-label tracking-[0.4em] text-[#FFCC00] uppercase text-xs font-bold">{text.vis_hero_label}</motion.span>
              <motion.div variants={{ hidden: { width: 0, opacity: 0 }, visible: { width: 64, opacity: 1, transition: { duration: 0.5 } } }} className="h-[1px] bg-[#FFCC00]" />
            </div>

            <motion.h1 className="font-headline text-4xl md:text-7xl lg:text-8xl font-black text-white mb-6 uppercase leading-tight">
              <motion.span variants={heroTextVariants} className="block mb-2">{text.vis_hero_line1}</motion.span>
              <motion.span variants={heroTextVariants} className="block text-[#FFCC00]">{text.vis_hero_line2}</motion.span>
            </motion.h1>

            <motion.p variants={heroTextVariants} className="text-neutral-400 font-body text-lg md:text-2xl mt-4 tracking-wider">
              {text.vis_hero_sub}
            </motion.p>

            <motion.div variants={heroTextVariants} className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mt-12">
              {[
                `+150 ${text.vis_proj_stat}`,
                `+20 ${text.vis_year_stat}`,
                `100% ${text.vis_sat_stat}`,
              ].map((pill, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }}
                  className="border border-[#FFCC00]/30 px-4 md:px-6 py-2 text-[#FFCC00] text-sm tracking-widest font-label font-bold uppercase rounded-full"
                >
                  {pill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} className="w-6 h-10 border border-white/30 rounded-full flex justify-center p-1">
            <motion.div className="w-1 h-2 bg-[#FFCC00] rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Founder Cinematic Reveal */}
      <section className="relative min-h-screen w-full bg-bg-surface py-32 px-6 md:px-8 overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row-reverse items-center justify-between gap-16 md:gap-24">
          {/* Image */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={containerVariants} className="w-full md:w-[40%] relative">
            <motion.div variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } } }} className="relative z-10 aspect-[3/4] overflow-hidden group">
              <img src="/images/founder.webp" alt={text.vis_founder_name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1s] scale-105 group-hover:scale-100" loading="lazy" width="600" height="800" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-[1s]" />
            </motion.div>
            <motion.div
              variants={{ hidden: { opacity: 0, x: 20, y: -20 }, visible: { opacity: 1, x: 16, y: -16, transition: { delay: 0.5, duration: 1, ease: 'easeOut' } } }}
              className="absolute inset-0 border-[4px] border-[#FFCC00] z-0 hidden md:block pointer-events-none"
            />
          </motion.div>

          {/* Text */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={containerVariants} className="w-full md:w-[60%] flex flex-col items-start">
            <motion.span variants={textVariants} className="font-label tracking-[0.3em] text-[#FFCC00] uppercase text-xs md:text-sm mb-6 font-bold">
              {text.vis_founder_label}
            </motion.span>

            <motion.h2 variants={textVariants} className="font-headline text-5xl md:text-8xl font-black text-white mb-2 leading-none">
              {text.vis_founder_name}
            </motion.h2>
            <motion.p variants={textVariants} className="font-label tracking-widest text-[#FFCC00] uppercase text-[10px] md:text-xs mb-8 font-bold">
              {text.vis_founder_title}
            </motion.p>

            <motion.div variants={{ hidden: { width: 0 }, visible: { width: 96, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="h-[1px] bg-[#FFCC00]/50 mb-10" />

            <motion.p variants={textVariants} className="text-neutral-300 font-body text-lg md:text-xl lg:text-2xl leading-[2] max-w-2xl mb-16">
              &ldquo;{text.vis_founder_quote}&rdquo;
            </motion.p>

            {/* Founder Stats */}
            <motion.div variants={containerVariants} className="flex gap-12 md:gap-20">
              <motion.div variants={textVariants} className="flex flex-col gap-2 items-start">
                <div className="flex items-baseline gap-1 text-white" dir="ltr">
                  <span className="font-headline text-2xl md:text-4xl font-black">+</span>
                  <AnimatedCounter from={0} to={150} duration={2} className="font-headline text-3xl md:text-5xl font-black tracking-tighter" />
                </div>
                <span className="font-label text-neutral-500 tracking-widest text-xs font-bold uppercase">{text.vis_proj_stat}</span>
              </motion.div>

              <motion.div variants={textVariants} className="flex flex-col gap-2 items-start">
                <div className="flex items-baseline gap-1 text-white" dir="ltr">
                  <span className="font-headline text-2xl md:text-4xl font-black">+</span>
                  <AnimatedCounter from={0} to={20} duration={2} className="font-headline text-3xl md:text-5xl font-black tracking-tighter" />
                </div>
                <span className="font-label text-neutral-500 tracking-widest text-xs font-bold uppercase">{text.vis_year_stat}</span>
              </motion.div>

              <motion.div variants={textVariants} className="flex flex-col gap-2 items-start">
                <div className="flex items-baseline gap-1 text-white" dir="ltr">
                  <AnimatedCounter from={0} to={100} duration={2} className="font-headline text-3xl md:text-5xl font-black tracking-tighter" suffix="%" />
                </div>
                <span className="font-label text-neutral-500 tracking-widest text-xs font-bold uppercase">{text.vis_sat_stat}</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Parallax Quote */}
      <section className="relative w-full bg-[#0a0a0a] py-32 md:py-40 px-6 md:px-8 overflow-hidden flex items-center justify-center border-y border-white/5">
        <Stars />
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center select-none z-0">
          <span className="font-headline text-[200px] md:text-[400px] text-[#FFCC00] opacity-[0.03] leading-none translate-y-12">&ldquo;</span>
        </div>
        <motion.div style={{ y: quoteY }} className="relative z-10 max-w-5xl text-center">
          <h2 className="font-headline text-2xl md:text-5xl lg:text-6xl font-bold text-white mb-12 leading-[1.4] tracking-tight">
            &ldquo;{text.vis_quote}&rdquo;
          </h2>
          <div className="flex items-center justify-center gap-6" dir="ltr">
            <div className="h-[1px] w-12 bg-[#FFCC00]" />
            <span className="font-headline text-xl text-[#FFCC00] font-bold tracking-widest uppercase">{text.vis_founder_name}</span>
            <div className="h-[1px] w-12 bg-[#FFCC00]" />
          </div>
        </motion.div>
      </section>

      {/* Team Cards */}
      <section className="py-16 px-6 md:px-8 bg-bg-surface overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants} className="text-center mb-24">
            <motion.span variants={textVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.team_label}</motion.span>
            <motion.h2 variants={textVariants} className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white uppercase">{text.team_title}</motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Founder Card */}
            <motion.div variants={textVariants} className="shimmer-card bg-bg-elevated group transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-4">
              <div className="overflow-hidden aspect-[4/3] relative">
                <img src="/images/founder.webp" alt={text.vis_founder_name} className="w-full h-full object-cover transition-all duration-[1s] grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100" loading="lazy" width="800" height="600" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-elevated to-transparent opacity-80" />
              </div>
              <div className="p-8 md:p-10">
                <h3 className="font-headline text-3xl font-bold mb-2 text-white uppercase">{text.vis_founder_name}</h3>
                <p className="font-label text-[#FFCC00] text-xs font-bold tracking-widest uppercase mb-6">{text.founder_role}</p>
                <p className="font-body text-neutral-400 text-base leading-relaxed mb-8">{text.vis_founder_quote}</p>
                <div className="flex gap-4">
                  <button aria-label={lang === 'ar' ? 'الموقع' : 'Website'} className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] transition-colors cursor-pointer">public</button>
                  <button aria-label={lang === 'ar' ? 'بريد إلكتروني' : 'Email'} className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] transition-colors cursor-pointer">mail</button>
                </div>
              </div>
            </motion.div>

            {/* Join Team Card */}
            <motion.div variants={textVariants} className="bg-bg-elevated border-2 border-dashed border-[#FFCC00]/40 group transition-all duration-[1s] hover:-translate-y-4 hover:border-[#FFCC00] flex flex-col items-center justify-center p-12 text-center">
              <span className="material-symbols-outlined text-[#FFCC00] text-6xl mb-8 group-hover:scale-110 transition-transform duration-500">add</span>
              <h3 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-white uppercase">{text.join_team_title}</h3>
              <p className="font-body text-neutral-400 text-lg leading-relaxed mb-10 max-w-sm mx-auto">{text.join_team_sub}</p>
              <MagneticButton onClick={handleCtaClick} className="bg-[#FFCC00] text-black px-10 py-4 font-headline font-bold tracking-[0.1em] uppercase text-sm hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(255,204,0,0.2)] hover:shadow-[0_0_40px_rgba(255,204,0,0.4)]">
                {text.join_team_btn}
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="relative py-24 bg-[#0d0d0d] overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#FFCC00 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center mb-16">
          <span className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.phil_label}</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.phil_title}</h2>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { num: text.val1_num, title: text.val1_title, desc: text.val1_desc },
            { num: text.val2_num, title: text.val2_title, desc: text.val2_desc },
            { num: text.val3_num, title: text.val3_title, desc: text.val3_desc },
          ].map((val, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 1, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="w-full bg-bg-elevated border-t-2 border-[#FFCC00] p-10 md:p-12 shadow-2xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500"
            >
              <span className="absolute -bottom-10 -right-6 font-headline text-[120px] font-black text-white/5 select-none" dir="ltr">{val.num}</span>
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">{val.title}</h3>
              <p className="font-body text-lg md:text-xl text-neutral-400 relative z-10 leading-relaxed font-bold">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cinematic CTA */}
      <section className="relative w-full py-24 px-6 text-white text-center overflow-hidden bg-bg-surface">
        <div className="absolute inset-0 z-0">
          <img src="/fronpic.webp" alt="" className="w-full h-full object-cover opacity-60 grayscale mix-blend-luminosity" aria-hidden="true" loading="lazy" width="1920" height="1080" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants} className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h2 variants={textVariants} className="font-headline text-4xl md:text-6xl lg:text-8xl font-black mb-6 uppercase leading-tight">
            {text.vis_cta_title}
          </motion.h2>
          <motion.p variants={textVariants} className="font-body text-lg md:text-xl lg:text-3xl text-neutral-300 mb-16 font-bold">
            {text.vis_cta_sub}
          </motion.p>
          <motion.div variants={textVariants}>
            <MagneticButton onClick={handleCtaClick} className="bg-[#FFCC00] text-black px-12 md:px-16 py-5 md:py-6 font-headline font-bold tracking-[0.2em] uppercase text-sm md:text-base hover:bg-yellow-400 transition-all shadow-[0_0_40px_rgba(255,204,0,0.3)] hover:shadow-[0_0_60px_rgba(255,204,0,0.5)]">
              {text.vis_cta_btn}
            </MagneticButton>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
