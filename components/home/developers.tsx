import { Button } from "@/components/ui/button"
import { Code2, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Markdown from "react-markdown"

export default function Developers() {
  return (
    <section id="developers" className="py-20  ">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
          <div className="flex items-center justify-center w-full pb-0">
          <h2 className="font-bold text-xl uppercase mb-8 text-orange-600">
          Are you a developer?
          </h2>
        </div>
            {/* <h2 className="text-3xl font-bold mb-6 text-orange-600 uppercase">Are you a developer?</h2> */}
            <p className="text-start px-4 lg:px-0 lg:max-w-4xl mb-10">
              Harness the power of our AI-driven crypto trading algorithms in your own applications. Our SDK provides
              seamless integration for developers, allowing you to tap into advanced market analysis and automated
              trading capabilities.
            </p>
            <div className="flex p-4 rounded-lg mb-6 overflow-scroll bg-black text-white">
              <Markdown>
                {`
\`\`\`python
import os
from dotenv import load_dotenv
from tai_ai import TaiAIClient

load_dotenv()

TAI_API_KEY = os.environ.get("TAI_API_KEY")

taiAI = TaiAIClient(api_key=TAI_API_KEY)

btcAnalysis = await taiAI.analyzeMarket('BTCUSDT')

print(btcAnalysis)
\`\`\`
                `}
              </Markdown>
            </div>
            <div className="flex space-x-4">
              <Button>
                <Link href="/waitlist" className="flex flex-row items-center justify-center gap-2">
                  Get API Key
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline">
                View Docs
                <Code2 className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-orange-500/20 to-transparent rounded-3xl" />
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="TaiAI SDK Integration Illustration"
              width={600}
              height={400}
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

