import React from 'react';
import { mount } from 'enzyme';
import { act } from 'react-dom/test-utils';
import { CssBaseline } from '@material-ui/core';
import { useTheme } from '@material-ui/core/styles';

import { ThemeModeProvider, useThemeMode, THEME_MODE_STORAGE_KEY, getInitialMode } from './ThemeModeProvider';

function mockSystemPrefersDark(prefersDark) {
  window.matchMedia = jest.fn().mockImplementation((query) => ({
    matches: query === '(prefers-color-scheme: dark)' ? prefersDark : false,
    media: query,
    addListener: jest.fn(),
    removeListener: jest.fn(),
  }));
}

let captured;
function Probe() {
  const theme = useTheme();
  const themeMode = useThemeMode();
  captured = { theme, ...themeMode };
  return <button type="button" onClick={themeMode.toggleMode}>toggle</button>;
}

function render() {
  return mount(
    <ThemeModeProvider>
      <Probe />
    </ThemeModeProvider>
  );
}

describe('ThemeModeProvider', () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    window.localStorage.clear();
    captured = undefined;
    mockSystemPrefersDark(false);
  });

  afterAll(() => {
    window.matchMedia = originalMatchMedia;
  });

  it('uses the stored mode before the system preference', () => {
    window.localStorage.setItem(THEME_MODE_STORAGE_KEY, 'dark');
    mockSystemPrefersDark(false);
    render();
    expect(captured.mode).toBe('dark');
    expect(captured.theme.palette.type).toBe('dark');
  });

  it('falls back to the system preference when nothing is stored', () => {
    mockSystemPrefersDark(true);
    render();
    expect(captured.mode).toBe('dark');
  });

  it('defaults to light when the system has no preference API', () => {
    delete window.matchMedia;
    expect(getInitialMode()).toBe('light');
  });

  it('ignores an invalid stored value', () => {
    window.localStorage.setItem(THEME_MODE_STORAGE_KEY, 'purple');
    mockSystemPrefersDark(false);
    render();
    expect(captured.mode).toBe('light');
  });

  it('toggles the mode and stores the choice', () => {
    const wrapper = render();
    expect(captured.mode).toBe('light');
    act(() => {
      wrapper.find('button').simulate('click');
    });
    expect(captured.mode).toBe('dark');
    expect(window.localStorage.getItem(THEME_MODE_STORAGE_KEY)).toBe('dark');
    act(() => {
      wrapper.find('button').simulate('click');
    });
    expect(captured.mode).toBe('light');
    expect(window.localStorage.getItem(THEME_MODE_STORAGE_KEY)).toBe('light');
  });

  it('ignores setMode with an unknown mode', () => {
    render();
    act(() => {
      captured.setMode('sepia');
    });
    expect(captured.mode).toBe('light');
    expect(window.localStorage.getItem(THEME_MODE_STORAGE_KEY)).toBeNull();
  });

  it('renders CssBaseline with the dark background in dark mode', () => {
    window.localStorage.setItem(THEME_MODE_STORAGE_KEY, 'dark');
    const wrapper = render();
    expect(wrapper.find(CssBaseline)).toHaveLength(1);
    const body = captured.theme.overrides.MuiCssBaseline['@global'].body;
    expect(body.backgroundColor).toBe(captured.theme.palette.background.default);
    expect(captured.theme.palette.background.default).toBe('#141A21');
  });

  it('marks the document with the active mode', () => {
    window.localStorage.setItem(THEME_MODE_STORAGE_KEY, 'dark');
    render();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
