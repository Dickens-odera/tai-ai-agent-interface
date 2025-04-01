"use client"

import BgGradient from "@/components/common/bg-gradient";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import { Waitlist } from "@clerk/nextjs";
import images from '@/lib/shared/images';
import Image from "next/image";
import { useTheme } from "next-themes";
import { BackgroundAnimationV2 } from "@/components/home/backgrounds/background-animation";
import { Twitter, Github,  BookOpen, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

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
           {/* <footer className={`${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''} flex h-20 py-24 px-12 z-20 relative overflow-hidden flex-col gap-2 items-center justify-center`}>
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
           </footer> */}

<footer className={`w-full py-12 px-6  transition-colors duration-300 ${theme === 'light'? "bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]":""}`}>
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center gap-6">
        {/* Social Icons */}
        <div className="flex flex-row gap-4">
          <a
            href="https://twitter.com/ajiraPayDefi"
            target="_blank"
            rel="noreferrer"
            className="group p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 dark:hover:bg-orange-500 transition-all duration-200 ease-in-out"
          >
            <Twitter
              className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors"
            />
            <span className="sr-only">Twitter</span>
          </a>

          {/* <a
            href="https://discord.com/invite/Ts7CEYp8ss"
            target="_blank"
            rel="noreferrer"
            className="group p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-indigo-500 dark:hover:bg-indigo-600 transition-all duration-200 ease-in-out"
          >
            <Discord
              className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors"
            />
            <span className="sr-only">Discord</span>
          </a> */}

          <a
            href="#"
            target="_blank"
            rel="noreferrer"
            className="group p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 dark:hover:bg-orange-500 transition-all duration-200 ease-in-out"
          >
            <ArrowUpRight // Placeholder for Farcaster (no direct Lucide equivalent)
              className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors"
            />
            <span className="sr-only">Farcaster</span>
          </a>

          <a
            href="https://github.com/Tujiajiri-Africa"
            target="_blank"
            rel="noreferrer"
            className="group p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 dark:hover:bg-orange-500 transition-all duration-200 ease-in-out"
          >
            <Github
              className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors"
            />
            <span className="sr-only">Github</span>
          </a>

          <a
            href="https://docs.ajirapay.finance"
            target="_blank"
            rel="noreferrer"
            className="group p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 dark:hover:bg-orange-500 transition-all duration-200 ease-in-out"
          >
            <BookOpen
              className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors"
            />
            <span className="sr-only">GitBook</span>
          </a>

          {/* <a
            href="#"
            target="_blank"
            rel="noreferrer"
            className="group p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-blue-400 dark:hover:bg-blue-500 transition-all duration-200 ease-in-out"
          >
            <Telegram
              className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors"
            />
            <span className="sr-only">Telegram</span>
          </a> */}
        </div>

        {/* Copyright and Branding */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-gray-600 dark:text-gray-400 font-mono">
            © {new Date().getFullYear()}, All Rights Reserved
          </p>
          <Link
            href="https://twitter.com/ajiraPayDefi"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500 transition-colors flex items-center gap-1"
          >
            A product of Ajira Pay Finance
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </footer>
    </>
    
  );
}
