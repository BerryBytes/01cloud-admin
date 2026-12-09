import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';

const useStyles = makeStyles((theme) => ({
  primaryButton: {
    background:theme.palette.primary.main,
    border: 0,
    borderRadius: 3,
    color: theme.palette.primary.contrastText,
    height: 38,
    minWidth : '180px',
    maxWidth: '100%',
    '&:hover': {
      background: theme.palette.primary.main,
      opacity:0.9
    }
  },
  dangerButton: {
    background:theme.palette.error.main,
    border: 0,
    minWidth : '180px',
    maxWidth: '100%',
    borderRadius: 3,
    color: theme.palette.error.contrastText,
    height: 38,
    width : '6rem',
    '&:hover': {
      background: theme.palette.error.main,
      opacity:0.9
    }
  },
}));

export function CustomButton({ label, type = 'primary', customClass = "", ...rest }) {
  const classes = useStyles();
  return <Button data-test="main-container" className={`${customClass ? customClass : ""} ${type === 'danger' ? classes.dangerButton : classes.primaryButton}`} {...rest}>{label}</Button>;
}

export default CustomButton