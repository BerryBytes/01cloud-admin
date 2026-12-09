import React from "react";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import { Typography } from "@material-ui/core";
import MemoryIcon from "@material-ui/icons/Memory";
import KpiCard from "../dashboard/KpiCard";

const useStyles = makeStyles((theme) => ({
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: theme.spacing(1.5),
    paddingTop: theme.spacing(1.5),
    borderTop: `1px dashed ${theme.palette.divider}`,
  },
  label: {
    color: theme.palette.text.secondary,
  },
  value: {
    fontWeight: 700,
  },
}));

const TotalResourcesCard = (props) => {
  const { data, ...rest } = props;
  const classes = useStyles();

  const resourceRow = (count, label) => (
    <div className={classes.row}>
      <Typography variant="body2" className={classes.label}>{label}</Typography>
      <Typography variant="subtitle1" className={classes.value}>{count}</Typography>
    </div>
  );

  return (
    <KpiCard
      {...rest}
      title="RESOURCES"
      value={data && data.total}
      valueCaption="total"
      icon={<MemoryIcon />}
      color="info"
    >
      {resourceRow(data && data.memory, "Memory")}
      {resourceRow(data && data.core, "Cores")}
    </KpiCard>
  );
};

TotalResourcesCard.propTypes = {
  className: PropTypes.string,
};

export default TotalResourcesCard;
