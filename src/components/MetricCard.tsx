import React from 'react';
interface MetricCardProps {
  label: string;
  value: string;
  color: string;
}
const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  color
}) => {
  return <div className="flex justify-between items-center">
      <div className="text-xs text-gray-400">{label}</div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>;
};
export default MetricCard;