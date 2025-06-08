"use client"

import BgGradient from '@/components/common/bg-gradient'
import { BackgroundAnimationV2 } from '@/components/home/backgrounds/background-animation'
import Footer from '@/components/home/footer'
import Header from '@/components/home/header'
import { SignedIn, SignedOut } from '@clerk/nextjs'
import { 
  BrainIcon, 
  ChartCandlestick, 
  CheckIcon, 
  Cog, 
  Cuboid, 
  Dot, 
  Loader2, 
  Network, 
  PiggyBank, 
  Rocket,
  Server,
  Speech   
} from 'lucide-react'
import React, { useTransition } from 'react'
import images from "@/lib/shared/images"
import Image from 'next/image'
import { Button } from "@/components/ui/button";
import Link from 'next/link'
import * as z from "zod"

import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import { cn } from "@/lib/utils" 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createAmbassador } from '@/actions/ambassadors'
import { IResponse } from '@/lib/shared/interfaces'
import { toast } from 'sonner'
import { AmbassadorFormSchema } from "@/schema"
import { useTheme } from 'next-themes'

function AmbasssadorRegistrationForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof AmbassadorFormSchema>>({
      resolver: zodResolver(AmbassadorFormSchema),
      defaultValues: {
        discordId: "",
        twitterId: "",
        //website: "https://example.com",
        email: "",
        name: "",
        telegramId: ""
      }
  })

  const handleSubmit = async(
    values: z.infer<typeof AmbassadorFormSchema>
  ) =>{
    try{
      startTransition(async() =>{
        createAmbassador(values)
        .then((data: any) =>{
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

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props} id="ambassador-registration">
      <Card className="overflow-hidden">
        <CardHeader className='items-center justify-center mb-1'>
          <CardTitle className='text-2xl font-bold'>Become An Ambassador</CardTitle>
          <CardDescription className='text-balance text-muted-foreground text-center justify-center'>
            Join our ambassador program or become a partner to help shape the future of crypto intelligence.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid p-0 md:grid-cols-1">
          <Form {...form}>
          <form className="p-6 md:p-8" onSubmit={form.handleSubmit(handleSubmit)}>
            <div className="flex flex-col gap-6">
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
                          <Input placeholder="Enter your name" {...field} />
                      </FormControl>
                      {/* <FormDescription>
                          How can we call you?
                      </FormDescription> */}
                      <FormMessage />
                      </FormItem>
                  )}
                  />

                  <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                        Email
                        <span className='text-red-600'>*</span>
                      </FormLabel>
                      <FormControl>
                          <Input placeholder="Enter your email" {...field} />
                      </FormControl>
                      {/* <FormDescription>
                          Your email address
                      </FormDescription> */}
                      <FormMessage />
                      </FormItem>
                  )}
                  />

                <FormField
                  control={form.control}
                  name="telegramId"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                        Telegram ID
                        <span className='text-red-600'>*</span>
                      </FormLabel>
                      <FormControl>
                          <Input placeholder="Enter your telegram username" {...field} />
                      </FormControl>
                      {/* <FormDescription>
                          Your email address
                      </FormDescription> */}
                      <FormMessage />
                      </FormItem>
                  )}
                  />

                <FormField
                  control={form.control}
                  name="twitterId"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                       X(Formerly Twitter) Username
                        {/* <span className='text-red-600'>*</span> */}
                      </FormLabel>
                      <FormControl>
                          <Input placeholder="Enter your X username" {...field} />
                      </FormControl>
                      {/* <FormDescription>
                          Your email address
                      </FormDescription> */}
                      <FormMessage />
                      </FormItem>
                  )}
                  />

              <FormField
                  control={form.control}
                  name="discordId"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                       Discord ID
                        {/* <span className='text-red-600'>*</span> */}
                      </FormLabel>
                      <FormControl>
                          <Input placeholder="Enter your discord username" {...field} />
                      </FormControl>
                      {/* <FormDescription>
                          Your email address
                      </FormDescription> */}
                      <FormMessage />
                      </FormItem>
                  )}
                  />

                <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel className='flex flex-row items-start gap-1 justify-start'>
                        Website
                        {/* <span className='text-red-600'>*</span> */}
                      </FormLabel>
                      <FormControl>
                          <Input placeholder="Enter your website url" {...field} />
                      </FormControl>
                      {/* <FormDescription>
                          Your email address
                      </FormDescription> */}
                      <FormMessage />
                      </FormItem>
                  )}
                  />

              <Button 
                disabled={isPending} 
                type="submit" 
                className="w-full bg-gradient-to-r to-orange-600 from-purple-600 hover:to-purple-600 hover:from-orange-600 text-white"
              >
                  {isPending ? (
                      <>
                          <div className="flex flex-row gap-2 items-center justify-center">
                              <Loader2 className="h-8 w-8 animate-spin" />
                                Processing...
                          </div>
                      </>
                      ) : (
                           'Join Program'
                      )}
              </Button>
            
            </div>
          </form>
          </Form>
          {/* <div className="relative hidden bg-muted md:block">
            <img
              src="/placeholder.svg"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div> */}
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
        By joining the program, you agree to our <a href="https://docs.ajirapay.finance/legal" target='_blank'>Terms of Service</a>{" "}
        and <a href="https://docs.ajirapay.finance/legal/terms-of-use" target='_blank'>Privacy Policy</a>.
      </div>
    </div>
  )
}


