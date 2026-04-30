import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../i18n/translations.js";

export const SettingsContext = createContext();

const VALID_LANGS = ["en", "fa"];

export const SettingsProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const stored = localStorage.getItem("gt_lang");
    return VALID_LANGS.includes(stored) ? stored : "en";
  });
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem("gt_theme");
    return stored === "dark" || stored === "light" ? stored : "light";
  });

  const t = translations[lang] ?? translations["en"];

  // Initialize dark class on mount
  useEffect(() => {
    const stored = localStorage.getItem("gt_theme");
    const initialTheme =
      stored === "dark" || stored === "light" ? stored : "light";
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Apply language settings
  useEffect(() => {
    localStorage.setItem("gt_lang", lang);
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  // Apply theme settings
  useEffect(() => {
    localStorage.setItem("gt_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <SettingsContext.Provider value={{ lang, setLang, theme, setTheme, t }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
