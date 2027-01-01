import React from 'react';
import { mount } from 'enzyme';
import { act } from 'react-dom/test-utils';
import { MemoryRouter } from 'react-router-dom';

import PrivateRoute from './PrivateRoute';
import { SidebarProvider, useSidebar, SIDEBAR_COLLAPSED_STORAGE_KEY } from './layout/SidebarContext';

jest.mock('react-redux', () => ({ useSelector: () => true }));
jest.mock('../pages/header/Header', () => () => null);
jest.mock('../pages/sidebar', () => () => null);
jest.mock('../pages/header/Breadcrumb', () => () => null);

const Page = () => <div data-test="page" />;

let toggle;
const CaptureToggle = () => {
  toggle = useSidebar().toggleCollapsed;
  return null;
};

describe('PrivateRoute layout offset', () => {
  beforeEach(() => window.localStorage.removeItem(SIDEBAR_COLLAPSED_STORAGE_KEY));

  it('switches the content offset class when the sidebar collapses', () => {
    const wrapper = mount(
      <SidebarProvider>
        <CaptureToggle />
        <MemoryRouter initialEntries={['/dashboard']}>
          <PrivateRoute path="/dashboard" component={Page} />
        </MemoryRouter>
      </SidebarProvider>
    );
    const contentClass = () => wrapper.find('[data-test="page"]').getDOMNode().parentElement.className;

    const expanded = contentClass();
    act(() => toggle());
    wrapper.update();
    const collapsed = contentClass();

    expect(collapsed).not.toEqual(expanded);
    act(() => toggle());
    wrapper.update();
    expect(contentClass()).toEqual(expanded);
  });
});
