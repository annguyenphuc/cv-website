import { useEffect, useState } from "react";

const STORAGE_KEY = "language";

function readStoredLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function useLanguage() {
  const [language, setLanguage] = useState(() => {
    const stored = readStoredLanguage();
    return stored === "vi" || stored === "en" ? stored : "en";
  });

  useEffect(() => {
    document.documentElement.setAttribute("lang", language);
  }, [language]);

  const toggleLanguage = () => {
    const next = language === "en" ? "vi" : "en";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* Preference won't persist if storage is blocked */
    }
    setLanguage(next);
  };

  return { language, toggleLanguage };
}
