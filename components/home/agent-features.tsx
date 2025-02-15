import { Brain, BarChartIcon as ChartBar, Lock, Zap, Bot, BarChart3, Shield, Settings2, ChartCandlestick } from "lucide-react"
import { BackgroundAnimationV2 } from "./backgrounds/background-animation"

const features = [
  {
    icon: <Brain className="h-8 w-8 text-orange-500" />,
    title: "AI-Powered Analysis",
    description: "Advanced machine learning algorithms analyze market trends and patterns in real-time.",
  },
  {
    icon: <ChartBar className="h-8 w-8 text-orange-500" />,
    title: "Market Sentiment",
    description: "Track and analyze social media sentiment and market indicators automatically.",
  },
  {
    icon: <Lock className="h-8 w-8 text-orange-500" />,
    title: "Secure Trading",
    description: "Enterprise-grade security for your trades and digital assets.",
  },
  {
    icon: <Zap className="h-8 w-8 text-orange-500" />,
    title: "Real-Time Execution",
    description: "Lightning-fast trade execution across multiple exchanges.",
  },
  {
    icon: <Bot className="h-8 w-8 text-orange-500" />,
    title: "Automated Trading",
    description: "Set up and customize trading strategies that execute automatically.",
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-orange-500" />,
    title: "Advanced Analytics",
    description: "Comprehensive trading analytics and performance metrics.",
  },
  {
    icon: <Shield className="h-8 w-8 text-orange-500" />,
    title: "Smart Risk Management & AI Alerts",
    description: "Built-in risk management tools to protect your portfolio.",
  },
  {
    icon: <ChartCandlestick className="h-8 w-8 text-orange-500" />,
    title: "Advanced Backtesting & Strategy Refinement",
    description: "Test and refine strategies before deploying real capital.",
  },
  {
    icon: <Settings2 className="h-8 w-8 text-orange-500" />,
    title: "Custom Integration",
    description: "Easily integrate with your existing trading infrastructure.",
  },
]

export default function AgenticFeatures() {
  return (
    <section id="features" className="overflow-scroll h-full scrollbar-hide w-[90%] lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-28 sm:pt-10 2xl:pt-32 transition-all animate-in">
        {/* <BackgroundAnimationV2 /> */}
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
            Core Tai Multiagent Features
        </h2>
      </div>
      <div className="justify-center items-center flex">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-24"
            >
             Powerful tools and features designed to give you an edge in the crypto market
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 2xl:grid-cols-3 items-center justify-center gap-4 lg:gap-10 lg:max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl"
            >
              <div className="mb-2">{feature.icon}</div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
    </section>
  )
}

