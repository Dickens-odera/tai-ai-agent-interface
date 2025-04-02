import React from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface TechnicalDataProps{
    trend: string;
    ticker: string;
    symbol: string;
    open: number;
    close: number;
    high: number;
    low: number;
    sma20: number;
    ema20:number;
    rsi: number;
    macd: number;
    macdSignal: number;
    bbUpper: number;
    bbLower: number;
    bbMiddle: number;
    timestamp?: string;
    obv: number;
    cci: number;
    ichimokuA?:number;
    ichimokuB?:number;
    stochK?:number;
    stochD?:number;
    atr?:number;
    macdDiff?:number;
}

interface TechnialData{
    data: TechnicalDataProps
}

export default function TechnicalAnalysisCard({ 
    trend,
     ticker, 
     symbol, 
     open, 
     close, 
     high, 
     low, 
     sma20, 
     ema20, 
     rsi, 
     macd, 
     macdSignal, 
     bbUpper, 
     bbLower, 
     bbMiddle,
     cci,
     obv,
     atr,
     ichimokuA,
     ichimokuB,
     macdDiff,
     stochD,
     stochK,
     timestamp 
    }: TechnicalDataProps
) {

  if(!close){
    return null;
  }
  
    const formatPrice = (price: number) => {
        if(price !=undefined || price != null){
          return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }).format(price)
        }
    
        return 0;
      }
      
    const formatMacd = (macd: number | undefined| null) => {
        return macd != undefined || macd != null ? macd?.toFixed(3) : 0
    }

    const calculatePriceChange =(close: number, open:number) =>{
        if (close && open) {
            return ((close - open) / open) * 100
        }
        return 0;
    }

  return (
    <>
<Card className="w-full max-w-md shadow-lg transition-colors duration-200 bg-white dark:bg-black text-gray-900 dark:text-gray-100">
  <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0 pb-2">
    <div className="flex flex-col sm:flex-row items-center justify-between sm:items-center gap-4">
      <CardTitle className="text-lg sm:text-xl font-bold ">
        {ticker}
        {/* <span className="text-xs sm:text-sm opacity-75">{symbol}</span> */}
      </CardTitle>
      
    </div>
  </CardHeader>
  
  <CardContent className="space-y-3 text-sm">
    {/* Price Section */}
    <div>
      <div className="text-2xl sm:text-3xl font-bold">{formatPrice(close)}</div>
      <div className={`text-xs sm:text-sm ${calculatePriceChange(close, open) >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-300 dark:text-red-400'}`}>
        {calculatePriceChange(close, open) >= 0 ? '+' : '-'}{calculatePriceChange(close, open).toFixed(2)}%
      </div>
    </div>

    {/* OHLC Values */}
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm">
      <div>
        <p className="opacity-75">Open</p>
        <p>{formatPrice(open)}</p>
      </div>
      <div>
        <p className="opacity-75">High</p>
        <p>{formatPrice(high)}</p>
      </div>
      <div>
        <p className="opacity-75">Low</p>
        <p>{formatPrice(low)}</p>
      </div>
      <div>
        <p className="opacity-75">Close</p>
        <p>{formatPrice(close)}</p>
      </div>
    </div>

    {/* Technical Indicators */}
    <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
      <div className="flex justify-between">
        <span className="opacity-75">RSI</span>
        <span className={rsi > 70 ? 'text-red-500 dark:text-red-400' : rsi < 30 ? 'text-green-500 dark:text-green-400' : ''}>
          {rsi.toFixed(2)}
        </span>
      </div>
      <div className="flex justify-between">
        <span className="opacity-75">MACD</span>
        <span className={macd >= 0 ? 'text-green-600 dark:text-green-300' : 'text-red-500 dark:text-red-400'}>
          {macd >= 0 ? '+' : ''}{formatMacd(macd)}
        </span>
      </div>
      <div className="flex justify-between">
        <span className="opacity-75">BB Upper</span>
        <span>{formatPrice(bbUpper)}</span>
      </div>
      <div className="flex justify-between">
        <span className="opacity-75">BB Lower</span>
        <span>{formatPrice(bbLower)}</span>
      </div>
    </div>

    {/* Trend Indicator */}
    <div className="flex items-center gap-2">
      <span className="opacity-75 text-xs sm:text-sm">Trend:</span>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        trend === 'Bullish' ? 'bg-green-500/20 text-green-600 dark:text-green-300' :
        trend === 'Bearish' ? 'bg-red-500/20 text-red-600 dark:text-red-400' :
        'bg-gray-500/20 text-gray-500 dark:text-gray-400'
      }`}>
        {trend}
      </span>
    </div>
  </CardContent>
</Card>
    </>
  )
}
