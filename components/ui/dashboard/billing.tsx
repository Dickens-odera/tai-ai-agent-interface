import { Badge } from '@/components/ui/badge'
import { useCheckActiveSubscription } from '@/hooks/use-check-subscription'
import React from 'react'
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from 'next/navigation';

export default async function BillingHome() {
  const user = await auth();
  if(!user){
    redirect("/sign-in");
  }

  const isSubscribed = await useCheckActiveSubscription(user.userId as string);

  return (
    <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
    <div className="flex flex-col items-center justify-center gap-6 text-center">
      {
        isSubscribed ? (
          <>
            <Badge className="bg-gradient-to-r from-purple-700 to-pink-800 text-white px-4 py-1 text-lg font-semibold capitalize">
              Pro
            </Badge>
            <h2 className="capitalize text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Current Plan
            </h2>
            <p className="mt-2 text-lg leading-8 text-gray-600 max-w-2xl text-center">
              Enjoy unlimited trading experience powered by TaiAI
            </p>
          </>
        ):
        (
          <>
          <Badge className="bg-gradient-to-r from-purple-700 to-pink-800 text-white px-4 py-1 text-lg font-semibold capitalize">
              Upgrade to Pro
          </Badge>
          <h2 className="capitalize text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Get More Units
          </h2>

          <p className="mt-2 text-lg leading-8 text-gray-600 max-w-2xl text-center">
            Upgrade your plan to enjoy more AI features with TaiAI
          </p>
          </>
        )
      }
    </div>
  </div>
  )
}
