'use client'

import React, {Dispatch, SetStateAction } from 'react';
import { cn } from "@/lib/utils";
import Link from "next/link";
import { NavItem } from '@/lib/constants';
import { usePathname } from 'next/navigation';
import { Icons } from "@/lib/shared/icons";

interface MainMobileNavProps {
  items: NavItem[];
  setOpen?: Dispatch<SetStateAction<boolean>>;
}


export default function MainMobileNav({ items, setOpen }: MainMobileNavProps) {
    const path = usePathname();

  return (
    <nav className="grid items-start gap-1 2xl:gap-2">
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
                  path === item.href ? "bg-gray-300 text-primary dark:text-white" : "transparent",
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
    </nav>
  );
}
