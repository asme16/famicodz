import React, { createContext, useState, ReactNode, useContext } from 'react';

// Type de la langue
type Language = 'FR' | 'EN';

// Type du contexte
interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
}

// Crée le contexte
const LanguageContext = createContext<LanguageContextType>({
  lang: 'FR',
  setLang: () => {},
});

// Provider pour envelopper l'application
export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('FR');

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Hook pratique pour utiliser le contexte
export const useLanguage = () => useContext(LanguageContext);
