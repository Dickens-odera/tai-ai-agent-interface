import DashboardHeader from "@/components/layout/dashboard-header";
import Sidebar from "@/components/layout/sidebar";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { EndpointsContext } from "@/app/ai/agent";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { GlobalContextProvider } from "@/context/GlobalContext";

export const metadata: Metadata = {
    title: "TaiAI | Gain the edge in crypto trading with AI-powered crypto trading and market insights.",
    description: "Gain the edge in crypto trading with AI-powered insights.",
    keywords: "AI, crypto, crypto-trading"
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode,
}) {
  return (
    <>   
    {/* <ThemeProvider 
        attribute="class"
        defaultTheme="light"
        enableSystem={true}
        disableTransitionOnChange={true}
        >

    </ThemeProvider> */}

    <GlobalContextProvider>
      <DashboardHeader />
              <div 
                className="flex h-screen overflow-hidden scrollbar-hide"
                >
                <Sidebar />
                <main 
                //dark:#191C24
                    className="w-full pt-2 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px]"
                    >
                        <EndpointsContext>
                          {children}
                        </EndpointsContext>
                        {/* <ToastContainer /> */}
                        <Toaster />
                </main>
            </div>
    </GlobalContextProvider>



    </>
  );
}
