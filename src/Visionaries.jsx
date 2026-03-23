import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, animate } from 'framer-motion';
import { ReactLenis } from '@studio-freight/react-lenis';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from './LanguageContext';
import { t } from './translations';

/* --- UTILITY COMPONENTS --- */

function MagneticButton({ children, className, onClick, lang }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!ref.current) return;
      const { clientX, clientY } = e;
      const { height, width, left, top } = ref.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;
      
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      const triggerRadius = Math.max(width, height) / 2 + 80;

      if (distance < triggerRadius) {
        const x = (distanceX / triggerRadius) * 12;
        const y = (distanceY / triggerRadius) * 12;
        setPosition({ x, y });
      } else {
        setPosition({ x: 0, y: 0 });
      }
    };
    window.addEventListener("mousemove", handlePointerMove);
    return () => window.removeEventListener("mousemove", handlePointerMove);
  }, []);

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "tween", duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className={className}
      style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "system-ui, sans-serif" }}
    >
      {children}
    </motion.button>
  );
}

function AnimatedCounter({ from, to, duration = 2, className, suffix = "" }) {
  const nodeRef = useRef();

  useEffect(() => {
    const node = nodeRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animate(from, to, {
          duration: duration,
          ease: "easeOut",
          onUpdate(value) {
            node.textContent = Math.round(value) + suffix;
          }
        });
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    if (node) observer.observe(node);
    return () => observer.disconnect();
  }, [from, to, duration, suffix]);

  return <span ref={nodeRef} className={className}>{from}{suffix}</span>;
}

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

const Particles = () => {
  const particles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#FFCC00]/40"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{
            y: ["0%", "-1000%"],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
        />
      ))}
    </div>
  );
};


/* --- MAIN COMPONENT --- */

