"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";

const LanguageContext = createContext({
  language: "id",
  setLanguage: () => {},
  toggleLanguage: () => {},
  isEnglish: false,
  isIndonesian: true,
});

const listeners = new Set();

function emit() {
  listeners.forEach((cb) => cb());
}

function subscribe(callback) {
  listeners.add(callback);
  const onStorage = (e) => {
    if (e.key === "language") callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot() {
  try {
    const saved = window.localStorage.getItem("language");
    return saved === "en" || saved === "id" ? saved : "id";
  } catch {
    return "id";
  }
}

export function LanguageProvider({ children }) {
  const language = useSyncExternalStore(subscribe, getClientSnapshot, () => "id");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next) => {
    const value = next === "en" ? "en" : "id";
    try {
      window.localStorage.setItem("language", value);
    } catch {
      // ignore storage restrictions
    }
    emit();
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(getClientSnapshot() === "id" ? "en" : "id");
  }, [setLanguage]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        isEnglish: language === "en",
        isIndonesian: language === "id",
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
