import React from "react";
import PropTypes from "prop-types";
import BubbleChartIcon from "@material-ui/icons/BubbleChart";
import KpiCard from "../dashboard/KpiCard";
import DashboardDetails from "../dashboard/DashboardDetails";

const TotalClustersCard = (props) => {
  const { data, ...rest } = props;

  return (
    <KpiCard
      {...rest}
      title="CLUSTERS"
      value={data && data.current_month}
      valueCaption="new this month"
      icon={<BubbleChartIcon />}
      color="warning"
    >
      <DashboardDetails data={data} />
    </KpiCard>
  );
};

TotalClustersCard.propTypes = {
  className: PropTypes.string,
};

export default TotalClustersCard;