export default function Visionaries() {
  const { lang, setLang } = useLang();
  const text = t[lang];
  const navigate = useNavigate();
  const mouseX = useSpring(0, { stiffness: 300, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 300, damping: 25 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => { mouseX.set(e.clientX); mouseY.set(e.clientY); };
    const handleMouseOver = (e) => {
      const t = e.target;
      if (t.tagName?.toLowerCase() === 'a' || t.tagName?.toLowerCase() === 'button' || t.closest('a') || t.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  const { scrollYProgress } = useScroll();
  
  // Parallax Quote
  const quoteY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Horizontal Scroll Setup
  const horizontalRef = useRef(null);
  const { scrollYProgress: horizontalScroll } = useScroll({ target: horizontalRef });
  const xScroll = useTransform(horizontalScroll, [0, 1], ["0%", "-66.66vw"]);

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const heroTextVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };
  
  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html:`
        .shimmer-card {
           position: relative;
        }
        .shimmer-card::before {
          content: "";
          position: absolute;
          inset: 0;
          padding: 2px;
          border-radius: inherit;
          background: linear-gradient(to right, transparent, transparent);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          transition: background 1s ease;
        }
        .shimmer-card:hover::before {
          background: linear-gradient(90deg, transparent, #FFCC00, transparent);
          background-size: 200% auto;
          animation: shimmer 2s linear infinite;
        }
        @keyframes shimmer {
          to { background-position: 200% center; }
        }
      `}} />

      {/* Custom Golden Cursor */}
      <motion.div
        className="fixed top-0 left-0 rounded-full z-[999999] pointer-events-none border-[#FFCC00] flex items-center justify-center hidden md:flex"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%', pointerEvents: 'none' }}
        animate={{
          width: isHovering ? 50 : 20,
          height: isHovering ? 50 : 20,
          backgroundColor: isHovering ? 'transparent' : '#FFCC00',
          borderWidth: isHovering ? 2 : 0,
        }}
        transition={{ duration: 0.2 }}
      />

      <ReactLenis root>
      <div className="bg-[#111] min-h-screen text-white font-sans overflow-x-hidden relative selection:bg-[#FFCC00] selection:text-black cursor-none">
        
        {/* Simple Navbar */}
        <nav className="absolute top-0 w-full p-8 z-50 flex justify-between items-center mix-blend-difference cursor-auto">
          <Link to="/" className="text-xl font-headline font-bold tracking-tight text-white uppercase flex gap-2" style={{ fontFamily: "system-ui, sans-serif" }}>
            <span>Abu Eyad</span> <span className="text-neutral-500">Visionaries</span>
          </Link>
          <div className="flex gap-6 items-center flex-row-reverse relative z-50 pointer-events-auto">
            <Link to="/process" className="font-headline font-bold tracking-wider uppercase text-xs text-neutral-400 hover:text-[#FFCC00] transition-colors">{text.nav_process}</Link>
            <Link to="/" className="font-headline font-bold tracking-wider uppercase text-xs text-[#FFCC00] border-b border-[#FFCC00]">{text.nav_projects}</Link>
            <button 
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="border border-[#FFCC00]/50 text-[#FFCC00] px-4 py-2 text-xs font-bold tracking-widest hover:bg-[#FFCC00] hover:text-black transition-all mx-4 z-50"
              style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "system-ui, sans-serif" }}
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
          </div>
        </nav>

        {/* Section 1: Cinematic Hero */}
        <section className="relative h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center border-b border-white/5 overflow-hidden">
          <Stars />
          <Particles />
          
          <motion.div initial="hidden" animate="visible" variants={heroContainerVariants} className="relative z-10 w-full max-w-5xl pointer-events-none">
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="flex flex-col items-center">
              <div className="flex items-center gap-4 mb-8">
                <motion.div variants={{ hidden: { w: 0, opacity: 0 }, visible: { w: 64, opacity: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }} className="h-[1px] bg-[#FFCC00]" />
                <motion.span variants={heroTextVariants} className="font-label tracking-[0.4em] text-[#FFCC00] uppercase text-xs font-bold">{text.vis_hero_label}</motion.span>
                <motion.div variants={{ hidden: { w: 0, opacity: 0 }, visible: { w: 64, opacity: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }} className="h-[1px] bg-[#FFCC00]" />
              </div>

              <motion.h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 uppercase leading-tight" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
                <motion.span variants={heroTextVariants} className="block mb-2">{text.vis_hero_line1}</motion.span>
                <motion.span variants={heroTextVariants} className="block text-[#FFCC00]">{text.vis_hero_line2}</motion.span>
              </motion.h1>

              <motion.p variants={heroTextVariants} className="text-neutral-400 font-body text-lg md:text-2xl mt-4 tracking-wider" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
                {text.vis_hero_sub}
              </motion.p>

              {/* Distinguish Golden Pills */}
              <motion.div variants={heroTextVariants} className="flex flex-wrap items-center justify-center gap-6 mt-12">
                {[ 
                  `+150 ${text.vis_proj_stat}`, 
                  `+20 ${text.vis_year_stat}`, 
                  `100% ${text.vis_sat_stat}` 
                ].map((pill, idx) => (
                   <motion.span 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
                      className="border border-[#FFCC00]/30 px-6 py-2 text-[#FFCC00] text-sm tracking-widest font-label font-bold uppercase rounded-full"
                      style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}
                   >
                     {pill}
                   </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="w-6 h-10 border border-white/30 rounded-full flex justify-center p-1">
              <motion.div className="w-1 h-2 bg-[#FFCC00] rounded-full" />
            </motion.div>
          </motion.div>
        </section>

        {/* Section 2: Founder Cinematic Reveal */}
        <section className="relative min-h-screen w-full bg-[#111] py-32 px-8 overflow-hidden">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row-reverse items-center justify-between gap-24">
            
            {/* Image Side */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants} className="w-full md:w-[40%] relative">
              <motion.div variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } } }} className="relative z-10 aspect-[3/4] overflow-hidden group">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFCLsBCvBfiYcYCfSbWflVH6VFq18B99oNWUGrrACSZf_js1EImusfe7yFIaUlZ1PWpaFdUjNY-cZXAkl8e6CYArrZ_V816OHQNA1MEMEwjzFoEQQRgL5vL4bdXUmIVJU5OHRmwtqmTzeW5dE27q9Jx2M3xiWpzNCXqmXhK5eOLfZpI_c1FAozs0UVOEd_vCqDBbTsbzn3dNdRiJjxhY5qpVNWtCn_2bINC3HWz6XZY-elZ1K-VZTNz1zD-PpE1SeEHzSN16PxB1U" alt="Abu Eyad Founder" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)] scale-105 group-hover:scale-100" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-[1s]"></div>
              </motion.div>
              {/* Golden Offset Frame */}
              <motion.div 
                variants={{ hidden: { opacity: 0, x: lang === 'ar' ? -20 : 20, y: -20 }, visible: { opacity: 1, x: lang === 'ar' ? -16 : 16, y: -16, transition: { delay: 0.5, duration: 1, ease: "easeOut" } } }} 
                className="absolute inset-0 border-[4px] border-[#FFCC00] z-0 hidden md:block pointer-events-none"
              />
            </motion.div>

            {/* Text Side */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants} className={`w-full md:w-[60%] flex flex-col ${lang === 'ar' ? 'items-end text-right' : 'items-start text-left'}`}>
              <motion.span variants={textVariants} className={`font-label tracking-[0.3em] text-[#FFCC00] uppercase text-xs md:text-sm mb-6 font-bold flex items-center gap-3 ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`} dir="ltr">
                <span style={{ fontFamily: "system-ui, sans-serif" }}>THE FOUNDER</span> <span className="w-1 h-1 bg-white rounded-full"></span> <span style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>المؤسس</span>
              </motion.span>
              
              <motion.h2 variants={textVariants} className="font-headline text-6xl md:text-8xl font-black text-white mb-2 leading-none" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
                {text.vis_founder_name}
              </motion.h2>
              <motion.p variants={textVariants} className="font-label tracking-widest text-[#FFCC00] uppercase text-[10px] md:text-xs mb-8 font-bold">
                {text.vis_founder_title}
              </motion.p>
              
              <motion.div variants={{ hidden: { w: 0 }, visible: { w: 96, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="h-[1px] bg-[#FFCC00]/50 mb-10" />

              <motion.p variants={textVariants} className="text-neutral-300 font-body text-lg md:text-xl lg:text-2xl leading-[2] max-w-2xl mb-16" style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "inherit" }}>
                "{text.vis_founder_quote}"
              </motion.p>

              {/* Founder Stats */}
              <motion.div variants={containerVariants} className={`flex gap-12 md:gap-20 ${lang === 'en' ? 'flex-row' : 'flex-row'}`}>
                <motion.div variants={textVariants} className={`flex flex-col gap-2 ${lang === 'ar' ? 'items-end' : 'items-start'}`}>
                  <div className={`flex items-baseline gap-1 text-white ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`} dir="ltr">
                    <span className="font-headline text-2xl md:text-4xl font-black">+</span>
                    <AnimatedCounter from={0} to={150} duration={2} className="font-headline text-3xl md:text-5xl font-black tracking-tighter" />
                  </div>
                  <span className="font-label text-neutral-500 tracking-widest text-xs font-bold uppercase">{text.vis_proj_stat}</span>
                </motion.div>

                <motion.div variants={textVariants} className={`flex flex-col gap-2 ${lang === 'ar' ? 'items-end' : 'items-start'}`}>
                  <div className={`flex items-baseline gap-1 text-white ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`} dir="ltr">
                    <span className="font-headline text-2xl md:text-4xl font-black">+</span>
                    <AnimatedCounter from={0} to={20} duration={2} className="font-headline text-3xl md:text-5xl font-black tracking-tighter" />
                  </div>
                  <span className="font-label text-neutral-500 tracking-widest text-xs font-bold uppercase">{text.vis_year_stat}</span>
                </motion.div>

                <motion.div variants={textVariants} className={`flex flex-col gap-2 ${lang === 'ar' ? 'items-end' : 'items-start'}`}>
                  <div className={`flex items-baseline gap-1 text-white ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`} dir="ltr">
                    <AnimatedCounter from={0} to={100} duration={2} className="font-headline text-3xl md:text-5xl font-black tracking-tighter" suffix="%" />
                  </div>
                  <span className="font-label text-neutral-500 tracking-widest text-xs font-bold uppercase">{text.vis_sat_stat}</span>
                </motion.div>
              </motion.div>
            </motion.div>

          </div>
        </section>

        {/* Section 3: Parallax Quote */}
        <section className="relative w-full bg-[#0a0a0a] py-40 px-8 overflow-hidden flex items-center justify-center border-y border-white/5">
          <Stars />
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center select-none z-0">
            <span className="font-headline text-[250px] md:text-[400px] text-[#FFCC00] opacity-[0.03] leading-none translate-y-12">"</span>
          </div>
          <motion.div style={{ y: quoteY }} className="relative z-10 max-w-5xl text-center">
            <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-12 leading-[1.4] tracking-tight">
              "{text.vis_quote}"
            </h2>
            <div className={`flex items-center justify-center gap-6 ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`} dir="ltr">
              <div className="h-[1px] w-12 bg-[#FFCC00]" />
              <span className="font-headline text-xl text-[#FFCC00] font-bold tracking-widest uppercase">{text.vis_founder_name}</span>
              <div className="h-[1px] w-12 bg-[#FFCC00]" />
            </div>
          </motion.div>
        </section>

        {/* Section 4: The Team Cards */}
        <section className="py-16 px-8 bg-[#111] overflow-hidden">
          <div className="max-w-[1400px] mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants} className="text-center mb-24">
              <motion.span variants={textVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.team_label}</motion.span>
              <motion.h2 variants={textVariants} className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white uppercase">{text.team_title}</motion.h2>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* Card 1: Founder */}
              <motion.div variants={textVariants} className="shimmer-card bg-[#1B1B1B] group transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-4">
                <div className="overflow-hidden aspect-[4/3] relative">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFCLsBCvBfiYcYCfSbWflVH6VFq18B99oNWUGrrACSZf_js1EImusfe7yFIaUlZ1PWpaFdUjNY-cZXAkl8e6CYArrZ_V816OHQNA1MEMEwjzFoEQQRgL5vL4bdXUmIVJU5OHRmwtqmTzeW5dE27q9Jx2M3xiWpzNCXqmXhK5eOLfZpI_c1FAozs0UVOEd_vCqDBbTsbzn3dNdRiJjxhY5qpVNWtCn_2bINC3HWz6XZY-elZ1K-VZTNz1zD-PpE1SeEHzSN16PxB1U" alt={text.vis_founder_name} className="w-full h-full object-cover transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)] grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] to-transparent opacity-80" />
                </div>
                <div className="p-10">
                  <h3 className="font-headline text-3xl font-bold mb-2 text-white uppercase">{text.vis_founder_name}</h3>
                  <p className="font-label text-[#FFCC00] text-xs font-bold tracking-widest uppercase mb-6">{lang === 'ar' ? 'المؤسس والمدير الإبداعي' : 'Founder & Creative Director'}</p>
                  <p className="font-body text-neutral-400 text-base leading-relaxed mb-8">{lang === 'ar' ? 'أكثر من 20 عاماً من الخبرة في إعادة تعريف العمارة التقليدية في الشرق الأوسط بمبادئ هيكلية حديثة. رؤيته تحولت إلى أكثر من 150 مشروعاً ناجحاً في المملكة العربية السعودية.' : 'Over 20 years of experience redefining traditional Middle Eastern architecture with modern structural principles. His vision has transformed over 150 successful projects across Saudi Arabia.'}</p>
                  <div className={`flex gap-4 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`} dir="ltr">
                    <span className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] transition-colors cursor-pointer">public</span>
                    <span className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] transition-colors cursor-pointer">mail</span>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Join Our Team */}
              <motion.div variants={textVariants} className="bg-[#1a1a1a] border-2 border-dashed border-[#FFCC00]/40 group transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-4 hover:border-[#FFCC00] flex flex-col items-center justify-center p-12 text-center">
                <span className="material-symbols-outlined text-[#FFCC00] text-6xl mb-8 group-hover:scale-110 transition-transform duration-500">add</span>
                <h3 className="font-headline text-4xl font-bold mb-4 text-white uppercase">{text.join_team_title}</h3>
                <p className="font-body text-neutral-400 text-lg leading-relaxed mb-10 max-w-sm mx-auto">{text.join_team_sub}</p>
                <MagneticButton lang={lang} onClick={() => navigate('/#contact')} className="bg-[#FFCC00] text-black px-10 py-4 font-headline font-bold tracking-[0.1em] uppercase text-sm hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(255,204,0,0.2)] hover:shadow-[0_0_40px_rgba(255,204,0,0.4)]">
                  {text.join_team_btn}
                </MagneticButton>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* Section 5: Values Grid */}
        <section className="relative py-24 bg-[#0d0d0d] overflow-hidden">
          {/* Background Texture */}
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#FFCC00 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center mb-16">
            <span className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.phil_label}</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.phil_title}</h2>
          </div>

          <div className="max-w-[1400px] mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: text.val1_num, title: text.val1_title, text: text.val1_desc },
              { num: text.val2_num, title: text.val2_title, text: text.val2_desc },
              { num: text.val3_num, title: text.val3_title, text: text.val3_desc }
            ].map((val, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 1, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] } }
              }} className="w-full bg-[#1a1a1a] border-t-2 border-[#FFCC00] p-12 shadow-2xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                <span className={`absolute -bottom-10 ${lang === 'ar' ? '-left-6' : '-right-6'} font-headline text-[120px] font-black text-white/5 select-none`} dir="ltr">{val.num}</span>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">{val.title}</h3>
                <p className="font-body text-lg md:text-xl text-neutral-400 relative z-10 leading-relaxed font-bold">{val.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 6: Cinematic CTA */}
        <section className="relative w-full py-24 px-6 text-white text-center overflow-hidden bg-[#111]">
          <div className="absolute inset-0 z-0">
            <img src="/fronpic.jpg" alt="Architecture CTA" className="w-full h-full object-cover opacity-60 grayscale mix-blend-luminosity" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
          </div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants} className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <motion.h2 variants={textVariants} className="font-headline text-6xl md:text-8xl font-black mb-6 uppercase leading-tight">
              {text.vis_cta_title}
            </motion.h2>
            <motion.p variants={textVariants} className="font-body text-xl md:text-3xl text-neutral-300 mb-16 font-bold">
              {text.vis_cta_sub}
            </motion.p>
            <motion.div variants={textVariants}>
              <MagneticButton lang={lang} onClick={() => navigate('/#contact')} className="bg-[#FFCC00] text-black px-16 py-6 font-headline font-bold tracking-[0.2em] uppercase text-sm md:text-base hover:bg-yellow-400 transition-all shadow-[0_0_40px_rgba(255,204,0,0.3)] hover:shadow-[0_0_60px_rgba(255,204,0,0.5)]">
                {text.vis_cta_btn}
              </MagneticButton>
            </motion.div>
          </motion.div>
        </section>

      </div>
      </ReactLenis>
    </>
  );
}
