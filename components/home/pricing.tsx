"use client";

import { useState } from "react";
import { ArrowRight, CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { subscriptionPlans } from "@/lib/constants";
import { useAuth } from "@clerk/nextjs";
import { initiatePlanUpgrade } from "@/actions/stripe";
import { ISubscriptionPlan, IStripeCheckoutTransactionParams } from "@/lib/shared/interfaces";
import { redirect } from 'next/navigation'
import { BackgroundAnimationV2 } from "./backgrounds/background-animation";

export default function Pricing() {
    const [loading, setLoading] = useState<boolean>(false);
    const [planIndex, setPlanIndex] = useState<Number|null>(null)
    
    const { userId } = useAuth();

    const triggerPlanUpgrade = async(
      plan: IStripeCheckoutTransactionParams, 
      index: number
    ) =>{

      if(!userId){
        redirect('/sign-in?redirect_url=/dashboard/billing')
      }

      try{
        setPlanIndex(index);
        
        setLoading(true);

        await initiatePlanUpgrade(plan);

      }catch(error){
        console.log("Failed to initiate stripe checkout", error);
      }finally{
        setLoading(false);
      }
    }

  return (
    <section className="relative overflow-scroll h-full scrollbar-hide" id="pricing">
      <BackgroundAnimationV2 />
      <div className="py-12 lg:py-24 max-w-5xl mx-auto px-12 lg:px-0">
        <div className="flex items-center justify-center w-full pb-0">
          <h2 className="font-bold text-xl mb-8 text-orange-600">
            TaiAI Alpha Pricing
          </h2>
        </div>
        <div className="flex items-center justify-center w-full pb-12">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-10"
            >
            {/* Flexible pricing for your trading needs. */}
            Flexible pricing for the TaiAI AI powered multiexchange algorithmic trading platform.
        </p>
      </div>
        <div className="relative flex justify-center flex-col lg:flex-row items-center lg:items-stretch gap-8">
          {subscriptionPlans.map((plan: ISubscriptionPlan, index) => (
              <div className="relative w-full max-w-lg " key={index}>
                <div
                  className={cn(
                    "shadow-lg transition-transform hover:scale-105 relative flex flex-col h-full gap-4 lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl",
                    plan.id === "pro" && "border-orange-500 gap-5 border-2 mt-4 sm:mt-0"
                  )}
                >
                  {
                    plan.isHighlighted && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                        Recommended
                    </div>
                    )
                  }
                  <div className="flex justify-between items-center gap-4">
                    <div>
                      <p className="text-lg lg:text-xl font-bold capitalize">
                        {plan.name}
                      </p>
                      <p className="text-base-content/80 mt-2">{plan.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <p className="text-5xl tracking-tight font-extrabold">
                      ${plan.price}
                    </p>
                    <div className="flex flex-col justify-end mb-[4px]">
                      <p className="text-xs text-base-content/60 uppercase font-semibold">
                        USD
                      </p>
                      <p className="text-xs text-base-content/60">/month</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5 leading-relaxed text-base flex-1">
                    {plan.items.map((item, idx) => (
                      <li className="flex items-center gap-2" key={idx}>
                        <CheckIcon size={18}></CheckIcon>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="space-y-2 flex items-center justify-center">
                    <Button
                      variant={"link"}
                      disabled={loading && plan.index == planIndex}
                      onClick={() => triggerPlanUpgrade({
                        amount: plan.price,
                        description: plan.description,
                        userId: userId!,
                        plan: plan
                      }, index)}
                      className={cn(
                        "border-2 rounded-full flex gap-2 bg-black text-gray-100 hover:no-underline w-full",
                        plan.id === "pro" && "bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 px-4"
                      )}
                    >
                      <div
                        className="flex gap-1 items-center"
                      >
                        { planIndex == index ? "Loading...": plan.hasFreeTrial ? "Start Free Trial": "Get Started"} <ArrowRight size={18} />
                      </div>
                    </Button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
