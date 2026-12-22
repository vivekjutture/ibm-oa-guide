import { AnimatePresence, motion } from "motion/react";
import Icon from "../lib/Icon.jsx";
import { useTheme } from "./theme.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      className="-mr-3 grid size-12 place-items-center justify-self-end rounded-full"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          exit={{ rotate: 90, scale: 0 }}
          transition={{ duration: 0.16 }}
        >
          <Icon name={isDark ? "sun" : "moon"} className="size-6.5" />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
