import React from 'react';
import BarLineChart from './charts/BarLineChart';
import MetricCard from './MetricCard';
import LineChart from './charts/LineChart';
const Dashboard = () => {
  // Mock data for charts
  const loadTimeData = Array.from({
    length: 30
  }, (_, i) => ({
    time: i * 0.5,
    value: Math.max(5, 70 - i * 2.5 + Math.random() * 5),
    rate: 20 + Math.min(60, i * 2.5) + Math.random() * 5
  }));
  const renderTimeData = Array.from({
    length: 30
  }, (_, i) => ({
    time: i * 0.2,
    value: i < 15 ? 30 + i * 1.5 + Math.random() * 8 : 30 - (i - 15) * 2 + Math.random() * 8,
    rate: 40 - Math.abs(i - 15) * 1.5 + Math.random() * 3
  }));
  const pageViewsData = Array.from({
    length: 100
  }, (_, i) => ({
    time: i,
    value: 25 + 15 * Math.sin(i / 10) + Math.random() * 5
  }));
  const sessionData = Array.from({
    length: 100
  }, (_, i) => ({
    time: i,
    value: 30 - 10 * Math.sin(i / 15) + Math.random() * 3
  }));
  const pvpData = Array.from({
    length: 100
  }, (_, i) => ({
    time: i,
    value: 2.5 + Math.sin(i / 8) * 0.5 + Math.random() * 0.3
  }));
  return <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <h1 className="text-lg font-bold mr-2">USERS: LAST</h1>
          <h1 className="text-lg font-bold mr-2">7 DAYS</h1>
          <h1 className="text-lg font-bold">USING</h1>
          <h1 className="text-lg font-bold ml-2">MEDIAN</h1>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="flex space-x-3">
          <div className="w-6 h-6 border border-gray-500 rounded flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="w-6 h-6 border border-gray-500 rounded flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="w-6 h-6 border border-gray-500 rounded flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-800 rounded-md p-4">
          <div className="flex justify-between mb-2">
            <h2 className="text-sm text-gray-400">LOAD TIME VS BOUNCE RATE</h2>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-1">
                i
              </div>
              <span className="text-xs text-gray-400">OPTIONS</span>
            </div>
          </div>
          <div className="h-64">
            <BarLineChart data={loadTimeData} barKey="value" lineKey="rate" barColor="#0ea5e9" lineColor="#ec4899" xAxisLabel="Page Load (LUX)" medianLabel="Median Page Load (LUX): 2.05s" bounceRate={57.1} />
          </div>
        </div>
        <div className="bg-gray-800 rounded-md p-4">
          <div className="flex justify-between mb-2">
            <h2 className="text-sm text-gray-400">
              START RENDER VS BOUNCE RATE
            </h2>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-1">
                i
              </div>
              <span className="text-xs text-gray-400">OPTIONS</span>
            </div>
          </div>
          <div className="h-64">
            <BarLineChart data={renderTimeData} barKey="value" lineKey="rate" barColor="#0ea5e9" lineColor="#ec4899" xAxisLabel="Start Render (LUX)" medianLabel="Median Start Render (LUX): 1.03s" bounceRate={null} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
        <div className="bg-gray-800 rounded-md p-4 col-span-1">
          <div className="flex justify-between mb-2">
            <h2 className="text-sm text-gray-400">PAGE VIEWS VS ONLOAD</h2>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-1">
                i
              </div>
              <span className="text-xs text-gray-400">OPTIONS</span>
            </div>
          </div>
          <div className="space-y-4">
            <MetricCard label="Page Load (LUX)" value="0.7s" color="text-blue-400" />
            <MetricCard label="Page Views (LUX)" value="2.7Mpvs" color="text-purple-400" />
            <MetricCard label="Bounce Rate (LUX)" value="40.6%" color="text-pink-400" />
          </div>
          <div className="h-32 mt-4">
            <LineChart data={pageViewsData} color="#3b82f6" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-md p-4 col-span-1">
          <div className="flex justify-between mb-2">
            <h2 className="text-sm text-gray-400">SESSIONS</h2>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-gray-700 flex items-center justify-center text-xs mr-1">
                i
              </div>
              <span className="text-xs text-gray-400">OPTIONS</span>
            </div>
          </div>
          <div className="space-y-4">
            <MetricCard label="Sessions (LUX)" value="479K" color="text-cyan-400" />
            <MetricCard label="Session Length (LUX)" value="17min" color="text-gray-300" />
            <MetricCard label="PVs Per Session (LUX)" value="2pvs" color="text-green-400" />
          </div>
          <div className="h-32 mt-4">
            <LineChart data={sessionData} color="#06b6d4" />
          </div>
        </div>
      </div>
    </div>;
};
export default Dashboard;