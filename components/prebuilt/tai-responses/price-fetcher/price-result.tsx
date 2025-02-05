//"use client"

import React, { JSX } from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import { Button } from '@/components/ui/button';

interface TickerPriceProps{
    symbol?: string;
    price?: any
}

interface Props {
    content: TickerPriceProps;
  }

function PriceResultComponent(props: Props): JSX.Element {
    // console.log(content)
    // if(!content){
    //     return null;
    // }
    // if (!content) {
    //     return (
    //         <div className='flex items-center justify-center p-4 bg-gradient-to-tr from-purple-500 via-orange-600 to-pink-500 rounded-lg mb-10'>
    //         <div className='flex fex-col gap-2'>
    //             <div className='flex flex-row items-center justify-center'>
    //                 <p className='text-2xl font-bold text-black'>105,45394</p>
    //             </div>
    //             <div className='flex items-center justify-center'>
    //                 <p className='text-white'>BTC</p>
    //             </div>
    //             <div className='flex items-center justify-center'>
    //                 <Button>Trade</Button>
    //             </div>
    //         </div>
    //     </div>
    //     )
    //   }

  return (
    <div className='flex items-center justify-center p-4 bg-gradient-to-tr from-purple-500 via-orange-600 to-pink-500 rounded-lg mb-10'>
    <div className='flex fex-col gap-2'>
        <div className='flex flex-row items-center justify-center'>
            <p className='text-2xl font-bold text-black'>{props.content?.price}</p>
        </div>
        <div className='flex items-center justify-center'>
            <p className='text-white'>{props.content?.symbol}</p>
        </div>
        <div className='flex items-center justify-center'>
            <Button>Trade</Button>
        </div>
    </div>
</div>
  )
}

export default PriceResultComponent