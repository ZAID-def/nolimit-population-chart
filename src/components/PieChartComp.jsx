import {
  PieChart, Pie, Cell,
  Tooltip, Legend, ResponsiveContainer
} from "recharts";

const COLORS = ["#4f46e5", "#7c3aed", "#a21caf", "#be185d", "#b91c1c"];

const PieChartComp = ({ data }) => (
  <ResponsiveContainer width="100%" height={350}>
    <PieChart>
      <Pie
        data={data}
        dataKey="population"
        nameKey="year"
        cx="50%"
        cy="50%"
        outerRadius={120}
        label={({ year }) => year}
      >
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip formatter={(v) => v.toLocaleString()} />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
);

export default PieChartComp;