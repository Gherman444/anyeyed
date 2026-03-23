import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FaqAccordion({ faqs }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div className="flex flex-col gap-4">
      {faqs.map((faq, idx) => (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: idx * 0.1 }}
          viewport={{ once: true }}
          key={idx}
          className={`border border-white/10 bg-[#111] overflow-hidden transition-all duration-500 ${
            openIdx === idx ? 'border-[#FFCC00]/50 shadow-[0_10px_30px_rgba(255,204,0,0.05)]' : ''
          }`}
        >
          <button
            onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
            className="w-full px-6 md:px-8 py-5 md:py-6 flex justify-between items-center text-right group cursor-pointer min-h-[60px]"
            role="button"
            aria-expanded={openIdx === idx}
            aria-controls={`faq-answer-${idx}`}
          >
            <span className="font-headline text-base md:text-xl font-bold text-white group-hover:text-[#FFCC00] transition-colors">
              {faq.q}
            </span>
            <span
              className="material-symbols-outlined text-[#FFCC00] transform transition-transform duration-300 pointer-events-none flex-shrink-0 ml-4"
              style={{ transform: openIdx === idx ? 'rotate(45deg)' : 'rotate(0)' }}
            >
              add
            </span>
          </button>
          <AnimatePresence>
            {openIdx === idx && (
              <motion.div
                id={`faq-answer-${idx}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="px-6 md:px-8 pb-6 origin-top"
              >
                <p className="font-body text-neutral-400 text-base md:text-lg leading-relaxed pt-4 border-t border-white/5 font-bold">
                  {faq.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
