import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";

export default function ForecastChart({ daily }) {
  const data = daily.map(d => ({
    day: new Date(d.date).toLocaleDateString("en-GB", { weekday: "short" }),
    min: d.min,
    max: d.max,
  }));

  return (
    <div className="panel">
      <h3 style={{ marginTop: 0 }}>Forecast (5 days)</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="min" />
          <Line type="monotone" dataKey="max" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}