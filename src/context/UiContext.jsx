import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const UI_KEY = 'ndmc_ui_style';
const THEME_KEY = 'ndmc_theme';

export const UI_STYLES = [
  { id: 'classic', label: 'Classic UI' },
  { id: 'cartoon', label: 'Fun UI' },
  { id: 'peacock', label: 'Peacock UI' },
];

const read = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } };

function initialUi() {
  const v = read(UI_KEY);
  return v === 'cartoon' || v === 'peacock' ? v : 'classic';
}
function initialTheme() {
  const t = read(THEME_KEY);
  if (t === 'dark' || t === 'light') return t;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const UiContext = createContext(null);

export function UiProvider({ children }) {
  const [ui, setUiState] = useState(initialUi);
  const [theme, setTheme] = useState(initialTheme);
  const pending = useRef(false);

  // Mirror the choice on <html> so the original CSS (data-theme / data-ui-style) keeps working.
  useEffect(() => {
    const root = document.documentElement;
    if (ui === 'peacock') {
      root.removeAttribute('data-theme');
      root.removeAttribute('data-ui-style');
      return;
    }
    root.setAttribute('data-theme', theme);
    if (ui === 'cartoon') root.setAttribute('data-ui-style', 'cartoon');
    else root.removeAttribute('data-ui-style');
  }, [ui, theme]);

  // Switch interface instantly (no transition animation).
  const setUi = useCallback((next) => {
    setUiState(next);
    write(UI_KEY, next);
  }, []);

  // Light/dark switch with the same sunrise/moonrise reveal as the original pages.
  const toggleTheme = useCallback(() => {
    if (pending.current) return;
    pending.current = true;
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    const apply = () => {
      setTheme(next);
      write(THEME_KEY, next);
      pending.current = false;
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const overlay = document.createElement('div');
    overlay.className = `theme-transition theme-transition-${next}`;
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<span class="theme-transition-orb"></span>';
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('is-expanding'));
    window.setTimeout(() => {
      apply();
      overlay.classList.add('is-fading');
      window.setTimeout(() => overlay.remove(), 380);
    }, 900);
  }, []);

  const value = useMemo(() => ({ ui, setUi, theme, toggleTheme }), [ui, setUi, theme, toggleTheme]);
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>');
  return ctx;
}
