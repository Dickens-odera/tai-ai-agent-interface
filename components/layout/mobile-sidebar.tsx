"use client";
import { DashboardNav } from "@/components/layout/dashboard-nav";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/constants";
import { MenuIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import logo from '@/app/assets/logo/android-chrome-192x192.png'
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import MainMobileNav from "../mobile-nav";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {

}

export function MobileSidebar({ className }: SidebarProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
          <VisuallyHidden.Root>
            <SheetTitle>
              Sidebar
            </SheetTitle>
        </VisuallyHidden.Root>
        <SheetTrigger asChild>
          <MenuIcon />
        </SheetTrigger>
        <SheetContent side="left" className="!px-0">
          <div className="space-y-4 py-4">
            <div className="px-3 py-2">
              <div className="flex flex-row gap-0 items-center justify-start">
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
              <p className="font-extrabold text-lg text-orange-500">Tai<span className="text-purple-600">AI</span></p>
          </Link>
                {/* <Image 
                src={logo.src}
                height={28}
                width={28}
                alt={'eagle-ai-logo'}  
                className="dark:h-10 dark:w-h-10"
                />

                <h2 className="mb-2 px-2 text-lg font-semibold tracking-tight text-orange-500">
                    Tai<span className="text-purple-600">AI</span>
                </h2> */}
              </div>
              <div className="space-y-1">
                <DashboardNav items={navItems} setOpen={setOpen} />
               
              </div>
              
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}