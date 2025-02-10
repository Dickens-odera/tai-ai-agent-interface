'use client'

import * as React from 'react'
import { Home, MessageSquare, Settings, LayoutDashboard, ListCheckIcon } from 'lucide-react'
import Link from "next/link"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '@/components/ui/sidebar'

const sidebarItems = [
  { icon: Home, label: 'Home', href: '/dashboard' },
  { icon: ListCheckIcon, label: 'History', href: '/chat' },
]

export function AppSidebar() {
  return (
    <Sidebar className=''>
      <SidebarHeader>
        <h2 className="font-semibold text-lg text-orange-500">Tai<span className="text-purple-600">AI</span></h2>
      </SidebarHeader>
      <SidebarContent>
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
      </SidebarContent>
    </Sidebar>
  )
}