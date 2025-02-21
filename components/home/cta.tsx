import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Link from 'next/link'

export default function CTA(){
    return (
        <>
            <section className="relative overflow-hidden" id="cta">
                <div className="py-12 lg:py-24 w-full mx-auto sm:max-w-5xl px-12 lg:px-0">
                    <div className="w-full rounded-lg bg-gradient-to-tr from-indigo-500 via-orange-500  to-indigo-500 h-[400px] content-center">
                        <div className="flex flex-col gap-1 items-center justify-center">
                                <h2 className="text-white text-center max-w-2xl">Ready to unlock the power of AI in your crypto trading strategy?</h2>
                                <SignedOut>
                                    <Button
                                        className="mt-6 text-xl rounded-full px-12 py-8 lg:mt-10 bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white font-bold shadow-lg hover:no-underline"
                                    >
                                            <Link href="/waitlist" className="flex gap-2 items-center">
                                                <span className="relative">Join Waitlist</span>
        
                                            </Link>
                                    </Button>
                                </SignedOut>

                                <SignedIn>
                                    <Button
                                            className="mt-6 text-xl rounded-full px-12 py-8 lg:mt-10 bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white font-bold shadow-lg hover:no-underline"
                                        >
                                                <Link href="/dashboard" className="flex gap-2 items-center">
                                                    <span className="relative">Get Started</span>
            
                                                </Link>
                                        </Button>
                                </SignedIn>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}