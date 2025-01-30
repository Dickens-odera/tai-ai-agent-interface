"use client"

import React from 'react'

interface TickerPriceProps{
    symbol?: string;
    price?: any
}

interface Props {
    result: TickerPriceProps;
  }

const PriceResultComponent: React.FC<any> = ({ result }) =>{
    if (!result) {
        return <p className="text-gray-500">No search results available.</p>;
      }

  return (
    <div className='items-center justify-center p-4 bg-gradient-to-tr from-purple-500 via-orange-600 to-pink-500'>
        <div className='flex fex-col gap-2'>
            <div className='flex flex-row items-center justify-center'>
                <p className='text-2xl font-bold text-black'>{result}</p>
            </div>
            <div className='items-center justify-center'>
                <p className='text-white'>{result}</p>
            </div>
        </div>
    </div>
  )
}

export default PriceResultComponent