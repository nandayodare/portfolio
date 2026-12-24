"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

const ThemeContext = createContext({
  isDark: true,
  setIsDark: () => {},
});

const listeners = new Set();

function emit() {
  listeners.forEach((cb) => cb());
}

function subscribe(callback) {
  listeners.add(callback);
  const onStorage = (e) => {
    if (e.key === "theme") callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot() {
  try {
    const saved = window.localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  } catch {
    return true;
  }
}

export function ThemeProvider({ children }) {
  const isDark = useSyncExternalStore(subscribe, getClientSnapshot, () => true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [isDark]);

  const setIsDark = useCallback((next) => {
    const value = Boolean(next);
    try {
      window.localStorage.setItem("theme", value ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
    emit();
  }, []);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
