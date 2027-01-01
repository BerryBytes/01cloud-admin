import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CssBaseline } from '@material-ui/core';
import { ThemeProvider } from '@material-ui/core/styles';

import { createAppTheme } from './index';
import { THEME_MODES } from './palette';

export const THEME_MODE_STORAGE_KEY = '01cloud-admin:theme-mode';

// Without a provider there is nothing to toggle, so toggleMode is undefined
// and the header hides its theme button.
const ThemeModeContext = createContext({ mode: 'light', toggleMode: undefined, setMode: () => {} });

function readStoredMode() {
  try {
    const stored = window.localStorage.getItem(THEME_MODE_STORAGE_KEY);
    return THEME_MODES.includes(stored) ? stored : null;
  } catch (error) {
    // Storage can be unavailable (privacy mode, blocked cookies).
    return null;
  }
}

function systemMode() {
  if (typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getInitialMode() {
  return readStoredMode() || systemMode();
}

export function ThemeModeProvider({ children }) {
  const [mode, setModeState] = useState(getInitialMode);

  const setMode = useCallback((next) => {
    if (!THEME_MODES.includes(next)) {
      return;
    }
    setModeState(next);
    try {
      window.localStorage.setItem(THEME_MODE_STORAGE_KEY, next);
    } catch (error) {
      // Keep the choice for this session only.
    }
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === 'dark' ? 'light' : 'dark');
  }, [mode, setMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const theme = useMemo(() => createAppTheme(mode), [mode]);
  const value = useMemo(() => ({ mode, toggleMode, setMode }), [mode, toggleMode, setMode]);

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  return useContext(ThemeModeContext);
}
