import '../globals.css'
import { Inter } from 'next/font/google'
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { auth } from '@clerk/nextjs/server'
import { cookies } from 'next/headers'
import { AppSidebar } from '@/components/gen-ui-v2/Sidebar'
import { GlobaContextProvider } from '@/context/GlobalContext'

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const [session, cookieStore] = await Promise.all([auth(), cookies()]);
  const isCollapsed = cookieStore.get('sidebar:state')?.value !== 'true';

  return (
   <SidebarProvider>
      <GlobaContextProvider>
        <AppSidebar/>
      </GlobaContextProvider>
   </SidebarProvider>
  )
}