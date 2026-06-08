import React, { createContext, useEffect, useState } from "react";

export const LanguageContext = createContext();

const SUPPORTED_LANGUAGES = ["en", "id", "ru"];
const PRIMARY_LANGUAGES = ["en", "id"];

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const normalizeLanguage = (lang) => {
    if (!lang) {
      return "en";
    }

    if (lang.startsWith("id")) {
      return "id";
    }

    if (lang.startsWith("ru")) {
      return "ru";
    }

    return "en";
  };

  const applyLanguage = (lang) => {
    const normalized = normalizeLanguage(lang);
    const nextLanguage = SUPPORTED_LANGUAGES.includes(normalized)
      ? normalized
      : "en";

    setLanguage(nextLanguage);
    localStorage.setItem("language", nextLanguage);
    document.documentElement.lang = nextLanguage;
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("language");
    if (savedLang) {
      const normalized = normalizeLanguage(savedLang);
      applyLanguage(normalized === "ru" ? "en" : normalized);
      return;
    }

    const initTelegramLang = () => {
      if (window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp;
        tg.ready();

        const tgLang = tg.initDataUnsafe?.user?.language_code;
        if (tgLang) {
          const normalized = normalizeLanguage(tgLang);
          applyLanguage(normalized === "id" ? "id" : "en");
          return true;
        }
      }

      return false;
    };

    const handled = initTelegramLang();

    if (!handled) {
      const browserLang = navigator.language || navigator.userLanguage;
      const normalized = normalizeLanguage(browserLang);
      applyLanguage(normalized === "id" ? "id" : "en");
    }
  }, []);

  const toggleLanguage = () => {
    const current = PRIMARY_LANGUAGES.includes(language) ? language : "en";
    const next = current === "en" ? "id" : "en";
    applyLanguage(next);
  };

  const setLanguageManually = (lang) => {
    const normalized = normalizeLanguage(lang);
    if (SUPPORTED_LANGUAGES.includes(normalized)) {
      applyLanguage(normalized);
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        setLanguage: setLanguageManually,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
