import React from "react";
import PropTypes from "prop-types";
import AppsIcon from "@material-ui/icons/Apps";
import KpiCard from "../dashboard/KpiCard";
import DashboardDetails from "../dashboard/DashboardDetails";

const TotalAppsCard = (props) => {
  const { data, ...rest } = props;

  return (
    <KpiCard
      {...rest}
      title="APPS"
      value={data && data.current_month}
      valueCaption="new this month"
      icon={<AppsIcon />}
      color="secondary"
    >
      <DashboardDetails data={data} />
    </KpiCard>
  );
};

TotalAppsCard.propTypes = {
  className: PropTypes.string,
};

export default TotalAppsCard;
