'use client'

import * as React from 'react'
import { Home, MessageSquare, Settings, LayoutDashboard, ListCheckIcon, PlusIcon } from 'lucide-react'
import Link from "next/link"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar
} from '@/components/ui/sidebar'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from '../ui/button'
import { useRouter } from 'next/navigation'
import ChatSidebarFooter from '../ChatSidebarFooter'
import ChatSidebarHistory from '../ChatSidebarHistory'
import { useGlobalContext } from '@/hooks/useGlobalContext'
import { useQueryLoading } from '@/hooks/use-query-loading';
import Image from "next/image";
import logo from '@/app/assets/logo/android-chrome-192x192.png'
import { Separator } from '../ui/separator'

const sidebarItems = [
  { icon: Home, label: 'Home', href: '/dashboard' },
]

export function AppSidebar() {
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const { setQueryLoading } = useQueryLoading();

  const { userId, isDataLoaded } = useGlobalContext()

  return (
        <Sidebar 
            //className='group-data-[side=left]:border-r-0 bg-sidebar'
          >
          <SidebarHeader>
        <SidebarMenu>
          <div className='flex flex-row justify-between items-center'>
                        <Link
                        href="/dashboard"
                    
                        className='flex flex-row items-center justify-center gap-2'
                      >
                        <Image 
                          src={logo.src}
                          height={28}
                          width={28}
                          alt={'eagle-ai-logo'}  
                          className="rounded-full"
                        />
                          <p className="font-extrabold text-lg text-orange-500">Tai<span className="text-purple-600">AI</span></p>
                      </Link>
                      
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    type='button'
                    className='p-2 h-fit'
                    onClick={() => {
                      setOpenMobile(false);
                      setQueryLoading(false, []);
                      router.push('/chat');
                      router.refresh();
                    }}
                  >
                    <PlusIcon />
                    </Button>
                </TooltipTrigger>
                <TooltipContent align='end' className='bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600'>
                    New Chat
                </TooltipContent>
              </Tooltip>
          </div>
          <Separator />
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className=''>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
            <SidebarMenuButton asChild>
                <Link href="/dashboard">
                    <Home className='mr-2 h-4 w-4'/>
                      <span>Dashboard</span>
                    </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
            <SidebarMenuButton asChild>
                    <Link href="/chat">
                      <ListCheckIcon className='mr-2 h-4 w-4'/>
                      <span>Recent Chats</span>
                    </Link>
                  </SidebarMenuButton>
              </SidebarMenuItem>
              {
                    !isDataLoaded ? (
                      <>
                        <SidebarMenuItem>
                        <p>Fetching history...</p> 
                        </SidebarMenuItem>
                      </>
                    ):
                    (
                      <>
                        <ChatSidebarHistory userId={userId as string} />
                      </>
                    )
                  }
            </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <ChatSidebarFooter />
      </SidebarFooter>
    </Sidebar>
  )
}