function Ambassadors() {
  const {theme} = useTheme()
  return (
    <>
        <Header/>

        <main className={`mx-auto w-full inset-0 h-full ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''}`}>
        <BgGradient />
        <BackgroundAnimationV2 />
        <section className="lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-2 sm:py-28 sm:pt-10 2xl:pt-32 transition-all animate-in">
      <h1 className="py-6 text-center">
        Join The TaiAI  {" "}
        <span className="light:text-orange-500"
          //underline underline-offset-8 dark:decoration-dashed  dark:decoration-transparent decoration-purple-200
        >
        Ambassador Program
        </span>
      </h1>
      <p className=" text-center px-4 lg:px-0 lg:max-w-4xl">
        We are seeking like-minded partners in our journey of shaping the future of crypto intelligence with TaiAi. As an ambassador, you will bring onboard your expertise and serve in different capacities to help drive TaiAi forward and achieve the objectives and goals of TaiAi.
      </p>
      
      <Button
          variant={"link"}
          className="mt-6 text-xl rounded-full px-12 py-8 lg:mt-20 bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white font-bold shadow-lg hover:no-underline"
        >
          <Link href="/ambassadors#ambassador-registration" className="flex gap-2 items-center">
            <span className="relative">Join Program</span>
           
          </Link>
        </Button>
    </section>
    <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
    </div>
    <section className="w-[90%] lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-28 sm:pt-10 2xl:pt-32 transition-all animate-in">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
      <div className="flex items-center justify-center w-full pb-6">
        <h2 className="font-bold text-xl  mb-0 text-orange-600">
          Who are we looking for?
        </h2>
      </div>
      <div className="justify-center items-center flex">
        <p 
            className="text-center px-4 lg:px-0 lg:max-w-4xl mb-24"
            >
           We are  looking for serious individuals or institutions alike who share in our beliefs and vision of democratizing access to crypto intelligence and ready to bring onboard their expertise, networks or finances aimed at making TaiAi a success.       
        </p>
      </div>

      <div className="grid 2xl:grid-cols-2 sm:grid-cols-2 items-center justify-center gap-4 lg:gap-10 lg:max-w-4xl mx-auto">
        <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
            <p className="flex items-center justify-center">
            <Speech  size={80} strokeWidth={0.5} color="#f97316" />
            </p>
          <p 
            className="text-center font-medium">
                KOL(s) and Yappers
          </p>
          <p className="text-md text-start">
            You have a huge following on X, Farcaster, Youtube or other crypto or AI native social platforms where you can use your expertise to help drive awareness about TaiAi and help us expand and grow our community.
          </p>

        </div>
       
        <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
          <p className="flex items-center justify-center">
          <PiggyBank  size={80} strokeWidth={0.5} color="#f97316" />
          </p>
          <p className="text-center font-medium">
            Initial Investors
          </p>
          <p className="text-md text-start">You are willing to finance our initial activities either through deploying your initial capital or have connections and networks that you can bring onboard that can help us establish crucial strategic partnerships aimed at making TaiAi a success.</p>
        
        </div>

        <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
            <p className="flex items-center justify-center">
            <Network  size={80} strokeWidth={0.5} color="#f97316" />
            {/* <Image src={images.DecentralizedNetwork} className='text-orange-600' width={80} height={80} alt='dex' style={{color: "#f97316"}} /> */}
            </p>
          <p 
            className="text-center font-medium">
                Centralized Exchanges
          </p>
          <p className="text-md text-start">You are a top-tier Centralized Exchange willing to list our ecosystem token and bring it to the masses.</p>

        </div>
        <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
            <p className="flex items-center justify-center">
            <Network  size={80} strokeWidth={0.5} color="#f97316" />
            </p>
          <p 
            className="text-center font-medium">
                Decentralized Exchanges
          </p>
          <p className="text-md text-start">You are a top-tier Dentralized Exchange willing to list our ecosystem token on your Dex and help bring it to the masses.</p>

        </div>
        <div className="flex flex-col gap-4 mb-4 sm:hover:mb-0 hover:mb-10 sm:mb-0 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
            <p className="flex items-center justify-center">
            <Cuboid  size={80} strokeWidth={0.5} color="#f97316" />
            </p>
                
          <p className="text-center font-medium">
            Web3 Projects.
          </p>
          <p className="text-md text-start">You are an established Web3 and blockchain project willing to partner with our team for a mutual vision and help grow our ecosystems together.</p>
        </div>
        <div className="flex flex-col gap-4 sm:hover:mb-0 hover:mb-10 shadow-lg transition-transform hover:scale-105 relative h-full lg:gap-8 z-10 p-8 rounded-box border-[1px] border-gray-500/20 rounded-2xl">
            <p className="flex items-center justify-center">
            <Server size={80} strokeWidth={0.5} color="#f97316"/>
            </p>
                
          <p className="text-center font-medium">
            Decentralized Compute Providers
          </p>
          <p className="text-md text-start">You are a decentralized compute or cloud platform where our team can benefit from your infrastructure to deploy TaiAi AI inference tools and services.</p>
        </div>
      </div>
    </section>
    <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
    </div>
    <section className='flex min-h-svh flex-col items-center justify-center p-6 md:p-10 '>
        <div className='w-full mx-auto sm:max-w-xl'>
            <AmbasssadorRegistrationForm />
        </div>
    </section>
    <div className="flex items-center justify-center">
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
        <Dot className="text-orange-400"></Dot>
    </div>
    <Footer />
    </main>
    </>
  )
}

export default Ambassadors