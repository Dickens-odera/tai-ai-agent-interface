'use client'

import { SignedIn, SignedOut, SignInButton, SignOutButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { NavigationMenuDemo } from "./navigation-menu";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { useClientMediaQuery } from '@/hooks/use-client-media-query';
import { DashboardNav } from "@/components/layout/dashboard-nav";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { homePageMobileNavItems, navItems } from "@/lib/constants";
import { MenuIcon } from "lucide-react";
import { useState } from "react";
import logo from '@/app/assets/logo/android-chrome-192x192.png'
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import MainMobileNav from "../mobile-nav";
import { Separator } from "@radix-ui/react-separator";
import { useTheme } from 'next-themes';
import { ThemeToggle } from "../theme/theme-toggle";

export const NavLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  return (
    <Link
      href={href}
      className="group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2  dark:hover:text-orange-500 text-sm font-medium transition-colors duration-200 text-gray-600 dark:text-gray-400 hover:text-orange-500 hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
    >
      {children}
    </Link>
  );
};

export default function Header() {
  const scrollPosition = useScrollPosition()
  const isMobile = useClientMediaQuery('(max-width: 600px)')
  const [open, setOpen] = useState(false);
  const {theme} = useTheme()

  return (
    <nav className={`sticky top-0 z-50 transition-shadow  flex items-center justify-between px-8 py-4  ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''}
    mx-auto ${scrollPosition > 0 ? 'rounded-lg shadow-lg bg-opacity-70 backdrop-blur-3xl backdrop-filter': 'shadow-none'}`}>
      <div className="flex container items-center justify-center mx-auto">
      <div className="flex lg:flex-1">
        <NavLink href="/">
          <span className="flex items-center gap-2 shrink-0 ">
            <Image
              src="/favicon.ico"
              alt="EagleAI Logo"
              width={32}
              height={32}
              className="hover:rotate-12 transform transition duration-200 ease-in-out"
            />
            <span className="font-extrabold text-lg text-orange-500">Tai<span className="text-purple-600">AI</span></span>
          </span>
        </NavLink>
      </div>
      <div className="flex lg:justify-center gap-2 lg:gap-12 lg:items-center">
        {/* <NavLink href="/#how-it-works">How It Works</NavLink>
        
        <NavLink href="/#pricing">Pricing</NavLink> */}
        {
          isMobile  ? (
            <>
            <div className="flex flex-row items-center justify-between gap-2 ">
            <div className="flex lg:justify-end lg:flex-1">
            <SignedIn>
            <div className="flex flex-row items-center justify-between gap-2">
              <NavigationMenu>
                <NavigationMenuList>
                <NavigationMenuItem>
                  <Link 
                  
                    href="/dashboard" legacyBehavior passHref>
                      <NavigationMenuLink className={`${navigationMenuTriggerStyle()} transition-colors bg-inherit duration-200 hover:text-orange-500
                          text-purple-600`}>
                          Dashboard
                      </NavigationMenuLink>
                  </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
           
              <UserButton afterSwitchSessionUrl="/" showName={false}/>
              <ThemeToggle/>
            </div>
          </SignedIn>

        <SignedOut>
        
          <SignUpButton>
            <NavLink href="/sign-up">Sign Up</NavLink>
          </SignUpButton>
          <SignInButton>
            <NavLink href="/sign-in">Sign In</NavLink>
          </SignInButton>

          <ThemeToggle/>
        </SignedOut>
    
      </div>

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
            <div className={`space-y-4 py-4 ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''} h-full overflow-scroll scrollbar-hide`}>
              <div className="px-3 py-2">
              <span className="flex items-center gap-2 shrink-0 ">
            <Image
              src="/favicon.ico"
              alt="EagleAI Logo"
              width={32}
              height={32}
              className="hover:rotate-12 transform transition duration-200 ease-in-out"
            />
            <span className="font-extrabold text-lg text-orange-500">Tai<span className="text-purple-600">AI</span></span>
          </span>
          <Separator className="max-xl:my-4 my-1 2xl:my-6 text-gray-500"  color='gray'/>
                <div className="space-y-1">
                  <MainMobileNav items={homePageMobileNavItems} setOpen={setOpen} />
                 
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
            </div>

            </>
          ): (
              <>

                <NavigationMenuDemo />
              </>
          )
        }
        {/* <NavigationMenuDemo /> */}
      </div>

      {
        !isMobile && (
          <>
          <div className="flex lg:justify-end lg:flex-1 gap-1">
        <SignedOut>
          <SignUpButton>
            <NavLink href="/sign-up">Sign Up</NavLink>
          </SignUpButton>
          <SignInButton>
            <NavLink href="/sign-in">Sign In</NavLink>
          </SignInButton>
        </SignedOut>
        <ThemeToggle/>
        <SignedIn>
          <UserButton afterSwitchSessionUrl="/" showName={false}/>
        </SignedIn>
      </div>
          </>
        )
      }
      </div>

    </nav>
  );
}
