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

const sidebarItems = [
  { icon: Home, label: 'Home', href: '/dashboard' },
]

export function AppSidebar() {
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const { userId, isDataLoaded } = useGlobalContext()

  return (
    <Sidebar className='scrollbar-hide '>
      <SidebarHeader>
        <SidebarMenu>
          <div className='flex flex-row justify-between items-center'>
              <Link href='/chat'>
                <span className="font-semibold text-md text-orange-500">Tai<span className="text-purple-600">AI</span></span>
              </Link>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    type='button'
                    className='p-2 h-fit'
                    onClick={() => {
                      setOpenMobile(false);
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
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className='scrollbar-hide'>
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild>
                    <Link href={item.href}>
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>History</SidebarGroupLabel>
          <SidebarGroupContent>
              {
                !isDataLoaded ? (
                  <>
                    <p>Fetching history...</p> 
                  </>
                ):
                (
                  <>
                    <ChatSidebarHistory userId={userId as string} />
                  </>
                )
              }
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <ChatSidebarFooter />
      </SidebarFooter>
    </Sidebar>
  )
}