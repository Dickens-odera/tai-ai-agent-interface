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

function Developers() {      
  const { userId } = useAuth()
  const [selectedTab, setSelectedTab] = useState("projects")

  return (
    <div className="mx-auto max-w-7xl overflow-scroll scrollbar-hide h-full">
            <div className="w-full">
          <CardHeader>
            <CardTitle>Developers</CardTitle>
            <CardDescription>Manage projects and API Keys</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className={`grid gap-1 sm:gap-2 grid-cols-2 w-[300px] bg-gray-50 items-start justify-start`}>
                <TabsTrigger  className="tabs-trigger-btn" value="projects">Projects</TabsTrigger>
                <TabsTrigger className="tabs-trigger-btn" value="keys">API Keys</TabsTrigger>
              </TabsList>
              <TabsContent value="projects">
                <div className="mt-6 space-y-4">
                  <div className="flex flex-row items-center justify-between">
                    <h3 className="text-lg font-medium">Projects</h3>
                    <Button className="rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600">
                      Create New Project
                    </Button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
                        <BarChart className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">5</div>
                        <p className="text-xs text-muted-foreground">Number of all projects</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
                        {/* <Users className="h-4 w-4 text-muted-foreground" /> */}
                        <BarChart className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">+2350</div>
                        <p className="text-xs text-muted-foreground">Cummulative number of requests</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">API Keys</CardTitle>
                        {/* <CreditCard className="h-4 w-4 text-muted-foreground" /> */}
                        <BarChart className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">Number of active API Keys</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="keys">
                <div className="mt-6 space-y-4 ">
                <div className="flex flex-row items-center justify-between">
                    <h3 className="text-lg font-medium">API Keys</h3>
                    <Button className="rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600">
                      Generate New Key
                    </Button>
                  </div>
                  <p>API Key metrics will be shown here.</p>
                </div>
              
              </TabsContent>
            </Tabs>
          </CardContent>
        </div>
        </div>
  )
}

export default Developers