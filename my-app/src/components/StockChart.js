// components/StockChart.js
import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const StockChart = ({ books }) => {
  const data = {
    labels: books.map((b) => b.title),
    datasets: [
      {
        label: "Quantity",
        data: books.map((b) => b.quantity),
        backgroundColor: "rgba(74, 144, 226, 0.7)",
        borderRadius: 6, // rounded bars
        barThickness: 40, // control thickness
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // chart respects parent container height
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Books Inventory Overview" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1, // useful if quantities are small
        },
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default StockChart;
