"use client"

import { DashboardNav } from "@/components/layout/dashboard-nav";
import { navItems } from "@/lib/constants";

import { cn } from "@/lib/utils";
import {ScrollArea, ScrollBar} from '@/components/ui/scroll-area'
import { useTheme } from 'next-themes';

export default function Sidebar() {
  const {theme} = useTheme()

    return (
      
      <nav
      //bg-[#00BF63]/5 dark:bg-[#00BF63]/20
        className={cn(`relative hidden h-full border-r  lg:block w-72  overflow-scroll scrollbar-hide ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''}`)}
        //
      >
        <div className="space-y-4 py-4">
          <div className="px-3 py-2">
            <div className="space-y-1">
              {/* <h2 className="mb-2 px-4 text-xl font-semibold tracking-tight">
                EagleAI
              </h2> */}
              <DashboardNav items={navItems} />
            </div>
          </div>
        </div>
      </nav>
    );
  }