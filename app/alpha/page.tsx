"use client"

import BgGradient from '@/components/common/bg-gradient'
import { BackgroundAnimationV2 } from '@/components/home/backgrounds/background-animation'
import HowItWorks from '@/components/home/how-it-works'
import React from 'react'
import { Dot } from "lucide-react";
import AgenticFeatures from '@/components/home/agent-features'
import AgentsList from '@/components/home/agent-list'
import Pricing from '@/components/home/pricing'
import Header from '@/components/home/header'
import images from '@/lib/shared/images';
import Image from "next/image";
import Banner from '@/components/home/banner'
import TaiAlphaBanner from '@/components/home/TaiAlphaBanner'

function Page() {
  return (
    <>
    <Header />
        <main className="mx-auto w-full inset-0 h-full
    bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"
    >
        <BgGradient />
        {/* <BackgroundAnimationV2 /> */}
        <TaiAlphaBanner />
      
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
                      <Pricing />
                      
                      <div className="flex items-center justify-center">
                        <Dot className="text-orange-400"></Dot>
                        <Dot className="text-orange-400"></Dot>
                        <Dot className="text-orange-400"></Dot>
                      </div>
    </main>
    <footer className="bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] flex h-20 py-24 px-12 z-20 relative overflow-hidden flex-col gap-2 items-center justify-center">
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
    </>
  )
}

export default Page