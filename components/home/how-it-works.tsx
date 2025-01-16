'use client'

import { BrainIcon, MoveRight, ChartSpline, MoveDown  } from "lucide-react";
import { useClientMediaQuery } from '@/hooks/use-client-media-query';

export default function HowItWorks() {
    const isMobile = useClientMediaQuery('(max-width: 600px)')

  return (
    <section className="py-24 relative overflow-hidden" id="how-it-works">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
      <div className="flex items-center justify-center w-full pb-6">
        <h2 className="font-bold text-xl uppercase mb-8 text-orange-600">
          How it works
        </h2>
      </div>
      <div className="justify-center items-center flex">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-24"
            >
            Eagle AI ensures seamless, intelligent, and efficient trade execution through a structured process that combines AI-driven market analysis, automation, and real-time market execution.        
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 lg:gap-24">
        <div className="flex flex-col gap-4">
            <BrainIcon size={64} strokeWidth={0.5} />
          <p className="text-center font-medium">Explore</p>
        </div>
        {
            !isMobile ? (
                <>
                    <MoveRight size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            ): (
                <>
                    <MoveDown size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            )
        }
        <div className="flex flex-col gap-4">
          <p className="flex items-center justify-center">
            <BrainIcon size={64} strokeWidth={0.5} />
          </p>
          <p className="text-center font-medium">Analyze ✨</p>
        </div>
        {
            !isMobile ? (
                <>
                    <MoveRight size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            ): (
                <>
                    <MoveDown size={64} strokeWidth={0.5} className="text-orange-500" />
                </>
            )
        }
        <div className="flex flex-col gap-4">
                <ChartSpline size={64} strokeWidth={0.5} />
          <p className="text-center font-medium">Trade</p>
        </div>
      </div>
    </section>
  );
}
