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
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(price)
      }
      
      const formatMacd = (macd: number | undefined| null) => {
        return macd != undefined || macd != null ? macd?.toFixed(3) : 0
      }

  return (
    <>
        <Card className="w-full max-w-sm bg-gradient-to-br from-purple-700 to-orange-500 text-white shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-2xl font-bold">{ticker}</CardTitle>
                {/* <Bitcoin className="h-6 w-6 text-yellow-300" /> */}
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">{formatPrice(close)}</div>
                <p className="text-xs text-gray-200">
                {symbol} •
                <span className={macd >= 0 ? "text-green-300" : "text-red-300"}>
                    {" "}
                    {macd >= 0 ? "+" : ""}
                    MACD: {formatMacd(macd)}%
                </span>
                </p>
            </CardContent>
            {/* <CardFooter>
                <Button className="w-full bg-white text-purple-700 hover:bg-gray-200 hover:text-purple-800 transition-colors">
                Trade
                </Button>
            </CardFooter> */}
    </Card>
    </>
  )
}
