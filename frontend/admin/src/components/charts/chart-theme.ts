import type { ApexOptions } from "apexcharts";

/**
 * ApexCharts cannot read CSS custom properties, so the token values are
 * mirrored here. Keep in sync with `@theme` in `globals.css`.
 */
export const chartColors = {
  brand: "#6366f1",
  flame: "#f59340",
  grass: "#22c55e",
  grid: "#eef0f4",
  axis: "#9aa3af",
} as const;

const axisLabelStyle = {
  colors: chartColors.axis,
  fontSize: "12px",
  fontFamily: "inherit",
};

/** Chrome shared by every chart on the overview: no toolbar, soft dashed grid. */
export const baseChartOptions: ApexOptions = {
  chart: {
    fontFamily: "inherit",
    toolbar: { show: false },
    zoom: { enabled: false },
    animations: { enabled: true, speed: 500 },
    parentHeightOffset: 0,
  },
  grid: {
    borderColor: chartColors.grid,
    strokeDashArray: 4,
    xaxis: { lines: { show: false } },
    yaxis: { lines: { show: true } },
    padding: { left: 8, right: 8, top: 0, bottom: 0 },
  },
  dataLabels: { enabled: false },
  xaxis: {
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: axisLabelStyle },
    tooltip: { enabled: false },
  },
  yaxis: {
    labels: { style: axisLabelStyle },
  },
  legend: {
    fontFamily: "inherit",
    fontSize: "12px",
    labels: { colors: "#55606f" },
    markers: { size: 5, strokeWidth: 0 },
    itemMargin: { horizontal: 10 },
  },
  tooltip: {
    style: { fontFamily: "inherit", fontSize: "12px" },
  },
};
