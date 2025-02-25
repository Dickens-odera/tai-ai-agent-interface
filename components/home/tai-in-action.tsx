'use client'

import { BrainIcon, MoveRight, ChartSpline, MoveDown, CheckIcon, Rocket, ChartCandlestick, Cog    } from "lucide-react";
import { useClientMediaQuery } from '@/hooks/use-client-media-query';
import { motion } from "framer-motion"
//import demo from '@/app/assets/demos/tai_chat_demo_v1.mp4';

export default function TaiInAction() {
    const isMobile = useClientMediaQuery('(max-width: 600px)')

  return (
    <section className="w-[90%] lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-28 sm:pt-10 2xl:pt-32 transition-all animate-in" id="how-it-works">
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
        <h2 className="font-bold text-xl mb-0 text-orange-600">
         See TaiGPT in Action
        </h2>
      </div>
      <div className="justify-center items-center flex">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-24"
            >
            Discover the power of Tai AI agent in navigating the complexities of the crypto market, delivering tailored insights and intelligent responses designed specifically for the ever-evolving world of cryptocurrency
        </p>
      </div>

      <div 
      className="w-full justify-center items-center flex bg-inherit border-none"
      style={{ 
        position: "relative",
        //paddingBottom: '56.25%' ,
        height:  isMobile ? 200: 500,
        width: isMobile ? 300: 800,
        margin: "auto",
        backgroundColor: "inherit",
        border: "none",
        padding: 0,
        overflow: "hidden",
        scrollPadding:  0,
        //frameBorder="0" allowFullScreen  style={{position: "absolute", top: 0, left: 0, width: "100%", height: "100%"}}
        }}>

            <iframe 
                //className="absolute w-full h-full"
                width={"100%"}
                height={"100%"}
                allowFullScreen
                color="transparent"
                className=""
                //src="https://www.loom.com/embed/6108bb2965a04e65afe483b0b821484a?sid=aed19cc9-419d-482e-9ac8-8b1ebd20e6f7"
                //src="https://www.loom.com/embed/5587a1422d474f8cb39110b244f6dbc7?sid=27a87352-aadd-40a8-95e4-7f3565375c0d" 
                //src="https://www.loom.com/embed/13c774059da442d68401ce651304a5ff?sid=5a875251-d788-47a2-b7d2-c6b57db0475b"
                //src="https://www.loom.com/embed/a169fcb3f1714ffbbb677a1903e3cdcc?sid=0be2fb04-7c04-46bc-ac1a-42cd4e96f73b"
                src='https://www.loom.com/embed/8b5a6356c2c542b7a9646fd6bb623283?sid=8ebdeb17-6b88-4916-9509-3f3984074895'
                //src={demo}
                frameBorder={0}
                >
            </iframe>
        </div>
    </section>
  );
}
