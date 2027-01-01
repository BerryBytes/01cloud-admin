import React from "react";
import PropTypes from "prop-types";
import WebIcon from "@material-ui/icons/Web";
import KpiCard from "../dashboard/KpiCard";
import DashboardDetails from "../dashboard/DashboardDetails";

const TotalProjectsCard = (props) => {
  const { data, ...rest } = props;

  return (
    <KpiCard
      {...rest}
      title="PROJECTS"
      value={data && data.current_month}
      valueCaption="new this month"
      icon={<WebIcon />}
      color="success"
    >
      <DashboardDetails data={data} />
    </KpiCard>
  );
};

TotalProjectsCard.propTypes = {
  className: PropTypes.string,
};

export default TotalProjectsCard;
