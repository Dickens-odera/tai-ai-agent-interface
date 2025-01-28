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

export default function HomePage() {
  return (
    <main className="mx-auto w-full inset-0 h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      <BgGradient />
      <Banner />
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

      <TaiInAction />
      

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

    <Footer />
    </main>
  );
}
