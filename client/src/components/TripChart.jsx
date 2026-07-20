import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

function TripChart({ trips }) {
  const data = trips.map((trip) => ({
    name: trip.destination,
    value: 1,
  }));

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#f59e0b",
    "#ef4444",
  ];

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "15px",
      }}
    >
      <h2>🌍 Trip Chart</h2>

      <PieChart width={500} height={350}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default TripChart;