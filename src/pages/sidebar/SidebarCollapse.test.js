import React from "react";
import { shallow } from "enzyme";
import { Drawer } from "@material-ui/core";
import { SideBar } from "./Sidebar";
import SidebarNav from "./sidebarnav/SidebarNav";
import { findByTestAttr } from "../../helpers/utils";

const classes = { drawerPaper: "paper", drawerPaperCollapsed: "collapsed" };
const setUp = (props = {}) =>
  shallow(<SideBar classes={classes} drawerToggle={jest.fn()} mobileOpen={false} {...props} />);

describe("Sidebar collapse", () => {
  it("collapses only the permanent drawer", () => {
    const component = setUp({ collapsed: true, toggleCollapsed: jest.fn() });
    const [mobile, permanent] = component.find(Drawer).map((d) => d);
    expect(mobile.props().classes.paper).not.toContain("collapsed");
    expect(permanent.props().classes.paper).toContain("collapsed");
    const navs = component.find(SidebarNav).map((n) => n.props().collapsed);
    expect(navs).toEqual([false, true]);
  });

  it("toggles through the collapse button", () => {
    const toggleCollapsed = jest.fn();
    const button = findByTestAttr(setUp({ toggleCollapsed }), "sidebar-collapse-toggle");
    expect(button).toHaveLength(1);
    button.simulate("click");
    expect(toggleCollapsed).toHaveBeenCalledTimes(1);
  });

  it("uses the logo for the active theme", () => {
    const logo = (type) => setUp({ theme: { palette: { type } } }).find("img").first().props().src;
    expect(logo("light")).toBe("/images/logos/logo-blue.svg");
    expect(logo("dark")).toBe("/images/logos/logo-white.svg");
  });
});
