"use client";

import React from 'react';
import { BackgroundAnimationV2 } from "@/components/home/backgrounds/background-animation";
import { Twitter, Github,  BookOpen, ArrowUpRight } from 'lucide-react';
import { useTheme } from "next-themes";
import Link from 'next/link';

function Footer() {
  const { theme } = useTheme();

  return (
    <footer className={`w-full py-12 px-6  transition-colors duration-300 `}
    //${theme === 'light'? "bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]":""}
    >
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

          <Link
            href="#"
            target="_blank"
            rel="noreferrer"
            className="group p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-orange-500 dark:hover:bg-orange-500 transition-all duration-200 ease-in-out"
          >
            <ArrowUpRight // Placeholder for Farcaster (no direct Lucide equivalent)
              className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors"
            />
            <span className="sr-only">Farcaster</span>
          </Link>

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
  );
}

export default Footer;