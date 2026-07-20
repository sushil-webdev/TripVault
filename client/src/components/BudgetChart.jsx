import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function BudgetChart({ trips }) {
  const data = {
    labels: trips.map((trip) => trip.title),
    datasets: [
      {
        label: "Budget (₹)",
        data: trips.map((trip) => Number(trip.budget)),
        backgroundColor: "#2563eb",
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
      },
    },
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "15px",
        marginBottom: "30px",
        boxShadow: "0 10px 25px rgba(0,0,0,.1)",
      }}
    >
      <h2>📊 Trip Budget Analysis</h2>

      <Bar data={data} options={options} />
    </div>
  );
}

export default BudgetChart;