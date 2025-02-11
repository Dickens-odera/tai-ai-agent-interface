import { DashboardNav } from "@/components/layout/dashboard-nav";
import { navItems } from "@/lib/constants";

import { cn } from "@/lib/utils";
import {ScrollArea, ScrollBar} from '@/components/ui/scroll-area'

export default function Sidebar() {
    return (
      
      <nav
      //bg-[#00BF63]/5 dark:bg-[#00BF63]/20
        className={cn(`relative hidden h-full border-r  lg:block w-72 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] overflow-scroll scrollbar-hide`)}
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