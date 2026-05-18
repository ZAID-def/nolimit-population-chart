import {
  LineChart, Line, XAxis, YAxis,
  Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts";

const LineChartComp = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="year" />
      <YAxis tickFormatter={(v) => `${(v / 1e6).toFixed(0)}M`} />
      <Tooltip formatter={(v) => v.toLocaleString()} />
      <Line type="monotone" dataKey="population" stroke="#4f46e5" strokeWidth={2} dot />
    </LineChart>
  </ResponsiveContainer>
);

export default LineChartComp;