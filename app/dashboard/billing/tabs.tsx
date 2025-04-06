"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, BarChart, Users, CheckIcon, ArrowRight } from "lucide-react"
import { subscriptionPlans } from "@/lib/constants"
import { IStripeCheckoutTransactionParams, ISubscriptionPlan } from "@/lib/shared/interfaces"
import { cn } from "@/lib/utils"
import { initiatePlanUpgrade } from "@/actions/stripe"
import { useAuth } from "@clerk/nextjs"
import { useGlobalContext } from "@/hooks/useGlobalContext"
import { ThreeDots } from "react-loader-spinner"
import moment, { Moment } from "moment"

export default function TabSection() {
    const [selectedTab, setSelectedTab] = useState("plans")
    const [loading, setLoading] = useState<boolean>(false);
    const [planIndex, setPlanIndex] = useState<Number|null>(null)
    const { userId, userSubscriptionPlan, isProUser, isDataLoaded } = useGlobalContext();

    const firstLetter = userSubscriptionPlan?.planAlias?.charAt(0)?.toUpperCase();
    const otherLetters = userSubscriptionPlan?.planAlias?.slice(1)
    const planName = (firstLetter?.toString() || "") + (otherLetters?.toString() || "");

    let planExpiry = "";

    if(isProUser){
      planExpiry = moment(userSubscriptionPlan?.stripeCurrentPeriodEnd).format("LLL")
    }

    
    const triggerPlanUpgrade = async(
      plan: IStripeCheckoutTransactionParams, 
      index: number
    ) =>{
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
    <div className="mx-auto max-w-7xl overflow-scroll scrollbar-hide h-full">
        <div className="w-full">
      <CardHeader>
        <CardTitle>Billing Overview</CardTitle>
        <CardDescription>Manage plans and billing</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className={`grid gap-1 sm:gap-2 grid-cols-2 w-[300px] sm:w-[300px]  items-start justify-start`
            // /bg-gray-50
          }>
            <TabsTrigger  
              //className="tabs-trigger-btn" 
              value="plans">
                Plans
            </TabsTrigger>
            <TabsTrigger 
              //className="tabs-trigger-btn" 
              value="billing">
                Billing
            </TabsTrigger>
            {/* <TabsTrigger  className="tabs-trigger-btn" value="overview">Billing Address</TabsTrigger> */}
          </TabsList>
          <TabsContent value="plans">
            <div className="mt-6 space-y-4 ">
              {
                !isDataLoaded.subscription && (
                  <>
                    <div className="flex flex-row gap-1 items-center justify-start">
                      <p>Loading</p>
                      <ThreeDots
                        visible={true}
                        height="20"
                        width="20"
                        color="orange"
                        radius="9"
                        ariaLabel="three-dots-loading"
                        wrapperStyle={{}}
                        wrapperClass=""
                        />
                   </div>
                  </>
                )
              }
                
                {
                  isDataLoaded.subscription && (
                    <>
                    <h3 className="text-lg font-medium">Plans</h3>
                    <div className="relative flex justify-center flex-col lg:flex-row items-center lg:items-stretch gap-8 mb-10">
                    {subscriptionPlans.map((plan: ISubscriptionPlan, index) => (
                        <div className="relative w-full max-w-lg " key={index}>
                            <div
                            className={cn(
                                "shadow-lg relative flex flex-col h-full gap-4 lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl",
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
                                disabled={loading && plan.index == planIndex || userSubscriptionPlan != null || userSubscriptionPlan != undefined}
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
                                    { 
                                      planIndex == index ? "Loading...": userSubscriptionPlan != null  && userSubscriptionPlan.planAlias == plan.id ? "Current Plan" : plan.hasFreeTrial ? "Start Free Trial": "Get Started"
                                    } <ArrowRight size={18} />
                                </div>
                                </Button>
                            </div>
                            </div>
                        </div>
                        )
                    )}
                    </div>
                    </>
                  )
                }
                
            </div>
          
          </TabsContent>

          <TabsContent value="overview">
            <div className="mt-6 space-y-4">
              <h3 className="text-lg font-medium">Key Metrics</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <BarChart className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$45,231.89</div>
                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">+2350</div>
                    <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Sales</CardTitle>
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">+12,234</div>
                    <p className="text-xs text-muted-foreground">+19% from last month</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="billing">
            <div className="mt-6 space-y-4">
              {
                !isDataLoaded.subscription && (
                  <>
                    <div className="flex flex-row gap-1 items-center justify-start">
                      <p>Loading</p>
                      <ThreeDots
                        visible={true}
                        height="20"
                        width="20"
                        color="purple"
                        radius="9"
                        ariaLabel="three-dots-loading"
                        wrapperStyle={{}}
                        wrapperClass=""
                        />
                   </div>
                  </>
                )
              }
              {
                isDataLoaded.subscription && (
                  <>
                    <h3 className="text-lg font-medium">Billing Info</h3>
                    {
                      !isProUser && (
                        <>
                          <p>Billing information and reminders will be shown here.</p>
                        </>
                      )
                    }
                    
                    <div>
                      {
                        isProUser && (
                          <>
                          <div className="flex flex-row items-center justify-start gap-2 mb-1">
                            <div className="">
                              <p>Current Plan</p>
                            </div>
                            <div className="font-bold">{ planName }</div>
                          </div>
                          <div className="flex flex-row items-center justify-start gap-2">
                            <div className="">
                              <p>Next Billing Period</p>
                            </div>
                            <div className="font-bold"> { planExpiry }</div>
                          </div>
                          <div className="mt-2">
                            <Button className="rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white">
                                  Manage Subscription
                              </Button>
                          </div>
                          </>
                        )
                      }
                    </div>
                  </>
                )
              }

            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </div>
    </div>
  )
}

