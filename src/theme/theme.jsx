import { createContext, useContext, useEffect, useState } from "react";

const KEY = "ibm-oa-theme";
const ThemeContext = createContext(null);

function savedTheme() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const probe = document.querySelector("header");
    const colour =
      probe && getComputedStyle(probe).getPropertyValue("--bar").trim();
    if (colour)
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", colour);
  }, [theme]);

  useEffect(() => {
    const device = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = (e) =>
      !savedTheme() && setTheme(e.matches ? "dark" : "light");
    device.addEventListener("change", follow);
    return () => device.removeEventListener("change", follow);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {}
  }

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export const useTheme = () => useContext(ThemeContext);
