import React from "react";
import clsx from "clsx";
import PropTypes from "prop-types";
import { makeStyles, alpha } from "@material-ui/core/styles";
import { Card, CardContent, Typography } from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
  root: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
  },
  content: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    padding: theme.spacing(3),
    "&:last-child": {
      paddingBottom: theme.spacing(3),
    },
  },
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: theme.spacing(2),
  },
  title: {
    color: theme.palette.text.secondary,
  },
  valueRow: {
    display: "flex",
    alignItems: "baseline",
    gap: theme.spacing(1),
    marginTop: theme.spacing(1),
  },
  value: {
    fontSize: 32,
    lineHeight: "40px",
    fontWeight: 700,
    color: theme.palette.text.primary,
  },
  valueCaption: {
    color: theme.palette.text.secondary,
  },
  iconTile: ({ color }) => {
    const main = (theme.palette[color] || theme.palette.primary).main;
    return {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      width: 48,
      height: 48,
      borderRadius: 12,
      color: main,
      backgroundColor: alpha(main, theme.palette.type === "dark" ? 0.24 : 0.12),
      "& svg": {
        width: 28,
        height: 28,
      },
    };
  },
  body: {
    marginTop: "auto",
  },
}));

// Shared layout for the dashboard's metric cards: title, headline value,
// tinted icon tile, then card-specific details (trend, totals).
function KpiCard({ title, value, valueCaption, icon, color = "primary", className, children, ...rest }) {
  const classes = useStyles({ color });
  return (
    <Card {...rest} className={clsx(classes.root, className)}>
      <CardContent className={classes.content}>
        <div className={classes.header}>
          <div>
            <Typography variant="overline" className={classes.title} data-test="kpi-title">
              {title}
            </Typography>
            <div className={classes.valueRow}>
              <Typography component="span" className={classes.value} data-test="kpi-value">
                {value ?? "–"}
              </Typography>
              {valueCaption && (
                <Typography component="span" variant="body2" className={classes.valueCaption}>
                  {valueCaption}
                </Typography>
              )}
            </div>
          </div>
          <div className={classes.iconTile} aria-hidden="true">
            {icon}
          </div>
        </div>
        {children && <div className={classes.body}>{children}</div>}
      </CardContent>
    </Card>
  );
}

KpiCard.propTypes = {
  title: PropTypes.node.isRequired,
  value: PropTypes.node,
  valueCaption: PropTypes.node,
  icon: PropTypes.node,
  color: PropTypes.oneOf(["primary", "secondary", "success", "warning", "error", "info"]),
  className: PropTypes.string,
  children: PropTypes.node,
};

export default KpiCard;
