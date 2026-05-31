import React from "react";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function TreeChart({ data }) {
  const districtTotals = {};

  data.forEach((item) => {
    districtTotals[item.district] =
      (districtTotals[item.district] || 0) + item.trees;
  });

  const chartData = {
    labels: Object.keys(districtTotals),
    datasets: [
      {
        label: "Trees Planted",
        data: Object.values(districtTotals)
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      },
      title: {
        display: true,
        text: "Trees Planted Per District"
      }
    }
  };

  return <Bar data={chartData} options={options} />;
}

export default TreeChart;