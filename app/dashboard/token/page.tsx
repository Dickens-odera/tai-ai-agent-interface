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

function StakeComponent() {
        const [selectedTab, setSelectedTab] = useState("staking")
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
    <div className='mx-auto max-w-7xl overflow-scroll scrollbar-hide h-full'>
        <div className='w-full'>
        <CardHeader>
            <CardTitle>TaiAi Token Overview</CardTitle>
            <CardDescription>TaiAi token and staking</CardDescription>
            <div className="flex flex-row justify-end">
                <Button>Connect Wallet</Button>
            </div>
        </CardHeader>
              <CardContent>
                <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
                  <TabsList className={`grid gap-1 sm:gap-2 grid-cols-2 w-[300px] sm:w-[300px] bg-gray-50 items-start justify-start`}>
                    <TabsTrigger  className="tabs-trigger-btn" value="staking">Staking</TabsTrigger>
                    <TabsTrigger className="tabs-trigger-btn" value="tokenomics">Tokenomics</TabsTrigger>
                    {/* <TabsTrigger  className="tabs-trigger-btn" value="overview">Billing Address</TabsTrigger> */}
                  </TabsList>
                  <TabsContent value="tokenomics">
                    <div className="mt-6 space-y-4 ">
                        <h3 className="text-lg font-medium">TaiAi Tokenomics</h3>
                    </div>
                  </TabsContent>
        
                  <TabsContent value="staking">
                    <div className="mt-6 space-y-4">
                      <h3 className="text-lg font-medium">Key Staking Metrics</h3>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Staked</CardTitle>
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
                </Tabs>
              </CardContent>
        </div>
    </div>
  )
}

export default StakeComponent