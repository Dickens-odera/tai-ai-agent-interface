'use client'

import BgGradient from "@/components/common/bg-gradient";
import Banner from "@/components/home/banner";
import HowItWorks from "@/components/home/how-it-works";
import Pricing from "@/components/home/pricing";
import { Dot } from "lucide-react";
import CTA from "@/components/home/cta";
import Footer from "@/components/home/footer";
import TaiInAction from "./home/tai-in-action";
import Developers from "./home/developers";
import { BackgroundAnimationV2 } from "./home/backgrounds/background-animation";
import AgenticFeatures from "./home/agent-features";
import AgentsList from "./home/agent-list";
import ProductsList from "./home/product-list";
import AmbassadorCTA from "./home/ambassadors-cta";
import { useTheme } from 'next-themes';

export default function HomePage() {
  const {theme} = useTheme()

  return (
    <main className={`mx-auto w-full inset-0 h-full ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]' : '' }`}>
    
      <BgGradient />
      <BackgroundAnimationV2 />
      <Banner />

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      <ProductsList />

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      <TaiInAction />

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      <HowItWorks />

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      {/* <TaiInAction />

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div> */}

      <AgenticFeatures />
      
      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      <AgentsList />

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      <Developers/>
     

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      <AmbassadorCTA />

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      <Pricing />
      
      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>
    
      <CTA/>
      
      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

    <Footer />
    </main>
  );
}
