'use client'

import React, {useEffect, useState } from 'react';

//import ThemeToggle from "@/components/layout/ThemeToggle/theme-toggle";
import { cn } from "@/lib/utils";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import Link from "next/link";
import logo from '@/app/assets/logo/android-chrome-192x192.png'
import Image from 'next/image'
import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Sidebar from './sidebar';
import { ThemeToggle } from '../theme/theme-toggle';
import { useTheme } from 'next-themes';
import { redirect } from 'next/navigation';

const NavLink = ({
    href,
    children,
  }: {
    href: string;
    children: React.ReactNode;
  }) => {
    return (
      <Link
        href={href}
        className="transition-colors duration-200 text-gray-600 hover:text-orange-500"
      >
        {children}
      </Link>
    );
  };

export default function DashboardHeader() {
  const { setTheme, theme } = useTheme()

  const handleConnectWallet = async(e:React.FormEvent) =>{
      e.preventDefault()
  }

  return (
    <div className={`sticky top-0 z-50 left-0 right-0 supports-backdrop-blur:bg-background/60 border-b bg-background/95 backdrop-blur ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]' : '' }`}
    //bg-white dark:bg-[#0F0F12]  bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]
    >
      <nav className="h-14 flex items-center justify-between px-4">
        <div className="hidden lg:block">
          <Link
            href="/"
            //variant="link"
            //target="_blank"
            className='flex flex-row items-center justify-center gap-2'
          >
            <Image 
              src={logo.src}
              height={28}
              width={28}
              alt={'eagle-ai-logo'}  
              className="dark:h-10 dark:w-h-10"
            />
              <p className="font-extrabold text-lg text-orange-500">Tai<span className="text-purple-600">AI</span></p>
          </Link>
        </div>
        <div className={cn("block lg:!hidden")}>
          <MobileSidebar />
        </div>
            <div className="flex items-center gap-2">
              {/* <Button 
                onClick={(e) => handleConnectWallet(e) }
                className='bg-gradient-to-tr from-purple-500 to-orange-600'>
                  Connect Wallet
                </Button> */}
            <div className="flex lg:justify-end lg:flex-1 gap-2">
                <SignedIn>
                  <ThemeToggle/>
                <div className="flex gap-2 items-center">
                    <UserButton 
                      afterSwitchSessionUrl="/" 
                      //showName
                      userProfileMode='modal'
                      appearance={{
                        variables:{
                          //colorBackground: 'transparent',
                        }
                      }}
                       />
                </div>
                </SignedIn>

                <SignedOut>
                <SignInButton>
                    <NavLink href="/sign-in">Sign In</NavLink>
                </SignInButton>
                </SignedOut>
            </div>
        </div>
      </nav>
    </div>
  );
}
