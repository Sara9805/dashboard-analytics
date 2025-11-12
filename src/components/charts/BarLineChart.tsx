import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart, ReferenceLine, Label } from 'recharts';
interface BarLineChartProps {
  data: any[];
  barKey: string;
  lineKey: string;
  barColor: string;
  lineColor: string;
  xAxisLabel: string;
  medianLabel: string;
  bounceRate: number | null;
}
const BarLineChart: React.FC<BarLineChartProps> = ({
  data,
  barKey,
  lineKey,
  barColor,
  lineColor,
  xAxisLabel,
  medianLabel,
  bounceRate
}) => {
  return <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data} margin={{
      top: 20,
      right: 30,
      left: 0,
      bottom: 20
    }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
        <XAxis dataKey="time" stroke="#666" />
        <YAxis yAxisId="left" orientation="left" stroke="#666" />
        <YAxis yAxisId="right" orientation="right" stroke="#666" />
        <Tooltip contentStyle={{
        backgroundColor: '#222',
        border: 'none'
      }} itemStyle={{
        color: '#fff'
      }} />
        <Bar yAxisId="left" dataKey={barKey} fill={barColor} radius={[4, 4, 0, 0]} />
        <Line yAxisId="right" type="monotone" dataKey={lineKey} stroke={lineColor} dot={false} strokeWidth={2} />
        <ReferenceLine x={5} stroke="#666" strokeDasharray="3 3" yAxisId="left">
          <Label value={medianLabel} position="insideTopLeft" fill="#fff" fontSize={12} />
        </ReferenceLine>
        {bounceRate && <Tooltip content={({
        active,
        payload
      }) => {
        if (active && payload && payload.length) {
          return <div className="bg-white text-black p-2 rounded shadow-lg">
                    <p className="text-sm">Bounce Rate</p>
                    <p className="text-lg font-bold">{bounceRate}%</p>
                  </div>;
        }
        return null;
      }} position={{
        x: 200,
        y: 150
      }} active={true} />}
      </ComposedChart>
    </ResponsiveContainer>;
};
export default BarLineChart;