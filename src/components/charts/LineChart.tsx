import React from 'react';
import { LineChart as RechartsLineChart, Line, ResponsiveContainer } from 'recharts';
interface LineChartProps {
  data: any[];
  color: string;
}
const LineChart: React.FC<LineChartProps> = ({
  data,
  color
}) => {
  return <ResponsiveContainer width="100%" height="100%">
      <RechartsLineChart data={data}>
        <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
      </RechartsLineChart>
    </ResponsiveContainer>;
};
export default LineChart;