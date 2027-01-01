import React from "react";
import PropTypes from "prop-types";
import PeopleIcon from "@material-ui/icons/PeopleOutlined";
import KpiCard from "../dashboard/KpiCard";
import DashboardDetails from "../dashboard/DashboardDetails";

const TotalUsersCard = (props) => {
  const { data, ...rest } = props;

  return (
    <KpiCard
      {...rest}
      title="USERS"
      value={data && data.current_month}
      valueCaption="new this month"
      icon={<PeopleIcon />}
      color="primary"
    >
      <DashboardDetails data={data} />
    </KpiCard>
  );
};

TotalUsersCard.propTypes = {
  className: PropTypes.string,
};

export default TotalUsersCard;
