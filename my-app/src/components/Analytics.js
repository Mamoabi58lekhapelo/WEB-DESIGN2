import React from "react";
import StockChart from "./StockChart";
import "./Analytics.css";

const Analytics = ({ books }) => {
  return (
    <div className="page">
      <h1>Analytics</h1>
      <div className="chart-container">
        <StockChart books={books} />
      </div>
    </div>
  );
};

export default Analytics;
