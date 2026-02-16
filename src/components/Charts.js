// components/Charts/HealthMetricsChart.js
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const HealthMetricsChart = ({ title, data, metrics }) => {
  const chartData = {
    labels: data.map(item => item.date),
    datasets: metrics.map((metric, index) => ({
      label: metric.toUpperCase(),
      data: data.map(item => item[metric]),
      borderColor: index === 0 ? '#FF6B6B' : '#4ECDC4',
      backgroundColor: index === 0 ? 'rgba(255, 107, 107, 0.1)' : 'rgba(78, 205, 196, 0.1)',
      tension: 0.4,
      fill: true
    }))
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 16
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(0,0,0,0.05)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
    </div>
  );
};

export default HealthMetricsChart;