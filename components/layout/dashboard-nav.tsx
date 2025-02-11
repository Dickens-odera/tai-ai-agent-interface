"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icons } from "@/lib/shared/icons";
import { cn } from "@/lib/utils";
import { NavItem } from "@/lib/constants";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import {Separator} from '@/components/ui/separator'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import Image from "next/image";
import Logo from '@/app/assets/logo/apple-touch-icon.png';
import { SignedIn, SignedOut, SignInButton, useAuth, UserButton } from "@clerk/nextjs";
import { useClientMediaQuery } from '@/hooks/use-client-media-query';
import { useCheckActiveSubscription } from "@/hooks/use-check-subscription";

interface DashboardNavProps {
  items: NavItem[];
  setOpen?: Dispatch<SetStateAction<boolean>>;
}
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

export function DashboardNav({ items, setOpen }: DashboardNavProps) {
  const path = usePathname();
  const isMobile = useClientMediaQuery('(max-width: 600px)')
  const [isSubScribed, setIsSubscribed] = useState<boolean>(false);
  const [isCheckingSubscription, setIsCheckingSubscription] = useState<boolean>(true);

  const {userId} = useAuth();

  if (!items?.length) {
    return null;
  }

  const checkSubscription = async() =>{
    const hasActiveSubscrition = await useCheckActiveSubscription(userId!);
    setIsSubscribed(hasActiveSubscrition);
    setIsCheckingSubscription(false);
  }

  useEffect(() =>{
    checkSubscription();
  },[userId])

  return (
    <nav className="grid items-start gap-1 2xl:gap-2 overflow-scroll h-full scrollbar-hide">
      {items.map((item, index) => {
        const Icon = Icons[item.icon || "arrowRight"];
        return (
          item.href && (
            <Link
              key={index}
              href={item.disabled ? "/" : item.href}
              onClick={() => {
                if (setOpen) setOpen(false);
              }}
            >
              <span
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                  path === item.href ? "bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white dark:bg-[#0F0F12]  dark:text-orange-600" : "transparent",
                  item.disabled && "cursor-not-allowed opacity-80",
                )}
                //bg-[#4B49AC]
              >
                <Icon className="mr-2 h-4 w-4" />
                <span>{item.title}</span>
              </span>
            </Link>
          )
        );
      })}

      {
        isMobile &&(
            <>
             <div className="flex items-center gap-2 w-full">
                <div className="flex lg:justify-start lg:flex-1">
                    <SignedIn>
                    <div className="cursor-pointer group w-full flex items-center rounded-md px-3 py-2 gap-2 font-medium text-sm  hover:bg-accent hover:text-accent-foreground">
                        
                        <UserButton afterSwitchSessionUrl="/" />
                        <span className="">Profile</span>
                    </div>
                    </SignedIn>

                    <SignedOut>
                    <SignInButton>
                        <NavLink href="/sign-in">Sign In</NavLink>
                    </SignInButton>
                    </SignedOut>
                </div>
        </div>
            </>
        )
      }

      <Separator className="max-xl:my-4 my-1 2xl:my-6" />

      {/* <span className="cursor-pointer group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
        <Settings className="mr-2 h-4 w-4" />
        Settings
        
      </span> */}
      

        {/* <LogOut className=" group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground mr-2 h-4 w-4"/>  <span>Sign Out</span> */}
        {/* <Separator className="my-3" /> */}

        {
          !isCheckingSubscription && !isSubScribed && (
            <>
            <Card
                  //className="bg-muted/50 relative mt-8 flex flex-col justify-center items-center"
                  className="mt-8 flex flex-col justify-center items-center bg-[#000000] text-white shadow-inner bg-opacity-100"
                >
                      <CardHeader 
                        //className="mt-8 flex justify-center items-center pb-2"
                        >
                        <CardTitle className="relative grid gap-4 place-items-center font-bold">
                          <span 
                                className='bg-white w-auto h-auto overflow-hidden text-white font-semibold rounded-full'
                                >
                                    <Image
                                      src={Logo.src}
                                      alt='eagle-ai-logo'
                                      className="absolute -top-12 left-12 right-12 bottom-0 w-12 h-12 content-center aspect-square object-cover rounded-full"
                                      width={60}
                                      height={60}
                                    />
                            </span> 
                            <span
                                className='text-white font-bold'
                            >
                                Get More Units
                            </span>
                        </CardTitle>
                    
                      </CardHeader>

                      <CardContent className="text-center pb-2 text-gray-400 text-sm">
                        <p>
                          Upgrade to Pro to enjoy more features
                        </p>
                      </CardContent>

                      <CardFooter>
                          <Button className="w-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white">
                            <Link href="/#pricing">Upgrade</Link>
                          </Button>
                      </CardFooter>
            </Card>
            </>
          )
        }

    </nav>
  );
}
