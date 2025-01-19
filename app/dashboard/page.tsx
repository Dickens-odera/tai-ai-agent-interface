'use client'

import React from 'react'
import BgGradient from "@/components/common/bg-gradient";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';

export default function Dashboard() {  
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
    <div className="flex flex-col items-center justify-center gap-6 text-center">
      {/* <Badge className="bg-gradient-to-r from-purple-700 to-pink-800 text-white px-4 py-1 text-lg font-semibold capitalize">
        Current Plan
      </Badge> */}

      <h2 className="capitalize text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Start exploring EagleAI
      </h2>

      <p className="mt-2 text-lg leading-8 text-gray-600 max-w-2xl text-center">
        Get ahead of the rest, make sound trading decisions faster, elevate your crypto portfolio with EagleAI agent.
      </p>

      <div className='flex items-center justify-center'>
          <Button
            className='p-4 rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white'
          >
            Explore Agents
          </Button>
      </div>

      {/* {(isBasicPlan || isProPlan) && (
        <p className="mt-2 text-lg leading-8 text-gray-600 max-w-2xl text-center">
          You get{" "}
          <span className="font-bold text-amber-600 bg-amber-100 px-2 py-1 rounded-md">
            {isBasicPlan ? "3" : "Unlimited"} blog posts
          </span>{" "}
          as part of the{" "}
          <span className="font-bold capitalize">{planTypeName}</span> Plan.
        </p>
      )} */}

      {/* {isValidBasicPlan || isProPlan ? (
        <BgGradient>
          <UploadForm />
        </BgGradient>
      ) : (
        <UpgradeYourPlan />
      )} */}
    </div>
  </div>
  )
}