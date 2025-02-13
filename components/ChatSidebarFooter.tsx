"use client"

import { useGlobalContext } from '@/hooks/useGlobalContext'
import React from 'react'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from './ui/sidebar'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { ChevronUp, Moon, Settings, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

function ChatSidebarFooter() {
    const {isDataLoaded, isProUser, userId } = useGlobalContext()
    const { setTheme, theme } = useTheme();

  return (
    <SidebarMenu>
        <SidebarMenuItem>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <SidebarMenuButton className="data-[state=open]:bg-sidebar-accent bg-sidebar data-[state=open]:text-sidebar-accent-foreground h-10 hover:bg-background border-t border-border">
                        <Settings className='size-4 mr-2'/>
                        <span className='truncate'>Settings</span>
                        <ChevronUp className='ml-auto'/>
                    </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                    side='top'
                    className="w-[--radix-popper-anchor-width]"
                >
                    <DropdownMenuItem
                        className="cursor-pointer"
                        onSelect={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    >
                {theme === 'light' ? (
                  <Moon className="mr-2 size-4" />
                ) : (
                  <Sun className="mr-2 size-4" />
                )}
                Switch Theme
                </DropdownMenuItem> 
                <DropdownMenuSeparator />
              {/* <DropdownMenuItem asChild>
                <button
                  type="button"
                  className="w-full cursor-pointer flex items-center"
                  //onClick={() => setIsApiKeysModalOpen(true)}
                >
                  Test
                </button>
              </DropdownMenuItem>        */}
                </DropdownMenuContent>
            </DropdownMenu>
        </SidebarMenuItem>
    </SidebarMenu>
  )
}

export default ChatSidebarFooter