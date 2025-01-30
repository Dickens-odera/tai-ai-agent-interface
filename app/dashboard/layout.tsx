import DashboardHeader from "@/components/layout/dashboard-header";
import Sidebar from "@/components/layout/sidebar";
import type { Metadata } from "next";
//import ThemeProvider from "@/components/layout/ThemeToggle/theme-provider";
//import Providers from "@/components/layout/providers";
//import {auth} from '@/auth'
//import { ToastContainer, toast } from 'react-toastify';
//import 'react-toastify/dist/ReactToastify.css';
import { Toaster } from "@/components/ui/toaster";
import { EndspointsContext } from "@/utils/agent";

export const metadata: Metadata = {
    title: "TaiAI | Gain the edge in crypto trading with AI-powered crypto trading and market insights.",
    description: "Gain the edge in crypto trading with AI-powered insights.",
    keywords: "AI, crypto, crypto-trading"
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  //const session = await auth()
  return (
    <>
      
        {/* <ThemeProvider 
              attribute="class" 
              defaultTheme="system" 
              enableSystem
              >
              <Header />
          
          <div 
              className="flex h-screen overflow-hidden"
              >
              <Sidebar />
              <main 
                  className="w-full pt-16"
                  >
                      {children}
              </main>
          </div>
          </ThemeProvider> */}
   
          <DashboardHeader />
          <div 
            className="flex h-screen overflow-hidden"
            //bg-gradient-to-r from-[#69e4de] via-[#FDC707] to-[#F00FDA] text-white bg-[#4B49AC]/5
            >
            <Sidebar />
            <main 
            //dark:#191C24
                className="w-full pt-16 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"
                >
                    <EndspointsContext>{children}</EndspointsContext>
                    {/* <ToastContainer /> */}
                    <Toaster />
            </main>
        </div>
    </>
  );
}
