import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext';
import { t } from '../translations';

export default function BeforeAfterSlider({ beforeSrc, afterSrc }) {
  const { lang } = useLang();
  const text = t[lang];
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef(null);

  const updatePosition = useCallback((clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handlePointerMove = (e) => {
    if (e.buttons !== 1) return;
    updatePosition(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      updatePosition(e.touches[0].clientX);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition((prev) => Math.max(0, prev - 2));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition((prev) => Math.min(100, prev + 2));
    }
  };

  return (
    <div className="w-full relative h-[40vh] md:h-[60vh] overflow-hidden bg-[#0a0a0a]">
      {/* Blurred background */}
      <div className="absolute inset-0 z-0">
        <img
          alt=""
          className="w-full h-full object-cover blur-[40px] scale-110 opacity-60 pointer-events-none grayscale-[20%]"
          src={beforeSrc}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div
        className="w-full h-full relative select-none cursor-ew-resize overflow-hidden z-10"
        ref={sliderRef}
        onPointerMove={handlePointerMove}
        onPointerDown={(e) => updatePosition(e.clientX)}
        onTouchMove={handleTouchMove}
        style={{ touchAction: 'none' }}
        role="slider"
        aria-label={lang === 'ar' ? 'مقارنة قبل وبعد' : 'Before and after comparison'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(sliderPosition)}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* After image (full) */}
        <div className="absolute inset-0 z-10">
          <img
            alt={lang === 'ar' ? 'بعد التجديد' : 'After renovation'}
            className="w-full h-full object-cover pointer-events-none"
            src={afterSrc}
            loading="lazy"
            width="1200"
            height="800"
          />
        </div>

        {/* After label */}
        <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 bg-black/80 px-4 py-3 md:px-6 md:py-4 flex items-center justify-center border-l-2 border-[#FFCC00] z-40">
          <span className="font-headline font-bold text-[#FFCC00] text-sm md:text-base uppercase tracking-widest">
            {text.after}
          </span>
        </div>

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <div className="absolute inset-0 z-10">
            <img
              alt={lang === 'ar' ? 'قبل التجديد' : 'Before renovation'}
              className="w-full h-full object-cover grayscale-[20%]"
              src={beforeSrc}
              loading="lazy"
              width="1200"
              height="800"
            />
          </div>

          {/* Before label */}
          <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 bg-black/80 px-4 py-3 md:px-6 md:py-4 flex items-center justify-center border-l-2 border-white/50 z-40 pointer-events-auto">
            <span className="font-headline font-bold text-white text-sm md:text-base uppercase tracking-widest">
              {text.before}
            </span>
          </div>
        </div>

        {/* Handle */}
        <div
          className="absolute top-0 bottom-0 z-30 w-[4px] bg-[#FFCC00] cursor-ew-resize shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-12 md:h-16 bg-[#FFCC00]" />
        </div>

        {/* Touch instruction (mobile only) */}
        <p className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 text-white/50 text-xs font-label tracking-wider md:hidden">
          {lang === 'ar' ? 'اسحب للمقارنة' : 'Drag to compare'}
        </p>
      </div>
    </div>
  );
}
