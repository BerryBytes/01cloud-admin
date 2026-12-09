import React, { Component } from 'react'
import MenuIcon from '@material-ui/icons/Menu';
import { AppBar, Toolbar, Avatar, IconButton, Menu, MenuItem, Button, Divider, Tooltip } from '@material-ui/core';
import Brightness4Icon from '@material-ui/icons/Brightness4';
import Brightness7Icon from '@material-ui/icons/Brightness7';
import { useThemeMode } from '../../theme/ThemeModeProvider';
import { useSidebar } from '../../containers/layout/SidebarContext';
import { withStyles } from '@material-ui/core/styles';
import styleConstants from '../../theme/styleConstants'
import { withTranslation } from 'react-i18next';
import { connect } from 'react-redux';
import { logout } from '../login/redux/actions';
import { withRouter } from 'react-router-dom';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import { withAuth0 } from '@auth0/auth0-react';

const useStyles = theme => ({
  appBar: {
    backgroundColor: theme.palette.background.appBar,
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
    boxShadow: 'none',
    borderBottom: `1px dashed ${ theme.palette.divider }`,
    color: theme.palette.text.primary,
    transition: theme.transitions.create([ 'width', 'margin-left' ], { duration: theme.transitions.duration.shorter }),
    [ theme.breakpoints.up('lg') ]: {
      width: `calc(100% - ${ styleConstants.drawerWidth }px)`,
      marginLeft: styleConstants.drawerWidth,
    },
  },
  appBarCollapsed: {
    [ theme.breakpoints.up('lg') ]: {
      width: `calc(100% - ${ styleConstants.drawerMiniWidth }px)`,
      marginLeft: styleConstants.drawerMiniWidth,
    },
  },
  menuButton: {
    marginRight: theme.spacing(2),
    [ theme.breakpoints.up('lg') ]: {
      display: 'none',
    }
  },
  toolbar: theme.mixins.toolbar,
  grow: {
    flexGrow: 1
  },
  divider: {
    margin: theme.spacing(1.5, 1),
  },
  userButton: {
    color: theme.palette.text.primary,
    height: 48,
    textTransform: 'none',
    fontWeight: 600,
    padding: theme.spacing(0, 2),
    borderRadius: 8,
    '&:hover': {
      backgroundColor: theme.palette.background.hover,
    },
  },
  avatar: {
    width: 36,
    height: 36,
    border: `2px solid ${ theme.palette.background.paper }`,
    boxShadow: `0 0 0 1px ${ theme.palette.divider }`,
  },
});

export class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      anchorEl: null,
    };
  }

  componentDidMount() {}

  handleMenuClick = (event) => {
    this.setState({ anchorEl: event.currentTarget });
  };
  handleMenuClose = () => {
    this.setState({ anchorEl: null });
  };

  handleLogoutClick = () => {
    this.handleMenuClose();
    const logOutCallBack=()=>{
      localStorage.removeItem('X-Custom-Auth');
   
      this.props.history.push("/")
    }
    this.props.logout(logOutCallBack);
    window?.config?.REACT_APP_AUTH0_MODE.toLowerCase()!=="legacy" && this.props.auth0.logout()
  
  };

  render() {
    const { classes, drawerToggle, userDetails, sidebarCollapsed, themeMode, onToggleThemeMode } = this.props;
    const isDark = themeMode === 'dark';
    return (
      <div className={classes.grow} data-test="main-container">
        <AppBar
          position="fixed"
          elevation={0}
          color="transparent"
          className={`${classes.appBar} ${sidebarCollapsed ? classes.appBarCollapsed : ''}`}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              data-test="icon-button"
              onClick={drawerToggle}
              className={classes.menuButton}
            >
              <MenuIcon />
            </IconButton>
            <div className={classes.grow} />
            {onToggleThemeMode && (
              <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
                <IconButton
                  color="inherit"
                  onClick={onToggleThemeMode}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  data-test="theme-toggle"
                >
                  {isDark ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
              </Tooltip>
            )}
            <Divider orientation="vertical" flexItem className={classes.divider} />
            <Button
              className={classes.userButton}
              disableElevation
              disableFocusRipple
              disableTouchRipple
              data-test="user-button"
              aria-controls="simple-menu"
              aria-haspopup="true"
              onClick={(e) => this.handleMenuClick(e)}
            >
              {userDetails
                ? userDetails.first_name + " " + userDetails.last_name
                : ""}{" "}
              <ExpandMoreIcon />
            </Button>
            <Menu
              id="simple-menu"
              anchorEl={this.state.anchorEl}
              open={Boolean(this.state.anchorEl)}
              data-test="menu"
              onClose={() => this.handleMenuClose()}
              getContentAnchorEl={null}
              anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
              transformOrigin={{ vertical: "top", horizontal: "center" }}
            >
              <MenuItem
                data-test="item2"
                onClick={() => this.handleLogoutClick()}
              >
                Logout
              </MenuItem>
            </Menu>
            <Avatar data-test="avatar" className={classes.avatar} src="./Images/profile_image.png" />
          </Toolbar>
        </AppBar>
      </div>
    );
  }
}

// Passes the theme mode and sidebar state from their providers to the class component.
function withLayout(WrappedComponent) {
  return function LayoutConsumer(props) {
    const { mode, toggleMode } = useThemeMode();
    const { collapsed } = useSidebar();
    return (
      <WrappedComponent
        {...props}
        themeMode={mode}
        onToggleThemeMode={toggleMode}
        sidebarCollapsed={collapsed}
      />
    );
  };
}

const mapStateToProps = state => ({
    userDetails : state.AuthReducer.user
})

const mapDispatchtoProps = dispatch => {
  return {
    logout : (cd) => dispatch(logout(cd)),
  }
}

export default withRouter(connect(
  mapStateToProps,
  mapDispatchtoProps
)(withLayout(withStyles(useStyles)(withTranslation()(withAuth0( Header))))))