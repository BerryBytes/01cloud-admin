import React from 'react';
import ArrowUpwardIcon from "@material-ui/icons/ArrowUpward";
import ArrowDownwardIcon from "@material-ui/icons/ArrowDownward";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import { makeStyles, alpha } from "@material-ui/core/styles";
import { Typography } from '@material-ui/core';

const pill = (theme, color) => ({
  color: color,
  backgroundColor: alpha(color, theme.palette.type === "dark" ? 0.24 : 0.12),
});

const useStyles = makeStyles((theme) => ({
  trend: {
    marginTop: theme.spacing(2),
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
  },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 2,
    padding: theme.spacing(0.25, 1),
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 600,
    lineHeight: "20px",
    "& svg": {
      fontSize: 16,
    },
  },
  growth: pill(theme, theme.palette.success.main),
  fall: pill(theme, theme.palette.error.main),
  equal: pill(theme, theme.palette.info.main),
  caption: {
    color: theme.palette.text.secondary,
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: theme.spacing(2),
    paddingTop: theme.spacing(1.5),
    borderTop: `1px dashed ${theme.palette.divider}`,
  },
  footerLabel: {
    color: theme.palette.text.secondary,
  },
  footerValue: {
    fontWeight: 700,
  },
}));

function DashboardDetails(props) {
  const { data } = props;
  const classes = useStyles();
  const equal = data && data.current_month === data.last_month;
  const growth = data && data.current_month > data.last_month;
  const trendClass = equal ? classes.equal : growth ? classes.growth : classes.fall;
  const TrendIcon = equal ? ArrowForwardIcon : growth ? ArrowUpwardIcon : ArrowDownwardIcon;

  return (
    <>
      <div className={classes.trend}>
        <span className={`${classes.pill} ${trendClass}`} data-test="kpi-trend">
          <TrendIcon />
          {Math.abs(data && data.current_month - data.last_month)}
        </span>
        <Typography className={classes.caption} variant="caption">
          vs previous month
        </Typography>
      </div>
      <div className={classes.footer}>
        <Typography variant="body2" className={classes.footerLabel}>Total</Typography>
        <Typography variant="subtitle1" className={classes.footerValue} data-test="kpi-total">
          {data && data.total}
        </Typography>
      </div>
    </>
  )
}

export default DashboardDetails
