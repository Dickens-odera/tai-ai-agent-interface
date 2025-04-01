"use client";

import { useTheme } from 'next-themes';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from '@/components/gen-ui-v2/Sidebar'

export default function ChatSidebarLayout(
    { children, isCollapsed }: { children: React.ReactNode, isCollapsed: boolean }) {

    const { theme } = useTheme();

  return (
    <SidebarProvider 
    defaultOpen={isCollapsed}
    className={`${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]' : '' }`}
    >
      <AppSidebar/>
      <SidebarInset className='flex-1 overflow-hidden flex flex-col mt-4 '>
      {/* <Toaster position="top-center" /> */}
        {children}
      </SidebarInset>
  </SidebarProvider>
  );
}