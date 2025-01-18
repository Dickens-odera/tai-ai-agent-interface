'use client'

import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { NavigationMenuDemo } from "./navigation-menu";
import { useScrollPosition } from "@/hooks/use-scroll-position";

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
      className="group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-orange-500 hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
    >
      {children}
    </Link>
  );
};

export default function Header() {
  const scrollPosition = useScrollPosition()

  return (
    <nav className={`sticky top-0 z-50 transition-shadow  flex items-center justify-between px-8 py-4  bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]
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
            <span className="font-extrabold text-lg text-orange-500">Eagle<span className="text-purple-600">AI</span></span>
          </span>
        </NavLink>
      </div>
      <div className="flex lg:justify-center gap-2 lg:gap-12 lg:items-center">
        {/* <NavLink href="/#how-it-works">How It Works</NavLink>
        
        <NavLink href="/#pricing">Pricing</NavLink> */}
        
        <NavigationMenuDemo />
      </div>

      <div className="flex lg:justify-end lg:flex-1">
        <SignedIn>
          <UserButton afterSwitchSessionUrl="/" showName={false}/>
        </SignedIn>

        <SignedOut>
          <SignUpButton>
            <NavLink href="/sign-up">Sign Up</NavLink>
          </SignUpButton>
          <SignInButton>
            <NavLink href="/sign-in">Sign In</NavLink>
          </SignInButton>
        </SignedOut>
      </div>
      </div>

    </nav>
  );
}
