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
  return (
    <div className="sticky top-0 z-50 left-0 right-0 supports-backdrop-blur:bg-background/60 border-b bg-background/95 backdrop-blur">
      <nav className="h-14 flex items-center justify-between px-4">
        <div className="hidden lg:block">
          <Link
            href="/"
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
              <p className="font-extrabold text-lg text-orange-500">Eagle<span className="text-purple-600">AI</span></p>
          </Link>
        </div>
        <div className={cn("block lg:!hidden")}>
          <MobileSidebar />
        </div>

            <div className="flex items-center gap-2">
            <div className="flex lg:justify-end lg:flex-1">
                <SignedIn>
                <div className="flex gap-2 items-center">
                    <UserButton 
                      afterSwitchSessionUrl="/" 
                      showName
                      userProfileMode='modal'
                      userProfileProps={{
                        appearance: {
                          variables: {
                            colorBackground: "red",
                          }
                        }
                      }}
                      appearance={{
                        variables:{
                          colorBackground: "#ffffff",
                          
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
