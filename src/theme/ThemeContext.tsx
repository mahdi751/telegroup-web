import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const STORAGE_KEY = "tg-theme";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function readDocumentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#0a0a0b" : "#ffffff";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  /* No rendered markup depends on the theme (logos and icons swap via CSS on
     [data-theme]), so the client can start from the theme the pre-paint script
     already applied without a hydration mismatch, and without a post-mount
     context update that would interrupt hydration of Suspense boundaries. */
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document === "undefined" ? "dark" : readDocumentTheme()
  );

  useEffect(() => {
    applyTheme(readDocumentTheme());
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = readDocumentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
