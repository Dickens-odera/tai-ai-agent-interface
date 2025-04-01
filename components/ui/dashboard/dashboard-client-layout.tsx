"use client";

import { useTheme } from 'next-themes';
import { Toaster } from 'sonner';
import Sidebar from "@/components/layout/sidebar";

export default function DashbaordClientLayout({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();

  return (
              <div 
                className="flex h-screen overflow-hidden scrollbar-hide"
                >
                <Sidebar />
                <main 
                    className={`w-full pt-2 ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]' : '' }`}
                    >
                        {children}
                        <Toaster />
                </main>
            </div>
  );
}