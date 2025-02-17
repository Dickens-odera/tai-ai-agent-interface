import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const StatsOverview = () => {
  // Portfolio Data State
  const [portfolioData] = useState([
    { date: 'Jan', value: 32500, btc: 1.2, eth: 15.5 },
    { date: 'Feb', value: 37800, btc: 1.3, eth: 18.2 },
    { date: 'Mar', value: 35200, btc: 1.1, eth: 16.8 },
    { date: 'Apr', value: 39900, btc: 1.4, eth: 20.1 },
    { date: 'May', value: 42100, btc: 1.5, eth: 22.4 }
  ]);

  // Trading Bots State
  const [tradingBots] = useState([
    {
      id: 1,
      name: 'BTC Trend Follower',
      profit: 12.5,
      status: 'active',
      strategy: 'trend_following',
      lastTrade: '2024-02-15T10:30:00Z',
      settings: { timeframe: '4h', leverage: 2 }
    },
    {
      id: 2,
      name: 'ETH Scalper',
      profit: 8.2,
      status: 'active',
      strategy: 'scalping',
      lastTrade: '2024-02-15T11:45:00Z',
      settings: { timeframe: '5m', leverage: 3 }
    },
    {
      id: 3,
      name: 'DeFi Momentum',
      profit: -2.3,
      status: 'paused',
      strategy: 'momentum',
      lastTrade: '2024-02-15T09:15:00Z',
      settings: { timeframe: '1h', leverage: 1 }
    }
  ]);

  // Market Sentiment Data
  const [marketSentiment] = useState({
    overall: 72,
    btc: 68,
    eth: 75,
    trending: ['BTC', 'ETH', 'SOL', 'DOT'],
    signals: [
      { asset: 'BTC', direction: 'buy', confidence: 0.85 },
      { asset: 'ETH', direction: 'buy', confidence: 0.78 },
      { asset: 'SOL', direction: 'sell', confidence: 0.62 }
    ]
  });

  // Risk Metrics
  const [riskMetrics] = useState({
    level: 'Medium',
    score: 65,
    alerts: [
      { type: 'leverage', message: 'High leverage on ETH Scalper', severity: 'warning' },
      { type: 'volatility', message: 'Increased market volatility', severity: 'info' },
      { type: 'exposure', message: 'Large BTC position', severity: 'warning' }
    ],
    exposure: {
      btc: 45,
      eth: 35,
      other: 20
    }
  });

  const [candlestickData] = useState([
    { date: '2024-02-01', open: 42000, close: 43500, high: 44000, low: 41800 },
    { date: '2024-02-02', open: 43500, close: 42800, high: 43800, low: 42500 },
    { date: '2024-02-03', open: 42800, close: 44200, high: 44500, low: 42600 },
    { date: '2024-02-04', open: 44200, close: 43800, high: 44400, low: 43500 },
    { date: '2024-02-05', open: 43800, close: 45000, high: 45200, low: 43600 }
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
  const getCellColor = (value:number) => {
    if (value > 3) return 'bg-green-500 text-white';
    if (value > 1) return 'bg-green-300';
    if (value > 0) return 'bg-green-100';
    if (value < -3) return 'bg-red-500 text-white';
    if (value < -1) return 'bg-red-300';
    return 'bg-red-100';
  };

  // Custom candlestick component
  const CustomCandlestick = ({ x, y, width, height, payload }: { x: number, y:number, width: number, height: number, payload: any}) => {
    const isPositive = payload.close > payload.open;
    const color = isPositive ? '#22c55e' : '#ef4444';
    const bodyHeight = Math.abs(y - height);
    
    return (
      <g>
        {/* Wick */}
        <line
          x1={x + width / 2}
          y1={y}
          x2={x + width / 2}
          y2={height}
          stroke={color}
          strokeWidth={1}
        />
        {/* Body */}
        <rect
          x={x}
          y={isPositive ? height : y}
          width={width}
          height={bodyHeight}
          fill={color}
        />
      </g>
    );
  };

  const sentiment = 89 // 0-100 scale

  return (
    <div className="h-full overflow-scroll scrollbar-hide ">
      {/* Navigation */}

      {/* Main Content */}
      <main className="p-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData[portfolioData.length - 1].value.toLocaleString()}</div>
              <div className="text-sm text-green-500">
                +{((portfolioData[portfolioData.length - 1].value - portfolioData[0].value) / portfolioData[0].value * 100).toFixed(2)}% YTD
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Bots</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tradingBots.filter(bot => bot.status === 'active').length}</div>
              <div className="text-sm text-gray-500">{tradingBots.filter(bot => bot.profit > 0).length} profitable</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Market Sentiment</CardTitle>
            </CardHeader>
            <CardContent>
            <div className="flex items-center justify-center">
                            <div className="relative h-24 w-24">
                                <svg className="h-full w-full" viewBox="0 0 100 100">
                                <circle
                                    className="text-muted-foreground stroke-current"
                                    strokeWidth="10"
                                    cx="50"
                                    cy="50"
                                    r="40"
                                    fill="transparent"
                                ></circle>
                                <circle
                                    className={`stroke-current ${sentiment > 50 ? "text-green-400": "text-red-500"}`}
                                    strokeWidth="10"
                                    strokeLinecap="round"
                                    cx="50"
                                    cy="50"
                                    r="40"
                                    fill="transparent"
                                    strokeDasharray={`${sentiment * 2.51}, 251.2`}
                                    transform="rotate(-90 50 50)"
                                ></circle>
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-2xl font-bold">{sentiment}</span>
                                </div>
                            </div>
                            </div>
                            <p className="mt-2 text-center text-sm font-medium">{sentiment > 50 ? "Bullish" : "Bearish"}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Risk Level</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">{riskMetrics.level}</div>
              <div className="text-sm text-gray-500">{riskMetrics.alerts.length} active alerts</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Portfolio Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={portfolioData}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Asset Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={portfolioData}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="btc" stroke="#f7931a" strokeWidth={2} />
                    <Line type="monotone" dataKey="eth" stroke="#62688f" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trading Bots Section */}
        <Card>
          <CardHeader>
            <CardTitle>Active Trading Bots</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y dark:divide-gray-700">
              {tradingBots.map((bot) => (
                <div key={bot.id} className="py-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{bot.name}</p>
                    <p className="text-sm text-gray-500">
                      Strategy: {bot.strategy} | Timeframe: {bot.settings.timeframe} | Leverage: {bot.settings.leverage}x
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`text-lg font-bold ${
                      bot.profit >= 0 ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {bot.profit >= 0 ? '+' : ''}{bot.profit}%
                    </span>
                    <div className={`px-3 py-1 rounded-full text-sm ${
                      bot.status === 'active' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {bot.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default StatsOverview;