import React, { Component } from "react";
import { Link as RouterLink } from "react-router-dom";
import Drawer from "@material-ui/core/Drawer";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import ChevronLeftIcon from "@material-ui/icons/ChevronLeft";
import ChevronRightIcon from "@material-ui/icons/ChevronRight";
import SidebarNav from "./sidebarnav/SidebarNav";
import { withStyles, withTheme } from "@material-ui/core/styles";
import Hidden from "@material-ui/core/Hidden";
import styleConstants from "../../theme/styleConstants";
import { useSidebar } from "../../containers/layout/SidebarContext";

import { compose } from "redux";
import paths from "../../constants/paths";

/* istanbul ignore next */
const useStyles = (theme) => ({
  flex: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100%",
  },
  flexItem: {
    flexGrow: 1,
    paddingBottom: theme.spacing(2),
  },
  drawer: {
    [theme.breakpoints.up("lg")]: {
      flexShrink: 0,
    },
  },
  drawerPaper: {
    width: styleConstants.drawerWidth,
    overflowX: "hidden",
    background: theme.palette.background.sidebar,
    borderRight: `1px dashed ${theme.palette.divider}`,
    transition: theme.transitions.create("width", { duration: theme.transitions.duration.shorter }),
    scrollbarWidth: "thin",
    scrollbarColor: `${theme.palette.background.neutral} transparent`,
    "&::-webkit-scrollbar": {
      width: "0.4em",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: theme.palette.background.neutral,
      borderRadius: 6,
    },
  },
  drawerPaperCollapsed: {
    width: styleConstants.drawerMiniWidth,
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: styleConstants.appBarHeight,
    margin: theme.spacing(1, 0, 2),
  },
  navLogo: {
    height: 36,
    maxWidth: "80%",
    objectFit: "contain",
  },
  navLogoCollapsed: {
    height: 22,
  },
  collapseRow: {
    display: "flex",
    justifyContent: "center",
    padding: theme.spacing(1),
    borderTop: `1px dashed ${theme.palette.divider}`,
  },
});

export class SideBar extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  renderDrawer(collapsed) {
    const { classes, theme } = this.props;
    const logo = theme?.palette?.type === "dark" ? "/images/logos/logo-white.svg" : "/images/logos/logo-blue.svg";
    return (
      <div className={classes.flex} data-test="drawer-container">
        <RouterLink to={paths.DASHBOARD} className={classes.logoContainer}>
          <img
            alt="01 Cloud"
            className={`${classes.navLogo} ${collapsed ? classes.navLogoCollapsed : ""}`}
            src={logo}
          />
        </RouterLink>
        <div className={classes.flexItem}>
          <SidebarNav collapsed={collapsed} />
        </div>
      </div>
    );
  }

  render() {
    const { classes, mobileOpen, drawerToggle, collapsed = false, toggleCollapsed } = this.props;

    return (
      <div className={classes.drawer} data-test="sidebar-container">
        <Hidden lgUp implementation="css">
          <Drawer
            variant="temporary"
            anchor="left"
            open={mobileOpen}
            onClose={drawerToggle}
            classes={{
              paper: classes.drawerPaper,
            }}
            ModalProps={{
              keepMounted: true,
            }}
          >
            {this.renderDrawer(false)}
          </Drawer>
        </Hidden>
        <Hidden mdDown implementation="css">
          <Drawer
            classes={{
              paper: `${classes.drawerPaper} ${collapsed ? classes.drawerPaperCollapsed : ""}`,
            }}
            variant="permanent"
            open
          >
            {this.renderDrawer(collapsed)}
            {toggleCollapsed && (
              <div className={classes.collapseRow}>
                <Tooltip title={collapsed ? "Expand menu" : "Collapse menu"} placement="right">
                  <IconButton
                    size="small"
                    onClick={toggleCollapsed}
                    aria-label={collapsed ? "Expand menu" : "Collapse menu"}
                    data-test="sidebar-collapse-toggle"
                  >
                    {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                  </IconButton>
                </Tooltip>
              </div>
            )}
          </Drawer>
        </Hidden>
      </div>
    );
  }
}

// Passes the desktop collapse state from SidebarProvider to the class component.
function withSidebar(WrappedComponent) {
  return function SidebarConsumer(props) {
    const { collapsed, toggleCollapsed } = useSidebar();
    return <WrappedComponent {...props} collapsed={collapsed} toggleCollapsed={toggleCollapsed} />;
  };
}

export default withSidebar(compose(withStyles)(useStyles)(withTheme(SideBar)));
