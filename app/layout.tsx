import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { IBM_Plex_Sans as FontSans } from "next/font/google";
//import { Toaster } from "@/components/ui/toaster";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/home/header";
import MouseMoveEffect from "@/components/mouse-move-effect";
import { BackgroundAnimationV2 } from "@/components/home/backgrounds/background-animation";
import { SmoothScrollWrapper } from "@/components/home/SmoothScrollWrapper";
import { Toaster } from 'sonner'
import { ThemeProvider } from "@/components/theme/theme-provider";
import { GlobalContextProvider } from "@/context/GlobalContext";

const fontSans = FontSans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans",
});


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TaiAI | Gain the edge in crypto trading with AI-powered crypto trading and market insights.",
  description: "Gain the edge in crypto trading with AI-powered insights.",
  keywords: "AI, crypto, crypto-trading, DeFAI, intelligentTrading"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
        
    <ClerkProvider 
      waitlistUrl="/waitlist"
      afterSignOutUrl={'/sign-in'}
      signInUrl='/sign-in'
      signUpUrl='/sign-up'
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
      <html lang="en" suppressHydrationWarning>
        <body
          //className={`${geistSans.variable} ${geistMono.variable} antialiased`}
          className={cn(
            "min-h-screen bg-background font-sans antialiased",
            fontSans.variable
          )}
        >
           {/* <Header /> */}
           <ThemeProvider 
                  attribute="class"
                  defaultTheme="light"
                  enableSystem={true}
                  disableTransitionOnChange={true}
            >
               <GlobalContextProvider>
                <main>
                  {/* <MouseMoveEffect/> */}
                
                  {/* <BackgroundAnimationV2 /> */}
                  
                
                {/* <SmoothScrollWrapper> */}
                <Toaster position="top-center" />
                      {children}
                    {/* </SmoothScrollWrapper> */}
                </main>
               </GlobalContextProvider>
              
              </ThemeProvider>
            {/* <Toaster /> */}
        </body>
      </html>
    </ClerkProvider>
  );
}
