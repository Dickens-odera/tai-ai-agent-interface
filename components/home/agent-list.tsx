import { Bot, Cpu, LineChart, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const agents = [
  {
    icon: <Bot className="h-12 w-12 text-orange-500" />,
    name: "Trading Bot",
    description: "Automated trading with customizable strategies and risk management.",
  },
  {
    icon: <Cpu className="h-12 w-12 text-orange-500" />,
    name: "Analysis Agent",
    description: "AI-powered market analysis and trend prediction.",
  },
  {
    icon: <LineChart className="h-12 w-12 text-orange-500" />,
    name: "Portfolio Manager",
    description: "Smart portfolio balancing and optimization.",
  },
  {
    icon: <ShieldCheck className="h-12 w-12 text-orange-500" />,
    name: "Risk Guardian",
    description: "Advanced risk management and protection systems.",
  },
]

export default function AgentsList() {
  return (
    <section id="agents" className="w-[90%] lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-28 sm:pt-10 2xl:pt-32 transition-all animate-in">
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
        A Powerful Multiagent Architecture
        </h2>
      </div>
      <div className="justify-center items-center flex">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-24"
            >
            Our specialized AI agents work together to optimize your trading experience
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 items-center justify-center gap-4 lg:gap-10 lg:max-w-4xl mx-auto">
          {agents.map((agent, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl"
            >
              {/* <div className="mb-0 flex justify-center">{agent.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{agent.name}</h3>
              <p className="text-muted-foreground mb-4">{agent.description}</p> */}
            <div className="mb-2">{agent.icon}</div>
              <h3 className="text-xl font-semibold">{agent.name}</h3>
              <p className="text-muted-foreground">{agent.description}</p>
              {/* <Button variant="outline" size="sm">
                Learn More
              </Button> */}
            </div>
          ))}
        </div>
    </section>
  )
}

