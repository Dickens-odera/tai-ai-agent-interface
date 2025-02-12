import { Button } from "@/components/ui/button"
import { SignedIn, SignedOut } from "@clerk/nextjs"
import { Code2, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Markdown from "react-markdown"

export default function Developers() {
  return (
    <section id="developers" className="overflow-scroll h-full scrollbar-hide w-[90%] lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-28 sm:pt-10 2xl:pt-32 transition-all animate-in">
      <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-center w-full pb-0">
          <h2 className="font-bold text-xl  mb-8 text-orange-600">
            Developer Integrations with just a few lines of code
          </h2>
        </div>
        <div className="flex items-center justify-center w-full pb-12">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-10"
            >
            Harness the power of our AI-driven crypto trading algorithms in your own applications. Our SDK provides
            seamless integration for developers, allowing you to tap into advanced market analysis and automated
            trading capabilities.
        </p>
      </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
          {/* <div className="flex items-center justify-center w-full pb-0">
          <h2 className="font-bold text-xl uppercase mb-8 text-orange-600">
          Are you a developer?
          </h2>
        </div> */}
            {/* <h2 className="text-3xl font-bold mb-6 text-orange-600 uppercase">Are you a developer?</h2> */}
            {/* <p className="text-start px-4 lg:px-0 lg:max-w-4xl mb-10">
              Harness the power of our AI-driven crypto trading algorithms in your own applications. Our SDK provides
              seamless integration for developers, allowing you to tap into advanced market analysis and automated
              trading capabilities.
            </p> */}
            <div className="flex p-4 rounded-lg mb-6 overflow-scroll bg-black text-white w-[90%] mx-auto sm:w-auto">
              <Markdown>
                {`
\`\`\`python
import os
from dotenv import load_dotenv
from tai_ai import TaiAIClient
from tai_ai.exchanges import ExchangeManager
from tai_ai.agents import TechnicalAnalyzer

load_dotenv()

TAI_API_KEY = os.environ.get("TAI_API_KEY")

taiAI = TaiAIClient(api_key=TAI_API_KEY)

technical_analyzer = TechnicalAnalyzer(
  client=taiAI,
  model="o3-mini", 
  indicators=["RSI", "MACD, "EMA", "ADX"],
  period=60
)

btc_analysis = await technical_analyzer.analyze_market(
  ticker="BTCUSDT",
  exchange=ExchangeManager.binance
)

print(btc_analysis)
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
          <div className="flex p-4 rounded-lg mb-6 overflow-scroll bg-black text-white w-[90%] mx-auto sm:w-auto">
              <Markdown>
                {`
\`\`\`javascript
import { TaiAIClient } from "@tai-ai/client";
import { TechnicalAnalyzer } from "@tai-ai/agents";
import { ExchangeManager } from "@tai-ai/exchanges";

const TAI_API_KEY = process.env.TAI_API_KEY;

const taiAI = new TaiAIClient(apiKey=TAI_API_KEY);

const technicalAnalyzer = new TechnicalAnalyzer(
  client=taiAI, 
  model="o3-mini", 
  indicators=["RSI", "MACD, "EMA", "ADX"],
  period=60
)

const btcAnalysis = await technicalAnalyzer.analyzeMarket(
  exchange=ExchangeManager.binance, 
  ticker='BTCUSDT'
);

console.log(btcAnalysis);
\`\`\`
                `}
              </Markdown>
            </div>
        </div>
      </div>
    </section>
  )
}

