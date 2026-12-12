import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

const themes = {
  purple: "#8b5cf6",
  blue: "#3b82f6",
  green: "#10b981",
  orange: "#f97316",
  pink: "#ec4899",
};

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(
    () => localStorage.getItem("portfolio-mode") || "dark",
  );

  const [accent, setAccent] = useState(
    () => localStorage.getItem("portfolio-accent") || "purple",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.setProperty("--accent", themes[accent]);

    localStorage.setItem("portfolio-mode", mode);
    localStorage.setItem("portfolio-accent", accent);
  }, [mode, accent]);

  const toggleMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        accent,
        themes,
        setMode,
        setAccent,
        toggleMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
};
