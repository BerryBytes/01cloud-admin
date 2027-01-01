import React from 'react';
import { mount } from 'enzyme';
import { act } from 'react-dom/test-utils';
import { SidebarProvider, useSidebar, sidebarWidth, SIDEBAR_COLLAPSED_STORAGE_KEY } from './SidebarContext';
import styleConstants from '../../theme/styleConstants';

let captured;
function Probe() {
  captured = useSidebar();
  return null;
}

const render = () => mount(<SidebarProvider><Probe /></SidebarProvider>);

describe('SidebarContext', () => {
  beforeEach(() => window.localStorage.clear());

  it('starts expanded when nothing is stored', () => {
    render();
    expect(captured.collapsed).toBe(false);
  });

  it('restores the stored state', () => {
    window.localStorage.setItem(SIDEBAR_COLLAPSED_STORAGE_KEY, 'true');
    render();
    expect(captured.collapsed).toBe(true);
  });

  it('toggles and stores the state', () => {
    render();
    act(() => captured.toggleCollapsed());
    expect(captured.collapsed).toBe(true);
    expect(window.localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY)).toBe('true');
    act(() => captured.toggleCollapsed());
    expect(captured.collapsed).toBe(false);
    expect(window.localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY)).toBe('false');
  });

  it('defaults to expanded outside a provider', () => {
    mount(<Probe />);
    expect(captured.collapsed).toBe(false);
  });

  it('maps the state to the drawer width', () => {
    expect(sidebarWidth(false)).toBe(styleConstants.drawerWidth);
    expect(sidebarWidth(true)).toBe(styleConstants.drawerMiniWidth);
  });
});
