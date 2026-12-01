import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import pt from "./messages/pt";
import en from "./messages/en";

const messages = { pt, en };
const STORAGE_KEY = "portfolio:language";

const LanguageContext = createContext(null);

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // localStorage may be unavailable (private mode, etc.)
  }
  return "pt";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);
  const copy = messages[language];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage failures; language still works for the session.
    }

    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = copy.meta.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", copy.meta.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", copy.meta.title);
    }

    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute("content", copy.meta.description);
    }
  }, [language, copy]);

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === "pt" ? "en" : "pt"));
  }, []);

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, copy }),
    [language, toggleLanguage, copy]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
