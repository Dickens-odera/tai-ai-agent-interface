"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  ReferenceLine
} from 'recharts';
import StatsOverview from './overview';

const DashboardChatrOverview = () => {
  // Previous states remain the same...
  
  // Modified candlestick data structure to work with Recharts
  const [candlestickData] = useState([
    { date: '2024-02-01', open: 42000, close: 43500, high: 44000, low: 41800, volume: 1200 },
    { date: '2024-02-02', open: 43500, close: 42800, high: 43800, low: 42500, volume: 1500 },
    { date: '2024-02-03', open: 42800, close: 44200, high: 44500, low: 42600, volume: 1800 },
    { date: '2024-02-04', open: 44200, close: 43800, high: 44400, low: 43500, volume: 1100 },
    { date: '2024-02-05', open: 43800, close: 45000, high: 45200, low: 43600, volume: 1600 }
  ]);

  // Market performance heatmap data
  const [marketHeatmap] = useState([
    { name: 'BTC', '1h': 0.5, '4h': 1.2, '1d': -0.8, '1w': 2.5 },
    { name: 'ETH', '1h': -0.3, '4h': 0.8, '1d': 1.5, '1w': 3.2 },
    { name: 'SOL', '1h': 1.2, '4h': -1.5, '1d': 2.8, '1w': 5.5 },
    { name: 'DOT', '1h': -0.8, '4h': -0.5, '1d': 1.2, '1w': -2.1 },
    { name: 'AVAX', '1h': 0.9, '4h': 2.1, '1d': 3.5, '1w': 8.2 }
  ]);

  // Helper function to get cell background color based on value
  const getCellColor = (value: any) => {
    if (value > 3) return 'bg-green-500 text-white';
    if (value > 1) return 'bg-green-300';
    if (value > 0) return 'bg-green-100';
    if (value < -3) return 'bg-red-500 text-white';
    if (value < -1) return 'bg-red-300';
    return 'bg-red-100';
  };

  // Custom tooltip for price chart
  const PriceTooltip = ({ active, payload, label }: { active: boolean, payload: Array<any>, label: string}) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-2 rounded shadow-lg">
          <p className="font-medium">{data.date}</p>
          <p className="text-gray-600 dark:text-gray-300">Open: ${data.open.toLocaleString()}</p>
          <p className="text-gray-600 dark:text-gray-300">Close: ${data.close.toLocaleString()}</p>
          <p className="text-gray-600 dark:text-gray-300">High: ${data.high.toLocaleString()}</p>
          <p className="text-gray-600 dark:text-gray-300">Low: ${data.low.toLocaleString()}</p>
          <p className="text-gray-600 dark:text-gray-300">Volume: {data.volume.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-full bg-gray-100 dark:bg-gray-900 overflow-scroll scrollbar-hide">
      {/* Previous navigation and stats sections remain the same... */}
      <StatsOverview/>
      {/* New Market Heatmap Section */}
      <div className="p-4 md:p-8">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Market Performance Heatmap</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left">Asset</th>
                  <th className="px-4 py-2 text-right">1H</th>
                  <th className="px-4 py-2 text-right">4H</th>
                  <th className="px-4 py-2 text-right">1D</th>
                  <th className="px-4 py-2 text-right">1W</th>
                </tr>
              </thead>
              <tbody>
                {marketHeatmap.map((asset) => (
                  <tr key={asset.name} className="border-t dark:border-gray-700">
                    <td className="px-4 py-2 font-medium">{asset.name}</td>
                    <td className={`px-4 py-2 text-right ${getCellColor(asset['1h'])}`}>
                      {asset['1h']}%
                    </td>
                    <td className={`px-4 py-2 text-right ${getCellColor(asset['4h'])}`}>
                      {asset['4h']}%
                    </td>
                    <td className={`px-4 py-2 text-right ${getCellColor(asset['1d'])}`}>
                      {asset['1d']}%
                    </td>
                    <td className={`px-4 py-2 text-right ${getCellColor(asset['1w'])}`}>
                      {asset['1w']}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Price Analysis Section with Modified Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>BTC/USD Price Action</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={candlestickData}>
                    <XAxis dataKey="date" />
                    <YAxis domain={['auto', 'auto']} />
                    {/* <Tooltip content={<PriceTooltip />} /> */}
                    <ReferenceLine y={0} stroke="#666" />
                    <Bar
                      dataKey="volume"
                      fill="#8884d8"
                      opacity={0.3}
                    />
                    <Bar
                      dataKey="close"
                      fill="green"
                    />
                    <Line
                      type="monotone"
                      dataKey="high"
                      stroke="#666"
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="low"
                      stroke="#666"
                      dot={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle>ETH/USD Price Action</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={candlestickData.map(d => ({
                    ...d,
                    open: d.open / 20,
                    close: d.close / 20,
                    high: d.high / 20,
                    low: d.low / 20,
                    volume: d.volume
                  }))}>
                    <XAxis dataKey="date" />
                    <YAxis domain={['auto', 'auto']} />
                    {/* <Tooltip content={<PriceTooltip />} /> */}
                    <ReferenceLine y={0} stroke="#666" />
                    <Bar
                      dataKey="volume"
                      fill="#8884d8"
                      opacity={0.3}
                    />
                    <Bar
                      dataKey="close"
                      fill={'green'}
                    />
                    <Line
                      type="monotone"
                      dataKey="high"
                      stroke="#666"
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="low"
                      stroke="#666"
                      dot={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Previous sections remain the same... */}
    </div>
  );
};

export default DashboardChatrOverview;