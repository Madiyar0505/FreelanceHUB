import { useState, useEffect } from 'react';

export type Language = 'ru' | 'kz';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('kz');

  useEffect(() => {
    // Загружаем сохраненный язык при инициализации
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'kz' ? 'ru' : 'kz';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
    // Создаем событие для оповещения других компонентов
    window.dispatchEvent(new Event('languageChange'));
  };

  return { language, toggleLanguage };
} 