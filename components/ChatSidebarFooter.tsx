"use client"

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
import { ChevronUp, FlaskRoundIcon, LogOut, Moon, Settings, Sun, ZapIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { ThemeToggle } from '@/components/sidebar-toggle'
import { SignedIn, SignOutButton, UserButton } from '@clerk/nextjs'
import Link from 'next/link'

function ChatSidebarFooter() {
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
                  {/* <DropdownMenuItem className='cursor-pointer' asChild>
                    <Link href='/dashboard/billing'>
                        <div className='flex flex-row items-center justify-normal gap-2'>
                            <ZapIcon className='mr-2 size-4'/>
                            <p>Upgrade</p>
                        </div>
                    </Link>
                </DropdownMenuItem> */}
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
                {/* <DropdownMenuSeparator /> */}
                  <DropdownMenuItem className="cursor-pointe" asChild>
                    <SignedIn>
                      <div className='flex flex-row items-center justify-normal gap-2'>
                        {/* <UserButton showName={false}/> */}
                        <div className='flex flex-row gap-2 items-center justify-center'>
                          <LogOut className='ml-2 mr-2 size-4'/>
                          <div className='text-sm'>
                          <SignOutButton 
                            signOutOptions={{
                              redirectUrl: '/chat'
                            }}/>
                          </div>
                        </div>
                        {/* <p>Profile</p> */}
                      </div>
                    </SignedIn>
                  </DropdownMenuItem>       
                </DropdownMenuContent>
            </DropdownMenu>
        </SidebarMenuItem>
    </SidebarMenu>
  )
}

export default ChatSidebarFooter