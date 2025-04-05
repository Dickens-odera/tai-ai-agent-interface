"use client"

import { startTransition, useState, useTransition } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, BarChart, Users, CheckIcon, ArrowRight, Copy, Search, Loader } from "lucide-react"
import { sampleApiRequestsData, sampleData, subscriptionPlans } from "@/lib/constants"
import { IStripeCheckoutTransactionParams, ISubscriptionPlan } from "@/lib/shared/interfaces"
import { cn, formatNumber } from "@/lib/utils"
import { initiatePlanUpgrade } from "@/actions/stripe"
import { useAuth } from "@clerk/nextjs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DialogClose } from "@radix-ui/react-dialog"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form"
  import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { ApiKeyFormSchema, DeveloperProjectSchema } from "@/schema"
import { createProject } from "@/actions/projects"
import { toast } from 'sonner'
import { useGlobalContext } from "@/hooks/useGlobalContext"
import CardSkeletonShimmer from "@/components/ui/dashboard/CardSkeletonShimmer"
import { createApiKey } from "@/actions/apiKeys"
import ProjectsList from "@/app/dashboard/developers/projects/project-list"
import confetti from "canvas-confetti"
import ApiKeyList from "./keys/key-list"
import { Loader2 } from 'lucide-react';
import { useSWRConfig } from 'swr';
import { Progress } from "@/components/ui/progress";
import { ChartCardShimmer, DeveloperKeyChart } from "./keys-charts"
import { useTheme } from 'next-themes';

function ApiUptimeShimmer(){
  return (
    <>
      <Card className="overflow-hidden shadow-lg rounded-xl border dark:border-gray-900 border-gray-100 dark:bg-black">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 px-6 pt-6">
          <div className="h-5 w-1/3 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
          <div className="h-4 w-4 p-4 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-full animate-shimmer" />
        </CardHeader>
        <CardContent className="px-6 pb-6">
          <div className="w-full h-2.5 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-full animate-shimmer mb-2" />
          <div className="h-4 w-2/3 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
        </CardContent>
      </Card>
    </>
  );
}

