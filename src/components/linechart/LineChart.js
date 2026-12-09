import React from "react";
import { LineChart } from "react-chartkick";
import "chart.js";
import { useTheme } from "@material-ui/core/styles";

const LineChartComponent = ({
  data,
  lineColor,
  xtitle = "",
  ytitle = "",
  suffix = "",
}) => {
  const theme = useTheme();
  return (
    <LineChart
      data={data}
      responsive={true}
      colors={[lineColor ?? theme.palette.primary.main]}
      curve={true}
      legend={false}
      dataset={{ paddingLeft: 1000 }}
      xtitle={xtitle}
      ytitle={ytitle}
      suffix={suffix}
      library={{
        color: theme.palette.error.main,
        scales: {
          xAxes: [
            {
              type: "time",
              parser: "string",
              time: {
                unit: "hour",
                displayFormats: {
                  hour: "MMM D - h:mm a",
                  
                },
              },
            },
          ],
          yAxes: [
            {
              ticks: {
                precision: 2,
              },
            },
          ],
        },
      }}
    />
  );
};

export default LineChartComponent