"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { SignedIn } from "@clerk/nextjs"
import { useTheme } from "next-themes"

const components: { title: string; href: string; description: string, externalTarget: boolean }[] = [
  {
    title: "Ambassadors",
    externalTarget: false,
    href: "/ambassadors",
    description:
      "Join our Ambassador Program",
  },
  {
    title: "Legal",
    externalTarget: true,
    href: "https://docs.ajirapay.finance/legal",
    description:
      "Learn More",
  },
  {
    title: "Privacy Policy",
    externalTarget: true,
    href: "https://docs.ajirapay.finance/legal/terms-of-use",
    description:
      "Learn More",
  },
  {
    title: "TaiAi Token",
    externalTarget: false,
    href: "/#",
    description:
      "Coming Soon.",
  },
  // {
  //   title: "Products",
  //   externalTarget: false,
  //   href: "/#",
  //   description: "Coming Soon.",
  // },
  {
    title: "Light Paper",
    externalTarget: false,
    href: "/#",
    description: "Coming Soon.",
  },
  // {
  //   title: "Partner Portal",
  //   externalTarget: false,
  //   href: "/#",
  //   description: "Coming Soon.",
  // },
  // {
  //   title: "Investor Portal",
  //   externalTarget: false,
  //   href: "/#",
  //   description: "Coming Soon.",
  // },
]

export function NavigationMenuDemo() {
  const {theme} = useTheme()

  return (
    <NavigationMenu>
      <NavigationMenuList>
      <NavigationMenuItem>
            <Link href="/#products" legacyBehavior passHref>
                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} transition-colors bg-inherit duration-200 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500`}>
                    Products
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
      <NavigationMenuItem>
            <Link href="/#how-it-works" legacyBehavior passHref>
                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} transition-colors bg-inherit duration-200 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500`}>
                    How It Works
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
            <Link href="/#features" legacyBehavior passHref>
                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} transition-colors bg-inherit duration-200 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500`}>
                    Features
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
            <Link href="/#agents" legacyBehavior passHref>
                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} transition-colors bg-inherit duration-200 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500`}>
                    Agents
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
            <Link href="/#developers" legacyBehavior passHref>
                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} transition-colors bg-inherit duration-200 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500`}>
                    Developers
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
            <Link href="/#pricing" legacyBehavior passHref>
                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} transition-colors bg-inherit duration-200 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500`}>
                    Pricing
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>

        {/* <NavigationMenuItem>
          <NavigationMenuTrigger className="transition-colors bg-inherit duration-200 text-gray-600 hover:text-orange-500">Agents</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-4">
                <NavigationMenuLink asChild>
                   
                  <a
                    className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                    href="/#"
                  >
                    
                    <div className="mb-2 mt-4 text-lg font-medium">
                      TaiAi Agents
                    </div>
                    <p className="text-sm leading-tight text-muted-foreground">
                      Tai comes with an array of helper agents for your use-cases
                    </p>
                  </a>
                </NavigationMenuLink>
              </li>
              <ListItem href="/#" title="Trade Agent">
                Coming Soon.
              </ListItem>
              <ListItem href="/#" title="Market Analyst Agent">
                Coming Soon.
              </ListItem>
              <ListItem href="/#" title="Sentiment Analyst Agent">
                Coming Soon.
              </ListItem>
              <ListItem href="/#" title="Portfolio Tracker Agent">
                Coming Soon.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem> */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="transition-colors duration-200 text-gray-600 dark:text-gray-400 hover:text-orange-500 bg-inherit dark:hover:text-orange-500">Company</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                  target={component.externalTarget ? "_blank": "_self"}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <SignedIn>
            <NavigationMenuItem>
            <Link href="/dashboard" legacyBehavior passHref>
                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} transition-colors bg-inherit duration-200 hover:text-orange-500
                    text-purple-600`}>
                    Dashboard
                </NavigationMenuLink>
            </Link>
            </NavigationMenuItem>
        </SignedIn>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