function Developers() {    
  const { theme } = useTheme()

  const [selectedTab, setSelectedTab] = useState("projects")
  const [isPending, startTransition] = useTransition()
  const [open, setOpen] = useState<boolean>(false);
  const [openKeyModal, setOpenKeyModal] = useState<boolean>(false);
  const [newKeyModalOpen, setNewKeyModalOpen] = useState<boolean>(false)
  const [pubKey, setPubKey] = useState<string|null>(null)

  const { mutate } = useSWRConfig();

  const {
    isDataLoaded, 
    totalProjects, 
    fetchProjects, 
    developerProjects, 
    fetchApiKeys, 
    fetchDeveloperApiRequests,
    totalDeveloperKeys,
    totalApiRequests,
    apiUptimePercentage,
    developerApiChartData 
  } = useGlobalContext();

  const form = useForm<z.infer<typeof DeveloperProjectSchema>>({
      resolver: zodResolver(DeveloperProjectSchema),
      defaultValues: {
       name: "",
       description: ""
      }
  })

  const keyForm = useForm<z.infer<typeof ApiKeyFormSchema>>({
    resolver: zodResolver(ApiKeyFormSchema),
    defaultValues: {
     name: "",
     description: "",
     environment: "prod",
     project_id: ""
    }
})

  const handleSubmit = async(
    values: z.infer<typeof DeveloperProjectSchema>
  ) =>{
    try{
      startTransition(async() =>{
        createProject(values)
        .then(async(data: any) =>{
          if(data?.data.error){
            toast.error(data?.data.error, {
              className: "bg-red-500 text-white"
            })
          }

          if(data?.data.success){
            form.reset()
            toast.success(data?.data.success, {
              className: "bg-green-600 text-white"
            })
            
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 },
            })

            await mutate(fetchProjects())
            //await fetchApiKeys();

            setOpen(false);
          }
        }).catch((error: any) =>{
          toast.error("Something went wrong, please try again", {
            className: "bg-red-500 text-white"
          })
        })
      })
    }catch(error){
      console.log(error)
      toast.error("Something went wrong, please try again", {
        className: "bg-red-500 text-white"
      })
    }
  }

  const handleKeySubmission = async(
    values: z.infer<typeof ApiKeyFormSchema>
  ) =>{
    try{
      startTransition(async() =>{
        createApiKey(values)
        .then(async(data: any) =>{
          if(data?.data.error){
            toast.error(data?.data.error, {
              className: "bg-red-500 text-white"
            })
          }

          if(data?.data.success){
            const { pub_key } = data?.data.data;
            keyForm.reset()
            toast.success(data?.data.success, {
              className: "bg-green-600 text-white"
            })

            setPubKey(pub_key as string)
            setNewKeyModalOpen(true)
            setOpenKeyModal(false);
            
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 },
            })

            await mutate(fetchApiKeys())
          }
        }).catch((error: any) =>{
          toast.error("Something went wrong, please try again", {
            className: "bg-red-500 text-white"
          })
        })
      })
    }catch(error){
      console.log(error)
      toast.error("Something went wrong, please try again", {
        className: "bg-red-500 text-white"
      })
    }
  }

  const handleCopyKey = () => {
    if (pubKey) {
      navigator.clipboard.writeText(pubKey);
      toast.success("API Key copied to clipboard!", {
        className: "bg-green-600 text-white",
      });
    }
  };

  return (
    <div className={`mx-auto max-w-7xl overflow-scroll scrollbar-hide h-full`}>
            <div className="w-full">
          <CardHeader>
            <CardTitle>Developers</CardTitle>
            <CardDescription>Manage projects and API Keys for AI inferencing with TaiAI.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className={`grid gap-1 sm:gap-2 grid-cols-3 w-[300px]  items-start justify-start`

              //bg-gray-50
              }>
                <TabsTrigger  value="projects">Projects</TabsTrigger>
                <TabsTrigger value="keys">API Keys</TabsTrigger>
                <TabsTrigger value="docs">Docs</TabsTrigger>
              </TabsList>
              <TabsContent value="docs">
              <div className="mt-6 space-y-4">
                  <div className="flex flex-row items-center justify-between">
                    {
                      isDataLoaded.projects && (
                        <>
                          <div className="flex flex-col gap-2">
                            <h3 className="text-lg font-medium">
                              Documentation
                            </h3>
                            <p className="text-sm text-muted-foreground">Documentation will be avaialble as soon as we rool out the SDK.</p>
                          </div>
                        </>
                      )
                    }
                    </div>
                    </div>
              </TabsContent>
              <TabsContent value="projects">
              {
                  isDataLoaded.projects && totalProjects == 0 ? (
                        <>
                          <div className="mt-6 space-y-4 items-center justify-center content-center">
                            <div className="flex flex-col items-center justify-between">
                              <Search className="h-20 w-20 text-muted-foreground mb-2 animate-gradient-medium" />
                              <h3 className="text-lg font-medium mb-2">
                                No Projects
                              </h3>
                              <p className="text-center text-muted-foreground sm:max-w-2xl">
                                You do not have any projects yet. In order to generate API Keys for the TaiAI API and SDK, get started by first creating a project wrapper for your keys.
                              </p>
                              <Dialog open={open} onOpenChange={setOpen}>
                              <DialogTrigger asChild>
                                <Button 
                                  variant="outline" 
                                  className="mt-3 rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                  >
                                    Create Project
                                </Button>
                              </DialogTrigger>
                              <DialogContent 
                                className="sm:max-w-[425px] w-[90%] mx-auto rounded-md"
                                onInteractOutside={(e) => e.preventDefault()}
                                >
                                <DialogHeader className="items-start justify-start content-start">
                                  <DialogTitle className="text-start">Create New Project</DialogTitle>
                                  <DialogDescription className="text-start">
                                    Create a new project to better organize your API Keys and collaborate with team members.
                                  </DialogDescription>
                                </DialogHeader>
                                <Form {...form}>
                                    <form className="" onSubmit={form.handleSubmit(handleSubmit)}>
                                        <div className="grid gap-4 py-4">
                                          <div className="grid grid-cols-1 items-start justify-start gap-4">
                                          <FormField
                                              control={form.control}
                                              name="name"
                                              render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                        Name
                                                        <span className='text-red-600'>*</span>
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Enter project name" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                                )}
                                          />

                                            <FormField
                                              control={form.control}
                                              name="description"
                                              render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                        Description
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Enter project description" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                                )}
                                          />
                                          </div>
                                        
                                          <div className="flex flex-row gap-2 justify-between items-center">
                                            <div></div>
                                            <div className="flex flex-row items-center justify-between gap-2">
                                              <DialogClose asChild>
                                                <Button 
                                                  type="button"
                                                  variant="secondary" 
                                                  className="rounded-md"
                                                  disabled={isPending}
                                                  onClick={() => {form.reset()}}
                                                  >
                                                    Cancel
                                                </Button>
                                              </DialogClose>
                                              <Button 
                                                type="submit"
                                                disabled={isPending} 
                                                className="rounded-md bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                              >
                                                 {isPending ? (
                                                  <>
                                                    <div className="flex flex-row gap-2 items-center justify-center">
                                                      <Loader2 className="h-8 w-8 animate-spin" />
                                                      Creating...
                                                    </div>
                                                  </>
                                            ) : (
                                              'Create'
                                            )}
                                              </Button>
                                            </div>
                                          </div>
                                    </div>
                                    </form>
                                  </Form>
                              </DialogContent>
                        </Dialog>
                            </div>
                          </div>
                        </>
                      )
                      :
                      (
                        <>
                         
                <div className="mt-6 space-y-4">
                  <div className="flex flex-row items-center justify-between">
                    {
                      isDataLoaded.projects && (
                        <h3 className="text-lg font-medium">
                          Overview
                        </h3>
                      )
                    }
                        <Dialog open={open} onOpenChange={setOpen}>
                          {
                            isDataLoaded.projects && (
                              <DialogTrigger asChild>
                                <Button 
                                  variant="outline" 
                                  className="rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                  >
                                    Create Project
                                </Button>
                              </DialogTrigger>
                            )
                          }
                          <DialogContent 
                            className="sm:max-w-[425px] w-[90%] mx-auto rounded-md"
                            onInteractOutside={(e) => e.preventDefault()}
                            >
                            <DialogHeader className="items-start justify-start content-start">
                              <DialogTitle className="text-start">Create New Project</DialogTitle>
                              <DialogDescription className="text-start">
                                Create a new project to better organize your API Keys and collaborate with team members.
                              </DialogDescription>
                            </DialogHeader>
                            <Form {...form}>
                                <form className="" onSubmit={form.handleSubmit(handleSubmit)}>
                                    <div className="grid gap-4 py-4">
                                      <div className="grid grid-cols-1 items-start justify-start gap-4">
                                       <FormField
                                          control={form.control}
                                          name="name"
                                          render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                    Name
                                                    <span className='text-red-600'>*</span>
                                                </FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Enter project name" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                            )}
                                      />

                                        <FormField
                                          control={form.control}
                                          name="description"
                                          render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                    Description
                                                </FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Enter project description" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                            )}
                                      />
                                      </div>
                                     
                                      <div className="flex flex-row gap-2 justify-between items-center">
                                        <div></div>
                                        <div className="flex flex-row items-center justify-between gap-2">
                                          <DialogClose asChild>
                                            <Button 
                                              type="button"
                                              variant="secondary" 
                                              className="rounded-md"
                                              disabled={isPending}
                                              onClick={() =>{form.reset()}}
                                              >
                                                Cancel
                                            </Button>
                                          </DialogClose>
                                          <Button 
                                            type="submit"
                                            disabled={isPending} 
                                            className="rounded-md bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                          >
                                             {isPending ? (
                                              <>
                                                <div className="flex flex-row gap-2 items-center justify-center">
                                                  <Loader2 className="h-8 w-8 animate-spin" />
                                                  Creating...
                                                </div>
                                              </>
                                            ) : (
                                              'Create'
                                            )}
                                          </Button>
                                        </div>
                                      </div>
                                </div>
                                </form>
                              </Form>
                          </DialogContent>
                        </Dialog>
                      
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-10">
                    
                    {
                      !isDataLoaded.projects ? (
                        <>
                          <CardSkeletonShimmer/>
                        </>
                      ):

                      (
                        <>
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
                            <div className="p-2 rounded-full bg-gray-100 dark:bg-inherit">
                              <BarChart className="h-4 w-4 text-purple-600" />
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="text-2xl font-bold">{formatNumber(totalProjects)}</div>
                            <p className="text-xs text-muted-foreground">Number of projects</p>
                          </CardContent>
                        </Card>
                        </>
                      )
                    }

                    {
                      !isDataLoaded.apiUptime ? (
                        <>
                          <ApiUptimeShimmer />
                        </>
                      ):
                      (
                        <>
                          <Card>
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                              API Uptime
                            </CardTitle>
                            <div className="p-2 rounded-full bg-gray-100 dark:bg-inherit">
                              <BarChart className="h-4 w-4 text-purple-600" />
                            </div>
                          </CardHeader>
                          <CardContent>
                          <Progress
                            value={apiUptimePercentage}
                            className={`w-full h-2.5 mb-2 `}
                          />
                            <p className="text-xs text-muted-foreground">
                              Average API Uptime: {apiUptimePercentage.toString()}%
                            </p>
                          </CardContent>
                        </Card>
                        </>
                      )
                    }
                  {
                    !isDataLoaded.developerKeys ? (
                      <>
                        <CardSkeletonShimmer />
                      </>
                    ):
                    (
                      <>
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                              Total API Keys
                            </CardTitle>
                            {/* <CreditCard className="h-4 w-4 text-muted-foreground" /> */}
                            <div className="p-2 rounded-full bg-gray-100 dark:bg-inherit">
                              <BarChart className="h-4 w-4 text-purple-600" />
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="text-2xl font-bold">{formatNumber(totalDeveloperKeys)}</div>
                            <p className="text-xs text-muted-foreground">
                              Number of active API Keys
                            </p>
                          </CardContent>
                      </Card>
                      </>
                    )
                   }

                    {
                      !isDataLoaded.apiRequests ? (
                        <>
                          <CardSkeletonShimmer />
                        </>
                      ):
                      (
                        <>
                          <Card>
                            <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2`}>
                              <CardTitle className={`text-sm font-medium ${!isDataLoaded ? "bg-muted animate-pulse" : ""}`}>
                                Total API Requests
                              </CardTitle>
                              <div className="p-2 rounded-full bg-gray-100 dark:bg-inherit">
                                    <BarChart className="h-4 w-4 text-purple-600" />
                                  </div>
                            </CardHeader>
                            <CardContent>
                              <div className="text-2xl font-bold">{formatNumber(totalApiRequests)}</div>
                              <p className="text-xs text-muted-foreground">
                                Cumulative number of requests
                              </p>
                            </CardContent>
                          </Card>
                        </>
                      )
                    }

                  </div>
                  {
                    !isDataLoaded.apiChartData && (
                      <>
                        <ChartCardShimmer />
                      </>
                    )
                  }
                  {
                    isDataLoaded.apiChartData && totalApiRequests > 0 && (
                      <>
                        <DeveloperKeyChart 
                          initialData={developerApiChartData}
                          //initialData={sampleApiRequestsData}
                          //initialData={sampleData}
                          />
                      </>
                    )
                  }
                  <ProjectsList />
                </div>
                
                        </>
                      )
                    }

              </TabsContent>
              <TabsContent value="keys">
                {
                   isDataLoaded.developerKeys && totalDeveloperKeys == 0 ? (
                      <>
                        <div className="mt-6 space-y-4 items-center justify-center content-center">
                          <div className="flex flex-col items-center justify-between">
                              <Search className="h-20 w-20 text-muted-foreground mb-2 animate-gradient-medium" />
                                <h3 className="text-lg font-medium mb-2">
                                  No API Keys
                                </h3>
                                <p className="text-center text-muted-foreground sm:max-w-2xl mb-4">
                                    You have not created any API keys yet. In order to interact with the TaiAI API and SDK, get started by creating a new API key.
                                </p>
                                <Dialog open={openKeyModal} onOpenChange={setOpenKeyModal}>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white">
                              Generate New Key
                            </Button>
                          </DialogTrigger>
                          <DialogContent 
                            className="sm:max-w-[425px] w-[90%] mx-auto rounded-md"
                            onInteractOutside={(e) => e.preventDefault()}
                            >
                            <DialogHeader className="items-start justify-start content-start">
                              <DialogTitle>Generate New Key</DialogTitle>
                              <DialogDescription className="items-start justify-start">
                                Create a new API Key to interact with TaiAI SDKs and API
                              </DialogDescription>
                            </DialogHeader>
                            <Form {...keyForm}>
                                <form className="" onSubmit={keyForm.handleSubmit(handleKeySubmission)}>
                                    <div className="grid gap-4 py-4">
                                      <div className="grid grid-cols-1 items-start justify-start gap-4">
                                       <FormField
                                          control={keyForm.control}
                                          name="name"
                                          render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                    Name
                                                    <span className='text-red-600'>*</span>
                                                </FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Enter key name" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                            )}
                                      />

                                        <FormField
                                          control={keyForm.control}
                                          name="project_id"
                                          render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                    Project 
                                                    <span className='text-red-600'>*</span>
                                                </FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                  <FormControl>
                                                      <SelectTrigger>
                                                        <SelectValue placeholder="Select Project wrapper"/>
                                                      </SelectTrigger>
                                                  </FormControl>
                                                  <SelectContent>
                                                    <SelectGroup>
                                                      <SelectLabel>My Projects</SelectLabel>
                                                        {
                                                            developerProjects.filter((project) => project.isActive == true).map((project, index) => (
                                                              <SelectItem key={project.id} value={project.id}>{ project.name }</SelectItem>
                                                            ))
                                                          }
                                                    </SelectGroup>
                                                  </SelectContent>
                                                  <FormDescription>Select an active project to assign this API key to.</FormDescription>
                                                      </Select>
                                                <FormMessage />
                                            </FormItem>
                                            )}
                                      />

                                      <FormField
                                          control={keyForm.control}
                                          name="environment"
                                          render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                    Environment 
                                                    <span className='text-red-600'>*</span>
                                                </FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                  <SelectTrigger>
                                                    <SelectValue placeholder="Select a verified email to display" />
                                                  </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                  <SelectItem value="prod">Production</SelectItem>
                                                  <SelectItem value="test">Test Environment</SelectItem>
                                                </SelectContent>
                                                <FormDescription>Specify if this key is to be used on production or test environment.</FormDescription>
                                              </Select>
                                                <FormMessage />
                                            </FormItem>
                                            )}
                                      />

                                        <FormField
                                          control={keyForm.control}
                                          name="description"
                                          render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                    Description
                                                </FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Enter key description" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                            )}
                                      />
                                      </div>
                                     
                                      <div className="flex flex-row gap-2 justify-between items-center">
                                        <div></div>
                                        <div className="flex flex-row items-center justify-between gap-2">
                                          <DialogClose asChild>
                                            <Button 
                                              type="button"
                                              variant="secondary" 
                                              className="rounded-md"
                                              disabled={isPending}
                                              onClick={() => {keyForm.reset()}}
                                              >
                                                Cancel
                                            </Button>
                                          </DialogClose>
                                          <Button 
                                            type="submit"
                                            disabled={isPending} 
                                            className="rounded-md bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                          >
                                            {isPending ? (
                                              <>
                                                <div className="flex flex-row gap-2 items-center justify-center">
                                                  <Loader2 className="h-8 w-8 animate-spin" />
                                                  Generating...
                                                </div>
                                              </>
                                            ) : (
                                              'Generate'
                                            )}
                                          </Button>
                                        </div>
                                      </div>
                                </div>
                                </form>
                              </Form>
                          </DialogContent>
                        </Dialog>
                          </div>
                        </div>
                      {/* <DeveloperKeyChart /> */}
                      </>
                   )
                    :
                    (
                      <>
                        <div className="mt-6 space-y-4 ">
                          <div className="flex flex-row items-center justify-between">
                          {
                                isDataLoaded.developerKeys && (
                                  <h3 className="text-lg font-medium">
                                    Overview
                                  </h3>
                                )
                              }
                              <Dialog open={openKeyModal} onOpenChange={setOpenKeyModal}>
                                    {
                                      isDataLoaded.developerKeys && (
                                        <>
                                          <DialogTrigger asChild>
                                              <Button variant="outline" className="rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white">
                                                  Generate New Key
                                              </Button>
                                          </DialogTrigger>
                                        </>
                                      )
                                    }
                                    <DialogContent 
                                      className="sm:max-w-[425px] w-[90%] mx-auto rounded-md"
                                      onInteractOutside={(e) => e.preventDefault()}
                                      >
                                      <DialogHeader className="items-start justify-start content-start">
                                        <DialogTitle>Generate New Key</DialogTitle>
                                        <DialogDescription className="items-start justify-start">
                                          Create a new API Key to interact with TaiAI SDKs and API
                                        </DialogDescription>
                                      </DialogHeader>
                                      <Form {...keyForm}>
                                          <form className="" onSubmit={keyForm.handleSubmit(handleKeySubmission)}>
                                              <div className="grid gap-4 py-4">
                                                <div className="grid grid-cols-1 items-start justify-start gap-4">
                                                <FormField
                                                    control={keyForm.control}
                                                    name="name"
                                                    render={({ field }) => (
                                                      <FormItem>
                                                          <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                              Name
                                                              <span className='text-red-600'>*</span>
                                                          </FormLabel>
                                                          <FormControl>
                                                              <Input placeholder="Enter key name" {...field} />
                                                          </FormControl>
                                                          <FormMessage />
                                                      </FormItem>
                                                      )}
                                                />

                                                  <FormField
                                                    control={keyForm.control}
                                                    name="project_id"
                                                    render={({ field }) => (
                                                      <FormItem>
                                                          <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                              Project 
                                                              <span className='text-red-600'>*</span>
                                                          </FormLabel>
                                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                  <SelectValue placeholder="Select Project wrapper"/>
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                              <SelectGroup>
                                                                <SelectLabel>My Projects</SelectLabel>
                                                                {
                                                                  developerProjects.filter((project) => project.isActive == true).map((project, index) => (
                                                                    <SelectItem key={project.id} value={project.id}>{ project.name }</SelectItem>
                                                                  ))
                                                              }
                                                              </SelectGroup>
                                                            </SelectContent>
                                                            <FormDescription>Select an active project to assign this API key to.</FormDescription>
                                                                </Select>
                                                          <FormMessage />
                                                      </FormItem>
                                                      )}
                                                />

                                                <FormField
                                                    control={keyForm.control}
                                                    name="environment"
                                                    render={({ field }) => (
                                                      <FormItem>
                                                          <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                              Environment 
                                                              <span className='text-red-600'>*</span>
                                                          </FormLabel>
                                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                          <FormControl>
                                                            <SelectTrigger>
                                                              <SelectValue placeholder="Select a verified email to display" />
                                                            </SelectTrigger>
                                                          </FormControl>
                                                          <SelectContent>
                                                            <SelectItem value="prod">Production</SelectItem>
                                                            <SelectItem value="test">Test Environment</SelectItem>
                                                          </SelectContent>
                                                          <FormDescription>Specify if this key is to be used on production or test environment.</FormDescription>
                                                        </Select>
                                                          <FormMessage />
                                                      </FormItem>
                                                      )}
                                                />

                                                  <FormField
                                                    control={keyForm.control}
                                                    name="description"
                                                    render={({ field }) => (
                                                      <FormItem>
                                                          <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                                                              Description
                                                          </FormLabel>
                                                          <FormControl>
                                                              <Input placeholder="Enter key description" {...field} />
                                                          </FormControl>
                                                          <FormMessage />
                                                      </FormItem>
                                                      )}
                                                />
                                                </div>
                                              
                                                <div className="flex flex-row gap-2 justify-between items-center">
                                                  <div></div>
                                                  <div className="flex flex-row items-center justify-between gap-2">
                                                    <DialogClose asChild>
                                                      <Button 
                                                        type="button"
                                                        variant="secondary" 
                                                        className="rounded-md"
                                                        disabled={isPending}
                                                        onClick={() =>{keyForm.reset()}}
                                                        >
                                                          Cancel
                                                      </Button>
                                                    </DialogClose>
                                                    <Button 
                                                      type="submit"
                                                      disabled={isPending} 
                                                      className="rounded-md bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white"
                                                    >
                                                      {isPending ? (
                                                      <>
                                                        <div className="flex flex-row gap-2 items-center justify-center">
                                                          <Loader2 className="h-8 w-8 animate-spin" />
                                                          Generating...
                                                        </div>
                                                      </>
                                                      ) : (
                                                        'Generate'
                                                      )}
                                                    </Button>
                                                  </div>
                                                </div>
                                          </div>
                                          </form>
                                        </Form>
                                    </DialogContent>
                                  </Dialog>
                                  <Dialog open={newKeyModalOpen} onOpenChange={(open) => {
                                        setNewKeyModalOpen(open);
                                        if (!open) setPubKey(null);
                                      }}>
                                        <DialogContent 
                                          className="sm:max-w-[425px] w-[90%] mx-auto rounded-md"
                                          onInteractOutside={(e) => e.preventDefault()}
                                          >
                                          <DialogHeader>
                                            <DialogTitle>Copy Your New API Key</DialogTitle>
                                            <DialogDescription>
                                              Copy this key and store it securely. For security reasons, it will only be shown once. This key is your gateway to the TaiAI SDK and API.
                                            </DialogDescription>
                                          </DialogHeader>
                                          <div className="mt-4">
                                            <div className="flex items-center space-x-2">
                                              <Input defaultValue={pubKey || ""} readOnly className="font-mono" />
                                              <Button onClick={handleCopyKey} variant="outline">
                                                Copy
                                              </Button>
                                            </div>
                                            <p className="mt-2 text-sm text-gray-500">
                                              Make sure to save this key somewhere safe. You won’t see it again after closing this dialog.
                                            </p>
                                          </div>
                                          <DialogClose asChild>
                                            <Button className="mt-4 w-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white hover:text-white">Close</Button>
                                          </DialogClose>
                                        </DialogContent>
                                      </Dialog>
                            </div>
                            <ApiKeyList />
                          </div>
                      </>
                    )
                }
              </TabsContent>
            </Tabs>
          </CardContent>
        </div>
        </div>
  )
}

export default Developers