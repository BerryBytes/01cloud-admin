import React from 'react';
import { shallow } from 'enzyme';
import { Header } from './Header';
import { findByTestAttr } from '../../helpers/utils';

const setup = (props = {}) => shallow(<Header classes={{}} t={() => {}} {...props} />);

describe('Header theme toggle', () => {
  it('is not rendered without a toggle handler', () => {
    expect(findByTestAttr(setup(), 'theme-toggle')).toHaveLength(0);
  });

  it('calls the toggle handler when clicked', () => {
    const onToggleThemeMode = jest.fn();
    const toggle = findByTestAttr(setup({ onToggleThemeMode, themeMode: 'light' }), 'theme-toggle');
    expect(toggle).toHaveLength(1);
    toggle.simulate('click');
    expect(onToggleThemeMode).toHaveBeenCalledTimes(1);
  });

  it('labels the toggle with the mode it switches to', () => {
    const light = findByTestAttr(setup({ onToggleThemeMode: jest.fn(), themeMode: 'light' }), 'theme-toggle');
    expect(light.props()['aria-label']).toBe('Switch to dark mode');
    const dark = findByTestAttr(setup({ onToggleThemeMode: jest.fn(), themeMode: 'dark' }), 'theme-toggle');
    expect(dark.props()['aria-label']).toBe('Switch to light mode');
  });
});
