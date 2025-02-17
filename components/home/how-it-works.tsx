'use client'

import { BrainIcon, MoveRight, ChartSpline, MoveDown, CheckIcon, Rocket, ChartCandlestick, Cog    } from "lucide-react";
import { useClientMediaQuery } from '@/hooks/use-client-media-query';
import { motion } from "framer-motion"

export default function HowItWorks() {
    const isMobile = useClientMediaQuery('(max-width: 600px)')

  return (
    <section className="w-[90%] lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-28 sm:pt-10 2xl:pt-32 transition-all animate-in" id="how-it-works">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
      <div className="flex items-center justify-center w-full pb-6">
        <h2 className="font-bold text-xl  mb-0 text-orange-600">
          How TaiAI Alpha Works
        </h2>
      </div>
      <div className="justify-center items-center flex">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-24"
            >
            Tai AI agent ensures seamless, intelligent, and efficient trade execution through a structured process that 
            combines AI-driven market analysis, automation, real-time trade execution, portfolio management, risk management and advanced technical analysis of the crypto markets.       
        </p>
      </div>

      <div className="grid 2xl:grid-cols-2 sm:grid-cols-2 items-center justify-center gap-4 lg:gap-10 lg:max-w-4xl mx-auto">
        <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
            <p className="flex items-center justify-center">
            <BrainIcon size={80} strokeWidth={0.5} color="#f97316" />
            </p>
          <p 
            className="text-center font-medium">
          Market Analysis & Trade Opportunity Detection
          </p>
          <p className="text-md text-start">Tai continuously scans price movements, order books, volume trends, and sentiment indicators from news, social media, and on-chain data. Using AI-driven algorithms, it identifies high-probability trading opportunities based on:</p>
          <ul className="space-y-2.5 leading-relaxed text-base flex-1">
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span>Technical indicators (e.g., RSI, MACD, moving averages)</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span>Market trends (bullish/bearish momentum, volatility shifts)</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span>Sentiment analysis (investor emotions, news impact)</span>
            </li>
            </ul>
        </div>
        {/* {
            !isMobile ? (
                <>
                    <MoveRight size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            ): (
                <>
                    <MoveDown size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            )
        } */}
        <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
          <p className="flex items-center justify-center">
          <ChartCandlestick  size={80} strokeWidth={0.5} color="#f97316" />
          </p>
          <p className="text-center font-medium">
            Strategy Matching & Trade Signal Generation
          </p>
          <p className="text-md text-start">Once a trading opportunity is detected, Tai evaluates it against your configured trading preferences, including:</p>
          <ul className="space-y-2.5 leading-relaxed text-base flex-1">
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span>Risk tolerance (low, medium, or high risk)</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span>Trade type (spot, margin, futures)</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span>Entry & exit strategy (profit targets, stop-loss levels)</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span> Market conditions (liquidity, volatility)</span>
            </li>
            </ul>
            <p>Tai ensures that every trade aligns with your objectives before executing.</p>
        </div>
        {/* {
            !isMobile ? (
                <>
                    <MoveRight size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            ): (
                <>
                    <MoveDown size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            )
        } */}
        <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
            <p className="flex items-center justify-center">
            <Rocket  size={80} strokeWidth={0.5} color="#f97316" />
            </p>
                
          <p className="text-center font-medium">
          Automated Trade Execution with Precision
          </p>
          <p className="text-md text-start">Tai connects securely to your linked exchange account (e.g., Binance). Once a trade is confirmed:</p>
          <ul className="space-y-2.5 leading-relaxed text-base flex-1">
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span>Order placement: Executes market or limit orders in real time with minimal slippage.</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span> Risk management: Automatically applies stop-loss and take-profit settings.</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span> Trade monitoring: Adjusts strategy dynamically based on market shifts.</span>
            </li>
            </ul>
            <p>This process ensures that your trades are executed at optimal conditions, maximizing efficiency and profitability.</p>
        </div>
        {/* {
            !isMobile ? (
                <>
                    <MoveRight size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            ): (
                <>
                    <MoveDown size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            )
        } */}
        <div className="flex flex-col gap-4 sm:hover:mb-0 hover:mb-10 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
            <p className="flex items-center justify-center">
            <Cog size={80} strokeWidth={0.5} color="#f97316"/>
            </p>
                
          <p className="text-center font-medium">
          Post-Trade Analysis & Optimization
          </p>
          <p className="text-md text-start">Tai continuously tracks trade performance and provides actionable insights to improve future decisions:</p>
          <ul className="space-y-2.5 leading-relaxed text-base flex-1">
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span>Performance tracking: Analyzes trade success rate, profit margins, and market trends.</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span> Strategy refinement: Adapts AI algorithms based on trade history and market behavior.</span>
            </li>
            <li className="flex items-center gap-2">
                <CheckIcon size={18}></CheckIcon>
                <span> Portfolio management: Optimizes asset allocation for long-term growth.</span>
            </li>
            </ul>
            <p>This ensures that Tai not only executes trades but also helps you evolve and refine your trading strategies over time.</p>
        </div>
      </div>
    </section>
  );
}
