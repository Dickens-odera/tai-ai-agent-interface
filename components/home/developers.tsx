"use client"

import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Code2, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { memo, useMemo, useState, useEffect } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CodeBlock } from '@/components/code-block'
//import Markdown from "react-markdown";

const components: Partial<Components> = {
  code: CodeBlock,
  pre: ({ children }) => <>{children}</>,
};

const remarkPlugins = [remarkGfm];

const NonMemoizedMarkdown = ({ children }: { children: string }) => {
  return (
    <ReactMarkdown remarkPlugins={remarkPlugins} components={components}>
      {children}
    </ReactMarkdown>
  );
};

export const Markdown = memo(
  NonMemoizedMarkdown,
  (prevProps, nextProps) => prevProps.children === nextProps.children,
);

export default function Developers() {
  return (
    <section
      id="developers"
      className="overflow-scroll h-full scrollbar-hide w-[90%] lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-28 sm:pt-10 2xl:pt-32 transition-all animate-in"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-center w-full pb-0">
          <h2 className="font-bold text-xl mb-8 text-orange-600">
            Developer Integrations with just a few lines of code
          </h2>
        </div>
        <div className="flex items-center justify-center w-full pb-12">
          <p className="text-center px-4 lg:px-0 lg:max-w-4xl mb-10">
            Harness the power of our AI-driven crypto trading algorithms in your own applications. Our SDK provides
            seamless integration for developers, allowing you to tap into advanced market analysis and automated
            trading capabilities.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex p-4 rounded-lg mb-6 overflow-scroll w-[90%] mx-auto sm:w-auto">
              <Markdown>
                {`
\`\`\`python
# Import necessary modules for environment and SDK access
import os
from dotenv import load_dotenv
from tai_ai import TaiAIClient
from tai_ai.exchanges import ExchangeManager
from tai_ai.agents import TechnicalAnalyzer

# Load environment variables from .env file
load_dotenv()

# Retrieve API key from environment variables
TAI_API_KEY = os.environ.get("TAI_API_KEY")

# Initialize the TaiAI client with the API key
taiAI = TaiAIClient(api_key=TAI_API_KEY)

# Create an instance of TechnicalAnalyzer with specific parameters
technical_analyzer = TechnicalAnalyzer(
    client=taiAI,              # TaiAI client instance
    model="o3-mini",          # Model for analysis
    indicators=["RSI", "MACD", "EMA", "ADX"],  # Technical indicators
    period=60                 # Analysis period in minutes
)

# Asynchronously analyze BTC/USDT market on Binance
async def get_btc_analysis():
    btc_analysis = await technical_analyzer.analyze_market(
        ticker="BTCUSDT",     # Trading pair
        exchange=ExchangeManager.binance  # Exchange instance
    )
    return btc_analysis

# Execute and print the analysis
if __name__ == "__main__":
    import asyncio
    analysis = asyncio.run(get_btc_analysis())
    print(analysis)  # Output market analysis results
\`\`\`
                `}
              </Markdown>
            </div>
            <div className="flex space-x-4 w-[90%] mx-auto sm:w-auto">
              <Button>
                <SignedIn>
                  <Link href="/dashboard/developers" className="flex flex-row items-center justify-center gap-2">
                    Get API Key
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </SignedIn>
                <SignedOut>
                  <Link href="/waitlist" className="flex flex-row items-center justify-center gap-2">
                    Get API Key
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </SignedOut>
              </Button>
              <Button variant="outline">
                <SignedIn>
                  <Link href="/dashboard/developers" className="flex flex-row items-center justify-center gap-2">
                    View Docs
                    <Code2 className="ml-2 h-4 w-4" />
                  </Link>
                </SignedIn>
                <SignedOut>
                  <Link href="/waitlist" className="flex flex-row items-center justify-center gap-2">
                    View Docs
                    <Code2 className="ml-2 h-4 w-4" />
                  </Link>
                </SignedOut>
              </Button>
            </div>
          </div>
          <div className="flex p-4 rounded-lg mb-6 overflow-scroll w-[90%] mx-auto sm:w-auto">
            <Markdown>
              {`
\`\`\`javascript
// Import SDK components for trading analysis
import { TaiAIClient } from "@tai-ai/client";
import { TechnicalAnalyzer } from "@tai-ai/agents";
import { ExchangeManager } from "@tai-ai/exchanges";

// Define constants for configuration
const TAI_API_KEY = process.env.TAI_API_KEY; // API key from environment

// Initialize TaiAI client with API key
const taiAI = new TaiAIClient({ apiKey: TAI_API_KEY });

// Configure TechnicalAnalyzer with analysis parameters
const technicalAnalyzer = new TechnicalAnalyzer({
  client: taiAI,             // Client instance
  model: "o3-mini",         // AI model for analysis
  indicators: ["RSI", "MACD", "EMA", "ADX"],  // Market indicators
  period: 60                // Time period in minutes
});

// Function to analyze BTC/USDT market on Binance
async function getBtcAnalysis() {
  const btcAnalysis = await technicalAnalyzer.analyzeMarket({
    exchange: ExchangeManager.binance,  // Binance exchange
    ticker: "BTCUSDT"         // Trading pair
  });
  return btcAnalysis;
}

// Execute analysis and log results
getBtcAnalysis()
  .then((result) => console.log(result))  // Display analysis output
  .catch((error) => console.error("Error:", error));
\`\`\`
              `}
            </Markdown>
          </div>
        </div>
      </div>
    </section>
  );
}