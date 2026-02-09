"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      className="flex items-center gap-3 hover:bg-secondary rounded-lg transition"
      aria-label="Переключить тему"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      style={{ padding: 8, borderRadius: 6 }}
    >
      {theme === "dark" ? <Moon /> : <Sun />}
      Переключить режим
    </button>
  );
};

export default ThemeToggle;
