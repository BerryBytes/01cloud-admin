import React from "react";
import PropTypes from "prop-types";
import EcoIcon from "@material-ui/icons/Eco";
import KpiCard from "../dashboard/KpiCard";
import DashboardDetails from "../dashboard/DashboardDetails";

const TotalEnvironmentsCard = (props) => {
  const { data, ...rest } = props;

  return (
    <KpiCard
      {...rest}
      title="ENVIRONMENTS"
      value={data && data.current_month}
      valueCaption="new this month"
      icon={<EcoIcon />}
      color="success"
    >
      <DashboardDetails data={data} />
    </KpiCard>
  );
};

TotalEnvironmentsCard.propTypes = {
  className: PropTypes.string,
};

export default TotalEnvironmentsCard;
