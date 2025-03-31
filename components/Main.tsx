'use client'

import BgGradient from "@/components/common/bg-gradient";
import Banner from "@/components/home/banner";
import HowItWorks from "@/components/home/how-it-works";
import Pricing from "@/components/home/pricing";
import { Dot } from "lucide-react";
import Image from "next/image";
import images from '@/lib/shared/images';
import CTA from "@/components/home/cta";
import Footer from "@/components/home/footer";
import TaiInAction from "./home/tai-in-action";
import EnhancedBackground from "./home/enhanched-background";
import LightBackground from "./home/ligh-background";
import EnhancedLightBackground from "./home/ligh-background";
import GradientBackground from "./home/gradient-background";
import BackgroundAnimation from "./home/animated-backgroun";
import LightBackgroundAnimation from "./home/framer-light-background-animation";
import Developers from "./home/developers";
import { BackgroundAnimationV2 } from "./home/backgrounds/background-animation";
import { SmoothScrollWrapper } from "./home/SmoothScrollWrapper";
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
      {/* <BackgroundAnimationV2 /> */}
      {/* <EnhancedBackground/> */}
      {/* <LightBackground/> */}
      {/* <SmoothScrollWrapper /> */}
      {/* <BackgroundAnimation/> */}
      {/* <LightBackgroundAnimation/> */}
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
