import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

function readInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.getAttribute('data-theme') === 'light'
    ? 'light'
    : 'dark';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>(() => readInitialTheme());

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#090708' : '#fbf9f6');
    }
    try {
      localStorage.setItem('fawabo-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggle = () => {
    const root = document.documentElement;
    root.classList.add('is-theme-switching');
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    window.setTimeout(() => {
      root.classList.remove('is-theme-switching');
    }, 620);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'
      }
      title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
      className="fixed bottom-18 md:bottom-6 left-4 md:left-6 z-40 w-11 h-11 rounded-full orv-nav-shell text-[var(--gold-soft)] hover:text-[var(--light)] hover:scale-105 active:scale-95 transition-transform flex items-center justify-center cursor-pointer"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4" />
      ) : (
        <Moon className="w-4 h-4" />
      )}
    </button>
  );
}
