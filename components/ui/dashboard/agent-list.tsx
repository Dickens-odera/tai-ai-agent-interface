import React from 'react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@radix-ui/react-scroll-area'

function AgentList() {
  return (
    <ScrollArea>
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="flex flex-col items-start justify-start gap-2 text-center">
            <h2 className='text-center items-center font-bold mb-10'>Explore EagleAI Agents</h2>
            <div className='grid 2xl:grid-cols-3 grid-cols-1 sm:grid-cols-2 gap-2'>
                <div className='col-span-1  rounded-md p-4 bg-slate-50 items-center justify-center mb-6'>
                    <h3>Market Analyst</h3>
                    <p className='text-center mb-3'>Understand the curent crypto data with the power of AI driven data</p>
                    <Button className='w-[80%] mx-auto'>
                        Explore
                    </Button>
                </div>

                <div className='col-span-1  rounded-md p-4 bg-slate-50 items-center justify-center mb-6'>
                    <h3>Portfolio Analyst</h3>
                    <p>Understand the curent crypto data with the power of AI driven data</p>
                    <Button className='w-[80%] mx-auto'>
                        Explore
                    </Button>
                </div>

                <div className='col-span-1  rounded-md p-4 bg-slate-50 items-center justify-center mb-6'>
                    <h3>Sentiment Analyst</h3>
                    <p>Understand the curent crypto data with the power of AI driven data</p>
                    <Button className='w-[80%] mx-auto'>
                        Explore
                    </Button>
                </div>

                <div className='col-span-1  rounded-md p-4 bg-slate-50 items-center justify-center mb-6'>
                    <h3>Trade Assistant</h3>
                    <p>Understand the curent crypto data with the power of AI driven data</p>
                    <Button className='w-[80%] mx-auto'>
                        Explore
                    </Button>
                </div>

                <div className='col-span-1  rounded-md p-4 bg-slate-50 items-center justify-center mb-6'>
                    <h3>Risk Management Assistant</h3>
                    <p>Understand the curent crypto data with the power of AI driven data</p>
                    <Button className='w-[60%] mx-auto'>
                        Explore
                    </Button>
                </div>
            </div>
        </div>
    </div>
    </ScrollArea>
  )
}

export default AgentList