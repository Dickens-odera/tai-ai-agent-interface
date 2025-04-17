"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { CreditCard, BarChart, Users, CheckIcon, ArrowRight, PiggyBankIcon, PiggyBank } from "lucide-react"
import { useGlobalContext } from "@/hooks/useGlobalContext"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { formatNumber } from "@/lib/utils"
import Link from "next/link"

function StakeComponent() {
    const [selectedTab, setSelectedTab] = useState<string>("staking")
    const { isProUser, isDataLoaded } = useGlobalContext();
    
    const [stakeAmount, setStakeAmount] = useState<number>(0)
    const [stakeDuration, setStakeDuration] = useState<number>(30)
    const [percentageStake, setPercentageStake] = useState("0")

    const [selectedStakingTab, setSelectedStakingTab] = useState<string>("stake")


    const userBalance = 20000

    const handleStake = () => {
      console.log(`Staking ${stakeAmount} TaiAi tokens for ${stakeDuration} days`)
    }

    const handlePercentageChange = (value: string) => {
        setPercentageStake(value)
        if (value !== "custom") {
          const amount = (Number.parseInt(value) / 100) * userBalance
          setStakeAmount(amount)
        }
      }
    
      const handleStakeAmountChange = (value: string) => {
        const numericValue = Number.parseFloat(value)
        setStakeAmount(isNaN(numericValue) ? 0 : numericValue)
        setPercentageStake("custom")
      }
      
  return (
    <div className='mx-auto max-w-7xl overflow-scroll scrollbar-hide h-full'>
        <div className='w-full'>
        <CardHeader>
            <CardTitle>TaiAi Token Overview</CardTitle>
            <CardDescription>TaiAi token economics and staking</CardDescription>
        </CardHeader>
              <CardContent>
                <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
                  <TabsList className={`grid gap-1 sm:gap-2 grid-cols-2 w-[300px] sm:w-[300px]  items-start justify-start`
                  //bg-gray-50

                  }>
                    <TabsTrigger  
                      //className="tabs-trigger-btn" 
                      value="staking">
                        Staking
                    </TabsTrigger>
                    <TabsTrigger 
                      //className="tabs-trigger-btn" 
                      value="tokenomics">
                        Tokenomics
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="staking">
                    <div className="mt-6 space-y-4 ">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <Card className="w-full">
                        <CardHeader>
                            <CardTitle>TaiAi Token Staking</CardTitle>
                            <CardDescription>Stake your TaiAi tokens to earn rewards and unlock access to premium features.</CardDescription>
                        </CardHeader>
                       
                        <CardContent className="space-y-6">
                          <Tabs defaultValue={selectedStakingTab} onValueChange={setSelectedStakingTab} className="w-full">
                              <TabsList className={`grid gap-1 sm:gap-2 grid-cols-2 w-full  items-start justify-start`
                                //bg-gray-50
                              }>
                                <TabsTrigger  
                                  //className="tabs-trigger-btn" 
                                  value="stake">
                                    Stake
                                </TabsTrigger>
                                <TabsTrigger 
                                  //className="tabs-trigger-btn" 
                                  value="unstake">
                                    Unstake
                                </TabsTrigger>
                              </TabsList>
                              <TabsContent value="stake">
                            <Card>
                              <CardContent className="space-y-4">
                              <div className="space-y-2 mt-4">
                            <Label >Select Stake Amount</Label>
                            <RadioGroup value={percentageStake} onValueChange={handlePercentageChange} className="flex flex-wrap gap-2">
                                {["10", "25", "50", "75", "100"].map((percent) => (
                                <div key={percent} className="flex items-center space-x-2">
                                    <RadioGroupItem className="" value={percent} id={`percent-${percent}`} />
                                    <Label htmlFor={`percent-${percent}`}>{percent}%</Label>
                                </div>
                                ))}
                                <div className="flex items-center space-x-2">
                                <RadioGroupItem value="custom" id="percent-custom" />
                                <Label htmlFor="percent-custom">Custom</Label>
                                </div>
                            </RadioGroup>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="stake-amount">Stake Amount</Label>
                            <Input
                                id="stake-amount"
                                type="number"
                                placeholder="Enter amount to stake"
                                value={stakeAmount.toString()}
                                onChange={(e) => handleStakeAmountChange(e.target.value)}
                            />
                            <p className="text-sm text-muted-foreground">Available balance: {userBalance} TaiAi</p>
                            </div>
                            <div className="space-y-2">
                            <Label htmlFor="stake-duration">Stake Duration (days): {stakeDuration}</Label>
                            <Slider
                                id="stake-duration"
                                min={30}
                                max={365}
                                step={1}
                                value={[stakeDuration]}
                                onValueChange={(value) => setStakeDuration(value[0])}
                            />
                            </div>
                            <div className="space-y-2">
                            <h4 className="font-medium">Estimated Rewards</h4>
                            <p className="text-sm text-muted-foreground">
                                {(stakeAmount * (stakeDuration / 365) * 0.1).toFixed(2)} TaiAi
                            </p>
                            </div>

                            <Button 
                            disabled
                            className="w-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 px-4" onClick={handleStake}>
                               Stake
                            </Button>
                              </CardContent>
                            </Card>
                              </TabsContent>

                              <TabsContent value="unstake">
                                <Card>
                                  <CardContent className="space-y-4">
                                  <div className="space-y-2 mt-4">
                                  <Label htmlFor="stake-amount">Amount</Label>
                                  <Input
                                      id="stake-amount"
                                      type="number"
                                      placeholder="Enter amount to unstake"
                                      value={stakeAmount.toString()}
                                      onChange={(e) => handleStakeAmountChange(e.target.value)}
                                  />
                            <p className="text-sm text-muted-foreground">Available balance: {userBalance} TaiAi</p>
                            </div>
                                  </CardContent>
                                  <CardFooter>
                                  <Button 
                                    disabled
                                    className="w-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 px-4" onClick={handleStake}>
                                      Unstake
                                  </Button>
                                  </CardFooter>
                                </Card>
                              </TabsContent>
                          </Tabs>
                      
                           
                        </CardContent>
                        {/* <CardFooter>

                        </CardFooter> */}
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                TaiAi Staking Stats
                            </CardTitle>
                            <CardDescription>An overview of TaiAi staking statistics</CardDescription>
                        </CardHeader>
                        <CardContent>
                        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3">
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Staked</CardTitle>
                            <div className="p-2 rounded-full bg-gray-100 dark:bg-transparent">
                                <BarChart className="h-4 w-4 text-purple-600" />
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="text-2xl font-bold">{`$${formatNumber(0)}`}</div>
                            <p className="text-xs text-muted-foreground">Valuation of TaiAi staked</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                            <div className="p-2 rounded-full bg-gray-100 dark:bg-transparent">
                              <Users className="h-4 w-4 text-purple-600" />
                            </div>
                            
                          </CardHeader>
                          <CardContent>
                            <div className="text-2xl font-bold">{formatNumber(0)}</div>
                            <p className="text-xs text-muted-foreground">Total number of stakers</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">My Position</CardTitle>
                            <div className="p-2 rounded-full bg-gray-100 dark:bg-transparent">
                              <PiggyBank className="h-4 w-4 text-purple-600" />
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="text-2xl font-bold">{`${formatNumber(0)} TaiAi`}</div>
                            <p className="text-xs text-muted-foreground">Amount of TaiAi staked</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">TaiAi Balance</CardTitle>
                            <div className="p-2 rounded-full bg-gray-100 dark:bg-transparent">
                              <CreditCard className="h-4 w-4 text-purple-600" />
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="text-2xl font-bold">{`${formatNumber(0)} TaiAi`}</div>
                            <p className="text-xs text-muted-foreground">Amount of $TaiAi held</p>
                          </CardContent>
                        </Card>
                      </div>
                        </CardContent>
                    </Card>
                        </div>
                    </div>
                  </TabsContent>
        
                  <TabsContent value="tokenomics">
                    <Card>
                      <CardHeader>
                        <CardTitle>Token Distribution</CardTitle>
                        <CardDescription>Explore Tai's Tokenomics</CardDescription>
                      </CardHeader>
                      <CardContent>
                      <Link href="https://chat.tai-ai.ajirapay.finance/#tokenomics" target="_blank">Learn More <span className="text-orange-600">here</span></Link>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
        </div>
    </div>
  )
}

export default StakeComponent