import '../globals.css'
import { Inter } from 'next/font/google'
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { auth } from '@clerk/nextjs/server'
import { cookies } from 'next/headers'
import { AppSidebar } from '@/components/gen-ui-v2/Sidebar'
import { GlobalContextProvider } from '@/context/GlobalContext'
import Script from 'next/script';
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from 'sonner'

export const experimental_ppr = true;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const [session, cookieStore] = await Promise.all([auth(), cookies()]);
  const isCollapsed = cookieStore.get('sidebar:state')?.value !== 'true';

  return (
    <>
      {/* <Script
        src="https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js"
        strategy="beforeInteractive"
      /> */}
      
      <ClerkProvider 
        waitlistUrl="/waitlist"
        appearance={{
          variables: {
            colorPrimary: '#f97316'
          },
          layout: {
            socialButtonsPlacement: 'bottom',
            shimmer: true,
            socialButtonsVariant: "iconButton"
          }
        }}>
          <GlobalContextProvider>
                  <SidebarProvider 
                    defaultOpen={isCollapsed}
                    //className='bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]'
                    >
                      <AppSidebar/>
                      <SidebarInset className='flex-1 overflow-hidden flex flex-col mt-4 '>
                      {/* <Toaster position="top-center" /> */}
                        {children}
                      </SidebarInset>
                  </SidebarProvider>
                </GlobalContextProvider>
        </ClerkProvider>
          
    </>

   
  )
}