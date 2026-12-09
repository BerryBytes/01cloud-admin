import React from "react";
import { LineChart as LineC } from "react-chartkick";
import {
  Card,
  CardHeader,
  CardContent,
  Divider
} from "@material-ui/core";
import { useTheme } from "@material-ui/core/styles";
import { formatDate } from "../../helpers/utils";

// Chart.js 2 options that take axis, grid and legend colours from the theme.
export function chartColors(theme) {
  const text = theme.palette.text.secondary;
  const grid = theme.palette.divider;
  const axis = {
    ticks: { fontColor: text },
    gridLines: { color: grid, zeroLineColor: grid },
    scaleLabel: { fontColor: text },
  };
  return {
    legend: { labels: { fontColor: text } },
    scales: { xAxes: [axis], yAxes: [axis] },
  };
}

const LineChart = ({data}) => {
  const theme = useTheme();
  const revenue_data = {};
  if(data){
    data.forEach((rev) =>{
      const month = `${rev.month}`
      const date = formatDate(month)
      const pay = parseFloat(`${rev.payable}`)
      revenue_data[date]=pay
    })
  }
  return (
    <div>
      <Card>
        <CardHeader
          title="Transaction Graph"
          titleTypographyProps={{ variant: "h5" }}
        />
        <Divider />
        <CardContent>
          <div>
            <LineC
              xtitle="Dates"
              legend={true}
              ytitle="Transaction"
              data={revenue_data}
              prefix="$"
              thousands=","
              round={2}
              zeros={true}
              colors={[theme.palette.primary.main]}
              library={chartColors(theme)}
              messages={{ empty: "No data" }}
              dataset={{ label: "Transaction Per Month", borderCapStyle: "butt" }}
              download={true}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LineChart;
