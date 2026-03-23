import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, animate } from 'framer-motion';
import { ReactLenis } from '@studio-freight/react-lenis';
import { useNavigate } from 'react-router-dom';
import { useLang } from './LanguageContext';
import { t } from './translations';
import emailjs from '@emailjs/browser';

function MagneticButton({ children, className, onClick }) {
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
        const controls = animate(from, to, {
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

export default function AbuEyad() {
  const { lang, setLang } = useLang();
  const text = t[lang];
  const navigate = useNavigate();
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef(null);
  
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', projectType: 'فيلا', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    
    try {
      await emailjs.send(
        'service_6km47mi',
        'template_hvpl1zv', 
        {
          from_name: formData.name,
          phone: formData.phone,
          project_type: formData.projectType,
          message: formData.message,
        },
        'VFdN5VkYQQomW3Fjx'
      );
      setSubmitStatus('success');
      setFormData({ name: '', phone: '', projectType: 'فيلا', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSending(false);
      setTimeout(() => setSubmitStatus(null), 4000);
    }
  };
  
  const [isLoading, setIsLoading] = useState(true);
  const mouseX = useSpring(0, { stiffness: 300, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 300, damping: 25 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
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
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const heroScale = useTransform(scrollY, [0, 800], [1, 0.95]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const heroY = useTransform(scrollY, [0, 800], [0, -150]);
  
  const handlePointerMove = (e) => {
    if (e.buttons !== 1) return;
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const slowContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const slowItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
  };
  const slowImageRevealVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
  };

  const fastContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const fastItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };
  const fastImageRevealVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <>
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
      <div className="bg-[#111111] text-[#E5E2E1] font-body overflow-x-hidden selection:bg-[#FFCC00] selection:text-black min-h-screen cursor-none">

      {/* Loading Screen */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isLoading ? 1 : 0, pointerEvents: isLoading ? 'auto' : 'none' }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="fixed inset-0 z-[10000] bg-black flex items-center justify-center"
      >
        <div className="flex flex-col items-center">
          <span className="text-white font-headline font-black tracking-[0.3em] text-2xl md:text-4xl uppercase mb-2">ABU EYAD</span>
          <motion.div 
             initial={{ width: "0%" }}
             animate={{ width: "100%" }}
             transition={{ duration: 1.8, ease: "easeInOut" }}
             className="h-[2px] bg-[#FFCC00]"
          />
        </div>
      </motion.div>

      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#111111]/90 backdrop-blur-md border-b border-white/5">
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FFCC00] origin-left"
          style={{ scaleX }}
        />
        <div className="flex justify-between items-center px-10 py-6 max-w-[1400px] mx-auto">
          <div className="text-xl font-headline font-bold tracking-tight text-white uppercase flex gap-2" style={{ fontFamily: "system-ui, sans-serif" }}>
            <span>Abu Eyad</span> <span className="text-neutral-500">Modernization</span>
          </div>
          <div className="hidden md:flex gap-10 items-center">
            <a className="font-headline font-bold tracking-wider uppercase text-xs text-[#FFCC00] border-b-2 border-[#FFCC00] pb-1" href="#projects">{text.nav_projects}</a>
            <a className="font-headline font-bold tracking-wider uppercase text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer" onClick={(e) => { e.preventDefault(); navigate('/process'); }}>{text.nav_process}</a>
            <a className="font-headline font-bold tracking-wider uppercase text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer" onClick={(e) => { e.preventDefault(); navigate('/visionaries'); }}>{text.nav_visionaries}</a>
            <a className="font-headline font-bold tracking-wider uppercase text-xs text-neutral-400 hover:text-white transition-colors" href="#contact">{text.nav_contact}</a>

            <button 
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="border border-[#FFCC00]/50 text-[#FFCC00] px-4 py-2 text-xs font-bold tracking-widest hover:bg-[#FFCC00] hover:text-black transition-all mx-2"
              style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "system-ui, sans-serif" }}
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>

            <MagneticButton className="bg-[#FFCC00] text-black px-8 py-3 font-label font-bold tracking-widest uppercase text-xs hover:bg-yellow-400 transition-colors hidden lg:block">
              {text.nav_consultation}
            </MagneticButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#111]">
        
        {/* Full-Bleed Image Background */}
        <motion.div 
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
            className="absolute inset-0 z-0 h-full w-full"
        >
          <img alt="Modern Architecture" className="w-full h-full object-cover object-[center_30%]" src="/fronpic.jpg" />
        </motion.div>

        {/* Adjusted Gradient Overlay to ensure house is fully clear */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[50%] lg:w-[45%] bg-gradient-to-r from-[#111] via-[#111]/70 to-transparent pointer-events-none z-10"></div>

        {/* Text Content Overlay */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 md:pl-16 lg:pl-24 xl:pl-32 pointer-events-none">
          <div className="max-w-2xl flex flex-col items-start gap-5 pt-12 md:pt-0 pointer-events-auto">
            <style>{`
              @keyframes customGlimmer {
                0% { background-position: 200% center; }
                100% { background-position: -200% center; }
              }
              .animate-glimmer {
                background: linear-gradient(90deg, #FFCC00, #FFF, #FFCC00);
                background-size: 200% auto;
                color: transparent;
                -webkit-background-clip: text;
                background-clip: text;
                animation: customGlimmer 4s linear infinite;
              }
            `}</style>

            <motion.div 
              initial={{ opacity: 0, w: 0 }} 
              whileInView={{ opacity: 1, w: 48 }} 
              transition={{ duration: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
              className="h-[2px] bg-[#FFCC00]"
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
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
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true }}
              className="text-white text-4xl md:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] font-black leading-[1.05] mb-4 max-w-3xl text-left uppercase" 
              style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif" : "inherit" }}
            >
               {text.hero_title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true }}
              className="text-neutral-300 font-body text-base md:text-lg max-w-xl mb-6 leading-relaxed"
              style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif" : "inherit" }}
            >
              {text.hero_subtitle}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-4 items-center justify-start w-full"
            >
              <MagneticButton onClick={() => navigate('/#projects')} className="bg-[#FFCC00] text-black px-10 py-4 font-headline font-bold tracking-[0.2em] uppercase text-xs md:text-sm hover:bg-yellow-400 transition-all">
                {text.hero_cta1}
              </MagneticButton>
              <MagneticButton onClick={() => navigate('/process')} className="bg-transparent border border-white/30 text-white px-10 py-4 font-headline font-bold tracking-[0.2em] uppercase text-xs md:text-sm hover:bg-white/10 hover:border-white transition-all">
                {text.hero_cta2}
              </MagneticButton>
            </motion.div>
          </div>
        </div>
        
        {/* Bottom Right Stats matching the design */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.5 }}
          className="absolute bottom-12 right-12 lg:right-24 z-20 hidden md:flex flex-col items-end gap-6 pointer-events-auto"
        >
          <div className="text-right">
            <AnimatedCounter from={0} to={150} duration={2} suffix="+" className="block text-white font-black text-4xl font-headline leading-none" />
            <span className="block text-neutral-400 font-bold text-[10px] tracking-widest uppercase mt-2">SECURED PROJECTS</span>
          </div>
          <div className="text-right">
            <AnimatedCounter from={0} to={12} duration={2} className="block text-white font-black text-4xl font-headline leading-none" />
            <span className="block text-neutral-400 font-bold text-[10px] tracking-widest uppercase mt-2">AWARDS WON</span>
          </div>
        </motion.div>
      </section>

      <section className="pt-24 pb-0 bg-[#141414] relative w-full overflow-hidden border-t border-white/5">
        {/* Title Container matching the image (left aligned) */}
        <div className="w-full px-8 md:pl-16 lg:pl-24 xl:pl-32 mb-10 flex flex-col items-start text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="font-headline text-2xl md:text-3xl font-black tracking-[0.1em] text-white uppercase"
          >
            THE METAMORPHOSIS
          </motion.h2>
          <motion.div 
            initial={{ w: 0 }} 
            whileInView={{ w: 64 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-[3px] bg-[#FFCC00] mt-3" 
          />
        </div>

        {/* Edge-to-Edge Slider matching the image */}
        <div className="w-full relative h-[60vh] overflow-hidden bg-[#0a0a0a]">
          {/* Universal Blurred Background for the Container */}
          <div className="absolute inset-0 z-0">
             <img alt="Universal Background Filler" className="w-full h-full object-cover blur-[40px] scale-110 opacity-60 pointer-events-none grayscale-[20%]" src="/oldhouse.jpg" />
             <div className="absolute inset-0 bg-black/40"></div>
          </div>

          <motion.div 
              variants={slowImageRevealVariants}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="w-full h-full relative select-none cursor-ew-resize overflow-hidden z-10"
              ref={sliderRef}
              onPointerMove={handlePointerMove}
              onPointerDown={handlePointerMove}
              style={{ touchAction: 'none' }}
          >
            {/* After State (Right/Full) Foreground Image */}
            <div className="absolute inset-0 z-10 flex items-center justify-center">
               <img alt="Modern property after renovation" className="w-full h-full object-cover pointer-events-none drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]" src="/newhouse.jpg" />
            </div>
            
              <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 bg-black/80 px-6 py-4 flex items-center justify-center border-l-2 border-[#FFCC00] z-40 transition-transform">
                <span className="font-headline font-bold text-[#FFCC00] text-sm md:text-base uppercase tracking-widest">{text.after}</span>
              </div>
              
              {/* Before State (Left) with Precise clipPath Alignment */}
              <div 
                className="absolute inset-0 z-20 pointer-events-none" 
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                   <img alt="Old traditional building facade before renovation" className="w-full h-full object-cover drop-shadow-[0_0_30px_rgba(0,0,0,0.5)] grayscale-[20%]" src="/oldhouse.jpg" />
                </div>
                
                <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 bg-black/80 px-6 py-4 flex items-center justify-center border-l-2 border-white/50 z-40 pointer-events-auto">
                  <span className="font-headline font-bold text-white text-sm md:text-base uppercase tracking-widest">{text.before}</span>
                </div>
              </div>

            {/* Interactive Thick Yellow Handle */}
            <div className="absolute top-0 bottom-0 z-30 w-[4px] bg-[#FFCC00] cursor-ew-resize shadow-[0_0_15px_rgba(0,0,0,0.5)]" style={{ left: `calc(${sliderPosition}% - 2px)` }}>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-12 md:h-16 bg-[#FFCC00]"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modernization DNA (Bento Grid) */}
      <section className="py-24 px-8 bg-[#1B1B1B]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="mb-12">
            <motion.span variants={slowItemVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">{text.dna_label}</motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.dna_title}</motion.h2>
          </motion.div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={slowContainerVariants}
            className="grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            {/* Card 1 */}
            <motion.div variants={slowItemVariants} className="md:col-span-8 group relative overflow-hidden bg-[#222222] p-12 aspect-[2/1] flex flex-col justify-end">
              <div className="absolute inset-0 z-0 opacity-100 group-hover:scale-105 transition-transform duration-1000 w-full h-full">
                <img alt="Metal facade" className="w-full h-full object-cover block" src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80" />
              </div>
              <div className="relative z-10 w-full">
                <span className="material-symbols-outlined text-[#FFCC00] text-3xl mb-4 block">grid_view</span>
                <h3 className="font-headline text-3xl font-bold mb-3 text-white uppercase">{text.facade_title}</h3>
                <p className="font-body text-base leading-relaxed text-white max-w-sm">{text.facade_desc}</p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={slowItemVariants} className="md:col-span-4 group relative overflow-hidden bg-[#222222] p-12 aspect-square md:aspect-auto flex flex-col justify-end">
              <div className="absolute inset-0 z-0 opacity-50 group-hover:scale-105 transition-transform duration-1000 w-full h-full">
                <img alt="Lighting" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlXiwUEfug_xnmuRTGyEJBKrM4vS5vYp0e_vFeKYUEkoRPukb28OowPNaCzBIjJkUXEdrNhfz62FCW9ZUkODpzm2yqKJAKTfAon43E27dMf-8Z_R12lwciCqM-AftgyWANhwIndPWhs81QoOZk6UMI1irYe1vQLB33lv_oTHkjH_zgGTMIuHXBcL38szkX_54OJPYrFx7wy-q_A1_AQe9EM0LFZ9-ILhLg5uWZd6b25UtM6RIlvxvwsd9sbUxTXDRZlx4XdtsAPJU" />
              </div>
              <div className="relative z-10 w-full">
                <span className="material-symbols-outlined text-[#FFCC00] text-3xl mb-4 block">light</span>
                <h3 className="font-headline text-3xl font-bold mb-3 text-white uppercase leading-tight">{text.lighting_title}</h3>
                <p className="font-body text-base leading-relaxed text-white">{text.lighting_desc}</p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={slowItemVariants} className="md:col-span-4 group relative overflow-hidden bg-[#222222] p-12 aspect-square md:aspect-auto flex flex-col justify-end">
              <div className="absolute inset-0 z-0 opacity-50 group-hover:scale-105 transition-transform duration-1000 w-full h-full">
                <img alt="Texture" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80" />
              </div>
              <div className="relative z-10 w-full">
                <span className="material-symbols-outlined text-[#FFCC00] text-3xl mb-4 block">texture</span>
                <h3 className="font-headline text-3xl font-bold mb-3 text-white uppercase">{text.material_title}</h3>
                <p className="font-body text-base leading-relaxed text-white">{text.material_desc}</p>
              </div>
            </motion.div>

            {/* Card 4 */}
            <motion.div variants={slowItemVariants} className="md:col-span-8 group relative overflow-hidden bg-[#FFCC00] p-12 aspect-[2/1] flex flex-col justify-center items-start">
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
      <section className="py-24 px-8 bg-[#141414]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="mb-16 text-center">
            <span style={{ fontSize: '22px', color: '#FFCC00', letterSpacing: '0', fontWeight: '700', display: 'block', marginBottom: '16px' }}>
              طريقة عملنا
            </span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">{text.timeline_title}</motion.h2>
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fastContainerVariants} className="relative flex flex-col md:flex-row justify-between gap-12 md:gap-4 dir-rtl" style={{ direction: 'rtl' }}>
            {/* Desktop continuous line */}
            <div className="hidden md:block absolute top-[45px] left-0 right-[45px] h-[1px] bg-white/10 z-0">
              <motion.div 
                initial={{ scaleX: 0 }} 
                whileInView={{ scaleX: 1 }} 
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }} 
                viewport={{ once: true }}
                className="h-full bg-[#FFCC00] origin-right"
              />
            </div>

            {[
              { num: "01", title: "الفحص والتقييم", desc: "نزور موقعك ونحلل الهيكل والإمكانيات المعمارية" },
              { num: "02", title: "التصميم المفاهيمي", desc: "نقدم لك رؤية ثلاثية الأبعاد للواجهة الجديدة قبل أي تنفيذ" },
              { num: "03", title: "التنفيذ الدقيق", desc: "فريقنا يطبق التحول بأعلى معايير الجودة والمواد الفاخرة" },
              { num: "04", title: "التسليم والضمان", desc: "نسلم مشروعك مكتملاً مع ضمان شامل على جميع الأعمال" }
            ].map((step, idx) => (
              <motion.div key={idx} variants={fastItemVariants} className="relative z-10 flex-1 flex flex-col items-center md:items-start text-center md:text-right">
                <div className="w-[90px] h-[90px] rounded-full bg-[#1A1A1A] border border-[#FFCC00]/50 shadow-[0_0_20px_rgba(255,204,0,0.1)] flex items-center justify-center mb-6 mx-auto md:mx-0 shrink-0">
                  <span className="font-headline text-2xl font-black text-[#FFCC00]">{step.num}</span>
                </div>
                <h3 className="font-headline text-xl font-bold text-white mb-3" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>{step.title}</h3>
                <p className="font-body text-neutral-400 text-sm leading-relaxed max-w-[250px] mx-auto md:mx-0" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* BEFORE & AFTER STATS Banner */}
      <section className="py-12 bg-[#0a0a0a] border-y border-white/5 relative z-10">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fastContainerVariants} className="flex flex-col md:flex-row justify-between items-center gap-12 md:gap-0 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-white/10" style={{ direction: 'rtl' }}>
            {[
              { val: 300, suffix: "%", prefix: "+", label: "زيادة القيمة السوقية" },
              { val: 21, suffix: " يوم", label: "متوسط وقت التنفيذ" },
              { val: 150, suffix: "+", label: "مشروع منجز" },
              { val: 100, suffix: "%", label: "رضا العملاء" }
            ].map((stat, idx) => (
              <motion.div key={idx} variants={slowItemVariants} className="flex-1 w-full flex flex-col items-center justify-center py-6 md:py-0">
                <div className="flex items-baseline gap-1 text-[#FFCC00] mb-2" style={{ direction: 'ltr' }}>
                  {stat.prefix && <span className="font-headline text-3xl md:text-5xl font-black">{stat.prefix}</span>}
                  <AnimatedCounter from={0} to={stat.val} duration={2.5} className="font-headline text-4xl md:text-6xl font-black tracking-tighter" suffix={stat.suffix} />
                </div>
                <span className="font-label text-white tracking-widest text-[11px] font-bold uppercase mt-1" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY ABU EYAD Section */}
      <section className="py-24 px-8 bg-[#111111]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="text-center mb-16">
            <motion.span variants={slowItemVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">Value Proposition</motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>لماذا أبو إياد؟</motion.h2>
          </motion.div>

          <style dangerouslySetInnerHTML={{__html:`
            .hover-shimmer-border { transition: all 0.5s ease; }
            .hover-shimmer-border:hover {
               border-top-color: #FFCC00;
               box-shadow: inset 0 20px 40px -20px rgba(255,204,0,0.15);
            }
          `}} />
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slowContainerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ direction: 'rtl' }}>
            {[
              { icon: "security", title: "لا دفع مسبق", desc: "ندفع من جيبنا حتى تشوف النتيجة وترضى" },
              { icon: "verified", title: "ضمان 5 سنوات", desc: "كل مشروع مضمون ضد العيوب والتقشر لمدة 5 سنوات كاملة" },
              { icon: "architecture", title: "تصميم حصري", desc: "كل واجهة نصممها خصيصاً لك — لا قوالب جاهزة، لا تكرار" }
            ].map((card, idx) => (
              <motion.div key={idx} variants={slowItemVariants} className="group bg-[#1A1A1A] p-10 border-t border-[#FFCC00]/30 hover-shimmer-border cursor-default flex flex-col items-start hover:-translate-y-2">
                <span className="material-symbols-outlined text-[#FFCC00] text-4xl mb-6 opacity-80 group-hover:opacity-100 transition-opacity">{card.icon}</span>
                <h3 className="font-headline text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>{card.title}</h3>
                <p className="font-body text-neutral-400 text-base leading-relaxed" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Reveal Project Portfolio */}
      <section className="py-24 px-8 bg-[#111111]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fastContainerVariants} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
            <motion.div variants={fastItemVariants}>
              <span className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">Portfolio</span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter uppercase text-white">Reveal Series</h2>
            </motion.div>
            <motion.div variants={fastItemVariants} className="flex gap-6">
              <button className="text-white hover:text-[#FFCC00] transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">west</span>
              </button>
              <button className="text-white hover:text-[#FFCC00] transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">east</span>
              </button>
            </motion.div>
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fastContainerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={fastImageRevealVariants} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 relative w-full border border-white/5">
                <img alt="Project" className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-[1.2s] ease-[cubic-bezier(0.23,1,0.32,1)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGmkdjfRSIicDZ6g2A1lAAqx2uKzRdmF4lRWyXBp6fMU3kBfX-y3zKfLNDH1HKL8ZbCRH2uYMh3jF1WNsuLqf8D7DHODqDFjJNKYAlOeFwyagSKAEvKZkzyxQzmsDi7_Cnhydy2lc8TMChbQRJ-MnE68ayAbzAoV0m2Iz9fcaruNyVg_XnQOGkk_JZS5a0M-cUWtXRN9Dd2pHSbVuaIqzXS_365AeCh_qsi6l5jloVbS0ew5pK3-pzIWbS-0BRtdO8IMc567zWf3E" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="translate-y-[20px] group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                    <h4 className="font-headline text-2xl font-bold mb-2 text-white uppercase">The Obsidian Villa</h4>
                    <p className="font-label text-[10px] text-[#FFCC00] tracking-widest uppercase font-bold">Dubai, UAE | Metal & Glass</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fastImageRevealVariants} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 relative w-full border border-white/5">
                <img alt="Project" className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-[1.2s] ease-[cubic-bezier(0.23,1,0.32,1)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD43zIgYk-gjoC2IrRpHQyfQ7n-fSVXsll0j2RAIuoRB8ZKhzo2-LPybgLL3-Flohf7m-iaW1CZ9C38_858OlnegBaNg04G2GaHjRi_PCnx1OqpHJEZs5iRQzQhE3nXc9r6vJGG9OWpXAsQy_m1jR7bN1cJ14xE09zE8P_qhT2Iy4itrzaL3r3TulhhHRZtbv7pSmzsEDsm3DqeuN1XFCoiIle4avgj9kp1Ek1P5zwUFwa_Xy-KE11Hd4MfBVceiOEXp5kMSbRTpmU" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="translate-y-[20px] group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                    <h4 className="font-headline text-2xl font-bold mb-2 text-white uppercase">Travertine Heights</h4>
                    <p className="font-label text-[10px] text-[#FFCC00] tracking-widest uppercase font-bold">Riyadh, KSA | Natural Stone</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fastImageRevealVariants} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 relative w-full border border-white/5">
                <img alt="Project" className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-[1.2s] ease-[cubic-bezier(0.23,1,0.32,1)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2kn8MWEARJNn0WA6BSk_pfz3PPF9T7nx7n6VUXf4lcTbwbOEx-wYb1ovFykN4x-1cpkG65uh9KXh9SdKgMQ0rkVL1k-foCRW1WLM2bCjtwRTODFLqffSw0tWpjCJpItrft_A7WgAdb7PGDovre8tS6RQUekJWCAEZTB57f4mwthHWPDSwQcQRmyny2ZScFAmenrqOy4RjnzSXQGKs1wqnTawAO2vvYXvQ8kPsTkrbPnG_ObD0pOanGPY9i2wd-fHF6EQgNcYLW3c" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="translate-y-[20px] group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                    <h4 className="font-headline text-2xl font-bold mb-2 text-white uppercase">The Luminara</h4>
                    <p className="font-label text-[10px] text-[#FFCC00] tracking-widest uppercase font-bold">Abu Dhabi, UAE | Integrated Lighting</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section className="py-24 px-8 bg-[#1B1B1B]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="text-center mb-16">
            <motion.span variants={slowItemVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">Feedback</motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase">WHAT CLIENTS SAY</motion.h2>
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slowContainerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <motion.div variants={slowItemVariants} className="bg-[#111111] p-10 border border-white/5 flex flex-col relative">
              <span className="font-headline text-6xl text-[#FFCC00] absolute top-6 right-8 opacity-20">"</span>
              <p className="font-body text-neutral-300 text-lg leading-relaxed mb-8 flex-grow" style={{ direction: 'rtl' }}>
                "تفاصيل مذهلة وتحول جذري في واجهة الفيلا. الاحترافية والدقة في توزيع الإضاءة الذكية والرخام أضافت هوية فريدة للمكان."
              </p>
              <div>
                <h4 className="font-headline font-bold text-white uppercase text-lg">Waleed Al-Saud</h4>
                <p className="font-label text-[10px] text-[#FFCC00] tracking-widest uppercase font-bold mt-1">Private Villa, Riyadh</p>
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div variants={slowItemVariants} className="bg-[#111111] p-10 border border-white/5 flex flex-col relative">
              <span className="font-headline text-6xl text-[#FFCC00] absolute top-6 right-8 opacity-20">"</span>
              <p className="font-body text-neutral-300 text-lg leading-relaxed mb-8 flex-grow" style={{ direction: 'rtl' }}>
                "أفضل قرار اتخذناه كان تجديد واجهة المبنى التجاري مع أبو إياد. المواد المستخدمة تعكس الفخامة والحداثة بشكل لا يُضاهى."
              </p>
              <div>
                <h4 className="font-headline font-bold text-white uppercase text-lg">Khalid Abdulaziz</h4>
                <p className="font-label text-[10px] text-[#FFCC00] tracking-widest uppercase font-bold mt-1">Commercial Complex, Jeddah</p>
              </div>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div variants={slowItemVariants} className="bg-[#111111] p-10 border border-white/5 flex flex-col relative">
              <span className="font-headline text-6xl text-[#FFCC00] absolute top-6 right-8 opacity-20">"</span>
              <p className="font-body text-neutral-300 text-lg leading-relaxed mb-8 flex-grow" style={{ direction: 'rtl' }}>
                "التزام تام بالمواعيد ورؤية معمارية مذهلة. حولوا واجهة قديمة إلى تحفة فنية تلفت أنظار الجميع."
              </p>
              <div>
                <h4 className="font-headline font-bold text-white uppercase text-lg">Sarah Mansour</h4>
                <p className="font-label text-[10px] text-[#FFCC00] tracking-widest uppercase font-bold mt-1">Elite Boutique, Dubai</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Visionaries Section */}
      <section className="py-24 px-8 bg-[#161616]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowContainerVariants} className="text-center mb-16">
            <motion.span variants={slowItemVariants} className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">Our Team</motion.span>
            <motion.h2 variants={slowItemVariants} className="font-headline text-4xl md:text-5xl font-bold tracking-tighter uppercase text-white">The Visionaries</motion.h2>
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={slowContainerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div variants={slowItemVariants} className="flex flex-col md:flex-row items-center gap-8 p-8 bg-[#1B1B1B] border border-white/5 group">
              <div className="w-32 h-32 aspect-square flex-shrink-0 relative">
                <img alt="Abu Eyad Founder" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFCLsBCvBfiYcYCfSbWflVH6VFq18B99oNWUGrrACSZf_js1EImusfe7yFIaUlZ1PWpaFdUjNY-cZXAkl8e6CYArrZ_V816OHQNA1MEMEwjzFoEQQRgL5vL4bdXUmIVJU5OHRmwtqmTzeW5dE27q9Jx2M3xiWpzNCXqmXhK5eOLfZpI_c1FAozs0UVOEd_vCqDBbTsbzn3dNdRiJjxhY5qpVNWtCn_2bINC3HWz6XZY-elZ1K-VZTNz1zD-PpE1SeEHzSN16PxB1U" />
              </div>
              <div>
                <h3 className="font-headline text-2xl font-bold mb-1 text-white uppercase text-right md:text-left">أبو إياد</h3>
                <p className="font-label text-[#FFCC00] text-[10px] font-bold tracking-widest uppercase mb-4 text-right md:text-left">Founder & Creative Director</p>
                <p className="font-body text-neutral-400 text-sm leading-relaxed mb-4 text-right md:text-left">Over 20 years of experience in redefining traditional Middle Eastern architecture with modern structural principles.</p>
                <div className="flex gap-4 justify-end md:justify-start">
                  <span className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] cursor-pointer text-sm">share</span>
                  <span className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] cursor-pointer text-sm">mail</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={slowItemVariants} className="flex flex-col md:flex-row items-center gap-8 p-8 bg-[#1B1B1B] border border-white/5 group">
              <div className="w-32 h-32 aspect-square flex-shrink-0 relative">
                <img alt="Chief Facade Engineer" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-SCoRuh2wJ1VPjn1UkNXlDzBPVgJIdV0PjcPQ5J0eGvNN9_ahkV9u_djVTyrMwZxh4rtoo6ySQmmhsU08NoLXdlNPLTxunti1JZ2oZ12GYkqERyFJte6Bn5souz8SE6L8NkCnSccbi3f0VBurQmodknpYwcTsCCqgY482f4g1CSaA5jgkTz7mFJBPHR6csSChOAcmXzBHuCgeKcoi351NDPm1SuaJ4emWCAMouV9HrNblXbe8xyj5e6XsAEeGWsl56CfoEN0U_f0" />
              </div>
              <div>
                <h3 className="font-headline text-2xl font-bold mb-1 text-white uppercase text-right md:text-left">كبير مهندسي الواجهات</h3>
                <p className="font-label text-[#FFCC00] text-[10px] font-bold tracking-widest uppercase mb-4 text-right md:text-left">Chief Facade Engineer</p>
                <p className="font-body text-neutral-400 text-sm leading-relaxed mb-4 text-right md:text-left">Specialist in parametric design and structural glass engineering for complex geometric facades.</p>
                <div className="flex gap-4 justify-end md:justify-start">
                  <span className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] cursor-pointer text-sm">share</span>
                  <span className="material-symbols-outlined text-neutral-600 hover:text-[#FFCC00] cursor-pointer text-sm">mail</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 px-8 bg-[#141414]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-16 items-start" dir="rtl">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }} viewport={{ once: true }} className="w-full md:w-1/2 flex flex-col justify-center text-right">
            <span className="font-label tracking-[0.2em] text-[#FFCC00] uppercase text-xs mb-4 block font-bold">اتصل بنا</span>
            <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tighter text-white uppercase mb-8 leading-none" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif" }}>ابدأ تحولك</h2>
            <div className="flex flex-col gap-6 text-neutral-400">
              <div className="flex gap-4 items-start justify-start">
                <span className="material-symbols-outlined text-[#FFCC00]">location_on</span>
                <p className="font-body text-sm leading-relaxed text-right">District 14, Commercial Hub<br/>Riyadh, Saudi Arabia</p>
              </div>
              <div className="flex gap-4 items-start justify-start">
                <span className="material-symbols-outlined text-[#FFCC00]">call</span>
                <p className="font-body text-sm leading-relaxed text-right">+966 50 000 0000<br/>Mon - Sat: 9AM - 6PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut", delay: 0.2 }} viewport={{ once: true }} className="w-full md:w-1/2">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label className="font-label text-[12px] text-neutral-500 tracking-widest font-bold text-right" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>الاسم</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="bg-[#1F1F1F] border-b-2 border-transparent border-b-[#FFCC00] p-4 text-white font-body focus:outline-none focus:bg-[#252525] transition-colors" placeholder="الاسم الكامل" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label text-[12px] text-neutral-500 tracking-widest font-bold text-right" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>رقم الجوال</label>
                <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="bg-[#1F1F1F] border-b-2 border-transparent border-b-[#FFCC00] p-4 text-white font-body focus:outline-none focus:bg-[#252525] transition-colors text-right" placeholder="+966 5X XXX XXXX" dir="ltr" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label text-[12px] text-neutral-500 tracking-widest font-bold text-right" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>نوع المشروع</label>
                <select value={formData.projectType} onChange={(e) => setFormData({...formData, projectType: e.target.value})} className="bg-[#1F1F1F] border-b-2 border-transparent border-b-[#FFCC00] p-4 text-white font-body focus:outline-none focus:bg-[#252525] transition-colors appearance-none cursor-pointer">
                  <option className="bg-[#111] text-white" value="فيلا">فيلا</option>
                  <option className="bg-[#111] text-white" value="عمارة">عمارة</option>
                  <option className="bg-[#111] text-white" value="واجهة تجارية">واجهة تجارية</option>
                </select>
              </div>
              <div className="flex flex-col gap-2 mt-2">
                <label className="font-label text-[12px] text-neutral-500 tracking-widest font-bold text-right" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>رسالة</label>
                <textarea rows="3" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="bg-[#1F1F1F] border-b-2 border-transparent border-b-[#FFCC00] p-4 text-white font-body focus:outline-none focus:bg-[#252525] transition-colors resize-none mb-4 text-right" placeholder="تفاصيل مشروعك..."></textarea>
              </div>
              <button 
                onClick={handleSubmit}
                disabled={isSending}
                className="w-full bg-[#FFCC00] text-black py-4 font-bold tracking-[0.2em] font-headline uppercase text-sm hover:bg-yellow-400 transition-all disabled:opacity-70"
                style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}
              >
                {isSending ? 'جاري الإرسال...' : 'أرسل طلبك'}
              </button>
              {submitStatus === 'success' && (
                <p className="text-center text-green-400 font-bold mt-4 tracking-wider" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>
                  ✓ تم إرسال طلبك بنجاح! سنتواصل معك قريباً
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="text-center text-red-400 font-bold mt-4 tracking-wider" style={{ fontFamily: "'Cairo', 'Tajawal', system-ui, sans-serif" }}>
                  حدث خطأ، يرجى المحاولة مرة أخرى
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black w-full py-16 px-8 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-[1400px] mx-auto">
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="text-xl font-black text-white uppercase tracking-widest font-headline">Abu Eyad</div>
            <p className="font-body text-neutral-500 text-sm max-w-sm">Elevating traditional structures into modern architectural icons through precision and premium materiality.</p>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-xs">public</span>
              </div>
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-xs">alternate_email</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h4 className="font-label text-[10px] font-bold tracking-widest uppercase text-[#FFCC00]">Navigation</h4>
            <ul className="flex flex-col gap-3">
              <li><a className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors" href="#">Instagram</a></li>
              <li><a className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors" href="#">LinkedIn</a></li>
              <li><a className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors" href="#">Behance</a></li>
              <li><a className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors" href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <h4 className="font-label text-[10px] font-bold tracking-widest uppercase text-[#FFCC00]">Location</h4>
            <p className="font-body text-neutral-500 text-sm leading-relaxed">District 14, Commercial Hub<br/>Riyadh, Saudi Arabia</p>
            <div className="mt-2">
              <span className="font-label text-[10px] font-bold tracking-widest uppercase text-[#FFCC00] block mb-1">Copyright</span>
              <p className="font-label text-[10px] tracking-widest uppercase text-neutral-500">Abu Eyad © 2024 | Modernizing Tradition</p>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Floating WhatsApp Button */}
      <motion.a 
        href="https://wa.me/966500000000" 
        target="_blank" rel="noreferrer"
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        className="fixed bottom-8 right-8 z-[9000] w-[60px] h-[60px] bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] cursor-pointer"
      >
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75 pointer-events-none" style={{ animationDuration: '2s' }}></span>
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8 z-10 text-white pointer-events-none">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
        </svg>
      </motion.a>
      
      {/* Required Icons CSS */}
      <style dangerouslySetInnerHTML={{__html:`
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      `}} />
    </div>
    </ReactLenis>
    </>
  );
}