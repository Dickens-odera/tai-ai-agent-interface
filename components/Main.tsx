'use client'

import BgGradient from "@/components/common/bg-gradient";
import Banner from "@/components/home/banner";
import HowItWorks from "@/components/home/how-it-works";
import Pricing from "@/components/home/pricing";
import { Dot } from "lucide-react";
import Image from "next/image";
import images from '@/lib/shared/images';
import CTA from "@/components/home/cta";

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

      <Pricing />

      <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
      </div>

      <CTA/>

      <footer className="bg-gray-200/20 flex h-20 py-24 px-12 z-20 relative overflow-hidden flex-col gap-2 items-center justify-center">
      <div className="flex flex-row gap-2">
        <a href="https://twitter.com/ajiraPayDefi" target="_blank">
          <Image src={images.XLogo} className="w-6 h-6" alt="xLogo"/>
        </a>

        <a href="https://discord.com/invite/Ts7CEYp8ss" target="_blank">
          <Image src={images.DisordLogo} className="w-6 h-6" alt="discordLogo" />
        </a>

        <a href="#">
          <Image src={images.FarcasterLogo} className="w-6 h-6" alt="farcasterLogo" />
        </a>

        <a href="https://github.com/Tujiajiri-Africa" target="_blank">
          <Image src={images.GithubLogo} className="w-6 h-6" alt="githubLogo" />
        </a>

        <a href="https://docs.ajirapay.finance" target="_blank">
          <Image src={images.GitBookLogo} className="w-6 h-6" alt="gitbookLogo" />
        </a>

        <a href="#" target="_blank">
          <Image src={images.TelegramLogo} className="w-6 h-6" alt="telegramLogo" />
        </a>
      </div>
        <p className="text-sm">© {new Date().getFullYear()}, All Rights Reserved</p>
        <a href="https://twitter.com/ajiraPayDefi" target="_blank">
          A product of Ajira Pay Finance 🚀
        </a>
      </footer>
    </main>
  );
}
