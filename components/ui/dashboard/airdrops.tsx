import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

function Airdrops() {
  return (
    <>
        <div className='mx-auto max-w-7xl overflow-scroll scrollbar-hide h-full'>
            <div className='w-full'>
                <CardHeader>
                    <CardTitle>Airdrops</CardTitle>
                    <CardDescription>Explore available $TaiAi Airdrop Campaigns.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Airdrops Coming Soon</p>
                </CardContent>
            </div>
        </div>
    </>
  )
}

export default Airdrops