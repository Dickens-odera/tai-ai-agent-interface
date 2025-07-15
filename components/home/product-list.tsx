"use client"

import { Bot, TrendingUp, Code, HandCoinsIcon, ChartCandlestick } from "lucide-react"
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import {redirect} from "next/navigation"
import { Badge } from "@/components/ui/badge"
import Link from 'next/link'

type ProductProps = {
    name: string;
    description: string;
    icon?: React.ReactElement;
    link?: string;
    buttonLabel?: string;
    isLive: boolean;
    isPremium?:boolean;
    isExternalLink?: boolean;
}

const products:ProductProps[] = [
  {
    name: "TaiAI Alpha",
    description: "Unlock the power of advanced AI powered crypto trading strategies to securely trade and optimize your portfolio on Binance, OKX and other supported exchanges.",
    icon: <ChartCandlestick size={18} className="w-8 h-8 text-orange-600 mb-2" aria-hidden="true" />,
    link: "/#how-it-works",
    buttonLabel: "Learn More",
    isLive: true,
    isPremium: true,
    isExternalLink: false
  },
  {
    name: "TaiGPT",
    description: "Your ultimate crypto companion that helps you navigate the markets and supercharge your knowledge of the crypto markets with just a prompt.",
    icon: <Bot size={18} className="w-8 h-8 text-orange-600 mb-2" aria-hidden="true" />,
    link: "https://chat.tai-ai.ajirapay.finance",
    buttonLabel: "Ask Tai",
    isLive: true,
    isPremium: false,
    isExternalLink: true
  },
  {
    name: "Tai X Agent",
    description: "Tai, a crypto X AI agent dropping raw market truth on X(formerly Twitter), hitting hard with price calls, whale moves, and hack shocks. It rivals aixbt_agent by a16z crypto.",
    icon: <Bot size={18} className="w-8 h-8 text-orange-600 mb-2" aria-hidden="true" />,
    link: "https://x.com/taiAI_agent",
    buttonLabel: "Ask Tai",
    isLive: true,
    isPremium: false,
    isExternalLink: true
  },
  {
    name: "Tai API & SDK",
    description: "Integrate and interact with TaiAi via our multiagent SDK and APIs that supports varous well-known AI models.",
    icon: <Code size={18} className="w-8 h-8 text-orange-600 mb-2" aria-hidden="true" />,
    link: "/#developers",
    buttonLabel: "Learn More",
    isLive: true,
    isPremium: true,
    isExternalLink: false
  },
  {
    name: "Staking",
    description: "Stake TaiAi to unlock more units on TaiGPT and premium features such as the agent marketplace.",
    icon: <HandCoinsIcon size={18} className="w-8 h-8 text-orange-600 mb-2" aria-hidden="true" />,
    link: "/dashboard/token",
    buttonLabel: "Coming Soon",
    isLive: false,
    isPremium: false,
    isExternalLink: false
  },
  {
    name: "Tai Agent Marketplace",
    description: "A marketplace for on-chain AI agents where creators earn revenue by buying, selling and renting out their AI agents.",
    icon: <Bot size={18} className="w-8 h-8 text-orange-600 mb-2" aria-hidden="true" />,
    link: "#",
    buttonLabel: "Coming Soon",
    isLive: false,
    isPremium: true,
    isExternalLink: false
  }
]

function ProductIcon({ icon }: { icon?: React.ReactElement}){
    return (
        <>
            <div className="mb-2 text-orange-500">
                {icon || null}
            </div>
        </>
    )
}

function ProductCard({ product }: { product: ProductProps }) {
    const handleClick = () =>{
        redirect(product.link as string)
    }

  return (
    <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
       {/* <ProductIcon icon={product.icon} /> */}
       <div className="flex flex-row justify-between items-center">
        <ProductIcon icon={product.icon} />
        { product.isPremium ? (
          <>
            <Badge variant="outline" className="bg-yellow-600 uppercase bg-opacity-50">
              Premium Access
            </Badge>
          </>
        ) 
        : (
        <>
         <Badge className=" bg-green-600 dark:text-white text-black bg-opacity-50 uppercase hover:text-black hover:bg-green-600 hover:bg-opacity-50">
              Free Access
          </Badge>
        </>) 
        
        }
       </div>
        <h3 className="text-xl font-semibold">{product.name}</h3>
        <p className="text-muted-foreground">{product.description}</p>
      <Button
        variant="link"
        disabled={!product.isLive}
        //onClick={handleClick}
        className={cn(
            "border-2 rounded-full flex gap-2 bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 px-4 text-gray-100 hover:no-underline w-full"
          )}
      >
        <Link 
            href={product.link || "#"} 
            target={product.isExternalLink ? "_blank" : "_self"}
            className="w-full flex items-center justify-center"
            // onClick={(e) => {
            //     if (!product.isLive) e.preventDefault()
            // }}
        >
          {product.buttonLabel || "Learn More"}
        </Link>
      </Button>
    </div>
  )
}

export default function ProductsList() {
  return (
    <section id="products" className="w-[90%] lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-28 sm:pt-10 2xl:pt-32 transition-all animate-in">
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
        <h2 className="font-bold text-xl  mb-0 text-orange-500">
            Products
        </h2>
      </div>
      <div className="justify-center items-center flex">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-24"
            >
             Whether you're a seasoned pro or a newcomer, Tai equips you with the insights and tools you need to trade with confidence and precision on top both Dexes and centralized exchanges alike.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-2 items-center justify-center gap-4 lg:gap-10 lg:max-w-4xl mx-auto">
          {products.map((product) => (
            <div key={product.name}>
                <ProductCard product={product} />
            </div>
          ))}
        </div>
    </section>
  )
}

