'use client';

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';

const data = [
  { name: 'Jan', listings: 10, sales: 2 },
  { name: 'Feb', listings: 15, sales: 4 },
  { name: 'Mar', listings: 12, sales: 3 },
  { name: 'Apr', listings: 20, sales: 8 },
  { name: 'May', listings: 18, sales: 7 },
  { name: 'Jun', listings: 25, sales: 10 },
  { name: 'Jul', listings: 22, sales: 9 },
  { name: 'Aug', listings: 30, sales: 12 },
  { name: 'Sep', listings: 28, sales: 11 },
  { name: 'Oct', listings: 35, sales: 15 },
  { name: 'Nov', listings: 32, sales: 14 },
  { name: 'Dec', listings: 40, sales: 18 },
];

export function OverviewChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--background))',
            borderColor: 'hsl(var(--border))',
          }}
        />
        <Legend />
        <Bar dataKey="listings" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="sales" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
