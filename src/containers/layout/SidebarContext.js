import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import styleConstants from '../../theme/styleConstants';

export const SIDEBAR_COLLAPSED_STORAGE_KEY = '01cloud-admin:sidebar-collapsed';

const SidebarContext = createContext({ collapsed: false, toggleCollapsed: () => {} });

function readCollapsed() {
  try {
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY) === 'true';
  } catch (error) {
    return false;
  }
}

// Holds whether the desktop sidebar is collapsed to icons. The mobile drawer
// always shows the full menu.
export function SidebarProvider({ children }) {
  const [collapsed, setCollapsed] = useState(readCollapsed);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((previous) => {
      const next = !previous;
      try {
        window.localStorage.setItem(SIDEBAR_COLLAPSED_STORAGE_KEY, String(next));
      } catch (error) {
        // Keep the choice for this session only.
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ collapsed, toggleCollapsed }), [collapsed, toggleCollapsed]);
  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar() {
  return useContext(SidebarContext);
}

export function sidebarWidth(collapsed) {
  return collapsed ? styleConstants.drawerMiniWidth : styleConstants.drawerWidth;
}
