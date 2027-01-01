import React from "react";
import PropTypes from "prop-types";
import PowerIcon from "@material-ui/icons/Power";
import KpiCard from "../dashboard/KpiCard";
import DashboardDetails from "../dashboard/DashboardDetails";

const TotalPluginsCard = (props) => {
  const { data, ...rest } = props;

  return (
    <KpiCard
      {...rest}
      title="PLUGINS"
      value={data && data.current_month}
      valueCaption="new this month"
      icon={<PowerIcon />}
      color="info"
    >
      <DashboardDetails data={data} />
    </KpiCard>
  );
};

TotalPluginsCard.propTypes = {
  className: PropTypes.string,
};

export default TotalPluginsCard;
