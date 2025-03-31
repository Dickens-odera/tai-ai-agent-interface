"use client"

import { Button } from '@/components/ui/button'
import { useGlobalContext } from '@/hooks/useGlobalContext'
import React, { useState } from 'react'

function History() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 overflow-scroll h-full scrollbar-hide">
    <div className="flex flex-col items-center justify-center gap-6 text-center">
      {/* <Badge className="bg-gradient-to-r from-purple-700 to-pink-800 text-white px-4 py-1 text-lg font-semibold capitalize">
        Current Plan
      </Badge> */}

      <h2 className="capitalize text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        Your Chat with Tai
      </h2>

      <p className="mt-2 text-lg leading-8 text-gray-600 dark:text-gray-400 max-w-2xl text-center">
        Get ahead of the rest, make sound trading decisions faster, elevate your crypto portfolio with TaiAI agent.
      </p>

      <div className='flex items-center justify-center'>
          <Button
            className='p-4 rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white'
          >
            Manage Chat History
          </Button>
      </div>
    </div>
  </div>
  )
}

export default History