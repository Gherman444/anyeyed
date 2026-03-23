import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useLang } from '../context/LanguageContext';
import { t } from '../translations';

export default function Navbar() {
  const { lang, setLang } = useLang();
  const text = t[lang];
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Lock body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close menu on Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: '/', label: text.nav_projects, id: 'projects' },
    { to: '/process', label: text.nav_process, id: 'process' },
    { to: '/visionaries', label: text.nav_visionaries, id: 'visionaries' },
  ];

  const handleContactClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact');
    }
  };

  const handleConsultationClick = () => {
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact');
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#111111]/90 backdrop-blur-md border-b border-white/5">
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FFCC00] origin-left rtl:origin-right"
          style={{ scaleX }}
        />
        <div className="flex justify-between items-center px-6 md:px-10 py-4 md:py-6 max-w-[1400px] mx-auto">
          {/* Brand */}
          <Link to="/" dir="ltr" className="text-xl font-headline font-bold tracking-tight text-white uppercase flex gap-2">
            <span>Abu Eyad</span>
            <span className="text-neutral-500 hidden sm:inline">{lang === 'ar' ? 'تحديث' : 'Modernization'}</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 lg:gap-10 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-headline font-bold tracking-wider uppercase text-xs transition-colors ${
                  isActive(link.to)
                    ? 'text-[#FFCC00] border-b-2 border-[#FFCC00] pb-1'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/#contact"
              onClick={handleContactClick}
              className="font-headline font-bold tracking-wider uppercase text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              {text.nav_contact}
            </a>

            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="border border-[#FFCC00]/50 text-[#FFCC00] px-4 py-2 text-xs font-bold tracking-widest hover:bg-[#FFCC00] hover:text-black transition-all mx-2"
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>

            <button
              onClick={handleConsultationClick}
              className="bg-[#FFCC00] text-black px-8 py-3 font-label font-bold tracking-widest uppercase text-xs hover:bg-yellow-400 transition-colors hidden lg:block"
            >
              {text.nav_consultation}
            </button>
          </div>

          {/* Mobile: lang toggle + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="border border-[#FFCC00]/50 text-[#FFCC00] px-3 py-1.5 text-xs font-bold tracking-widest hover:bg-[#FFCC00] hover:text-black transition-all"
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="w-12 h-12 flex flex-col items-center justify-center gap-1.5"
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className="block w-6 h-0.5 bg-white" />
              <span className="block w-6 h-0.5 bg-white" />
              <span className="block w-6 h-0.5 bg-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center"
            role="dialog"
            aria-modal="true"
            onClick={(e) => { if (e.target === e.currentTarget) setMenuOpen(false); }}
          >
            {/* Close button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 end-6 w-12 h-12 flex items-center justify-center text-white hover:text-[#FFCC00] transition-colors"
              aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <nav className="flex flex-col items-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`text-2xl font-headline font-bold uppercase tracking-wider w-full text-center py-4 min-h-[60px] flex items-center justify-center transition-colors ${
                    isActive(link.to)
                      ? 'text-[#FFCC00] border-s-4 border-[#FFCC00] px-6'
                      : 'text-white hover:text-[#FFCC00] px-6'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="/#contact"
                onClick={(e) => { handleContactClick(e); }}
                className="text-2xl font-headline font-bold uppercase tracking-wider w-full text-center py-4 min-h-[60px] flex items-center justify-center text-white hover:text-[#FFCC00] transition-colors px-6 cursor-pointer"
              >
                {text.nav_contact}
              </a>

              <button
                onClick={() => { handleConsultationClick(); setMenuOpen(false); }}
                className="mt-8 bg-[#FFCC00] text-black px-10 py-4 font-headline font-bold tracking-widest uppercase text-sm hover:bg-yellow-400 transition-colors"
              >
                {text.nav_consultation}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
