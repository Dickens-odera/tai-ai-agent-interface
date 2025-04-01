import DashboardHeader from "@/components/layout/dashboard-header";
import Sidebar from "@/components/layout/sidebar";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { EndpointsContext } from "@/app/ai/agent";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { GlobalContextProvider } from "@/context/GlobalContext";
import DashbaordClientLayout from "@/components/ui/dashboard/dashboard-client-layout";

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

    <GlobalContextProvider>
      <DashboardHeader />
      <DashbaordClientLayout>
          <EndpointsContext>
              {children}
          </EndpointsContext>
      </DashbaordClientLayout>
    </GlobalContextProvider>
    {/* </ThemeProvider>  */}
    </>
  );
}
