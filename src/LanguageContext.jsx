import { createContext, useContext, useState } from 'react';

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('ar');
  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "system-ui, sans-serif" }}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
