"use client"

import BgGradient from "@/components/common/bg-gradient";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import { Waitlist } from "@clerk/nextjs";
import images from '@/lib/shared/images';
import Image from "next/image";
import { BackgroundAnimationV2 } from "@/components/home/backgrounds/background-animation";
import { useTheme } from "next-themes";

export default function UserWaitlist() {
  const {theme} = useTheme()

  return (
    <>
    <Header/>
    <main className={`flex justify-center items-center py-16 mx-auto w-full inset-0 h-full ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''}`}>
      <BgGradient>
         <BackgroundAnimationV2 />
        <Waitlist />
      </BgGradient>
    </main>
           <footer className={`${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''} flex h-20 py-24 px-12 z-20 relative overflow-hidden flex-col gap-2 items-center justify-center`}>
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
    
  );
}
