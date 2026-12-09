import React, { memo } from 'react'
import { Route, Redirect } from 'react-router-dom'
import Header from '../pages/header/Header'
import SideBar from '../pages/sidebar'
import Breadcrumb from '../pages/header/Breadcrumb'
import { makeStyles } from '@material-ui/core/styles';
import { hasValidSessionSelector } from '../pages/login/redux/selectors';
import { useSelector } from 'react-redux'
import paths from '../constants/paths';
import { useSidebar, sidebarWidth } from './layout/SidebarContext';

// Static classes for each sidebar state: JSS function rules do not
// reliably update nested media queries when their props change.
const useStyles = makeStyles(theme => {
  const offsetTransition = theme.transitions.create('margin-left', { duration: theme.transitions.duration.shorter });
  return {
    toolbar: theme.mixins.toolbar,
    content: {
      padding: theme.spacing(3),
      transition: offsetTransition,
      [ theme.breakpoints.up('md') ]: {
        padding: theme.spacing(3, 5, 5),
      },
    },
    breadcrumb: {
      padding: theme.spacing(2, 3, 0),
      transition: offsetTransition,
      [ theme.breakpoints.up('md') ]: {
        padding: theme.spacing(2, 5, 0),
      },
    },
    offsetExpanded: {
      [ theme.breakpoints.up('lg') ]: {
        marginLeft: sidebarWidth(false),
      },
    },
    offsetCollapsed: {
      [ theme.breakpoints.up('lg') ]: {
        marginLeft: sidebarWidth(true),
      },
    },
  };
});

const PrivateRoute = ({ component: Component, ...rest }) => {
  const { collapsed } = useSidebar();
  const classes = useStyles();
  const offset = collapsed ? classes.offsetCollapsed : classes.offsetExpanded;
  const [ mobileOpen, setMobileOpen ] = React.useState(false);
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };
  const hasValidSession = useSelector(hasValidSessionSelector);

  return (
      <Route
      { ...rest }
      render={ props =>
        hasValidSession ? (
            <>
                <Header drawerToggle = { handleDrawerToggle }/>
                {/* The app bar is fixed; offset content by its height so the
                    breadcrumb is not hidden behind it. */}
                <div className={ classes.toolbar } />
                <div className={ `${classes.breadcrumb} ${offset}` }>
                  <Breadcrumb />
                </div>
                <SideBar drawerToggle = { handleDrawerToggle } mobileOpen = { mobileOpen }/>
                <div className={ `${classes.content} ${offset}` }>
                    <Component { ...props } />
                </div>
            </>
        ) : (
            <Redirect
            to={ {
              pathname: paths.DEFAULT,
              state: { from: props.location },
            } }
            />
        )
      }
      />
  )
}

export default memo(PrivateRoute)
