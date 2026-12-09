import React from "react";
import { shallow } from "enzyme";
import { Tooltip } from "@material-ui/core";
import { SidebarNav, NAV_SECTIONS } from "./SidebarNav";
import { findByTestAttr } from "../../../helpers/utils";
import paths from "../../../constants/paths";

// Every route the menu linked to before the redesign, top-level then nested.
const EXPECTED_TOP_LEVEL = [
  ["Dashboard", paths.DASHBOARD],
  ["User", "#"],
  ["Organizations", "#"],
  ["Subscription", "#"],
  ["Resources", paths.RESOURCES],
  ["Plugin", paths.PLUGIN],
  ["Cluster", "#"],
  ["Tickets", paths.SUPPORT],
  ["LoadBalancers", paths.LOADBALANCERS],
  ["Billing", "#"],
  ["Settings", paths.SETTINGS],
];

const EXPECTED_SUB_LINKS = [
  paths.USERS, paths.INVITATIONS, paths.ORGANIZATIONLIST, paths.SUBSCRIPTION, paths.ORG_SUBSCRIPTION,
  paths.CLUSTER, paths.REGISTRIES, paths.DNS, paths.OPERATORS,
  paths.BILLING, paths.DEDUCTIONS, paths.GATEWAY, paths.INVOICE, paths.PAYMENT,
];

const setUp = (props = {}) =>
  shallow(<SidebarNav classes={{}} updateNav={jest.fn()} history={{ push: jest.fn() }} {...props} />);

describe("SidebarNav layout", () => {
  it("keeps all 11 menu items in the same order with the same links", () => {
    const component = setUp();
    const items = findByTestAttr(component, "sidebarnav-item");
    expect(items).toHaveLength(EXPECTED_TOP_LEVEL.length);
    items.forEach((item, i) => {
      const [text, link] = EXPECTED_TOP_LEVEL[i];
      expect(findByTestAttr(item, "sidebarnav-item-link-text").text()).toBe(text);
      expect(findByTestAttr(item, "sidebarnav-item-link").props().to).toBe(link);
    });
  });

  it("keeps every nested route reachable", () => {
    const component = setUp();
    const subLinks = component.state().navLinks.flatMap((nav) => (nav.subNavs || []).map((sub) => sub.toLink));
    expect(subLinks).toEqual(EXPECTED_SUB_LINKS);
  });

  it("renders one section heading per group", () => {
    const component = setUp();
    const headings = findByTestAttr(component, "sidebarnav-section");
    expect(headings.map((h) => h.children().text())).toEqual(Object.values(NAV_SECTIONS));
  });

  it("hides labels and headings and shows tooltips when collapsed, keeping the links", () => {
    const component = setUp({ collapsed: true });
    expect(findByTestAttr(component, "sidebarnav-section")).toHaveLength(0);
    expect(findByTestAttr(component, "sidebarnav-item-link-text")).toHaveLength(0);
    expect(findByTestAttr(component, "sidebarnav-item")).toHaveLength(EXPECTED_TOP_LEVEL.length);
    const titles = component.find(Tooltip).map((t) => t.props().title);
    expect(titles).toEqual(expect.arrayContaining(EXPECTED_TOP_LEVEL.map(([text]) => text)));
  });

  it("marks the active route for assistive technology", () => {
    const component = setUp();
    const first = findByTestAttr(component, "sidebarnav-item").at(0);
    expect(findByTestAttr(first, "sidebarnav-item-link").props()["aria-current"]).toBe("page");
  });
});
