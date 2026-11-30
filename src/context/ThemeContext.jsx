import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

// The inline script in index.html sets the `dark` class before first paint
// (saved choice, else OS preference). Read it back here so the state matches
// the page; during prerendering there is no document, so default to dark.
const initialIsDark = () =>
  typeof document === 'undefined' ? true : document.documentElement.classList.contains('dark');

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(initialIsDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // storage unavailable (private mode): theme still works for this visit
    }
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme: () => setIsDark((p) => !p) }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
