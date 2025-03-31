import { Button } from "@/components/ui/button";
import Link from 'next/link'

export default function AmbassadorCTA(){
    return (
        <>
            <section className="relative overflow-scroll scrollbar-hide" id="ambassadors">
                <div className="py-12 lg:py-24 w-full mx-auto sm:max-w-5xl px-12 lg:px-0">
                    <div className="w-full rounded-lg bg-orange-600 h-[400px] content-center p-4 sm:p-0">
                        <div className="flex flex-col gap-1 items-center justify-center">
                                <h2 className="py-6 text-white text-center max-w-2xl font-bold">Do you believe in our vision and want to team up with us? </h2>
                                <p className="text-muted dark:text-gray-300">Join our Ambassador Program and team up with us to shape the future of crypto intelligence.</p>
                                <Button
                                        className="mt-6 text-xl rounded-full px-12 py-8 lg:mt-10 bg-gradient-to-r to-orange-600 from-purple-600 hover:to-purple-600 hover:from-orange-600 text-white font-bold shadow-lg hover:no-underline"
                                    >
                                            <Link href="/ambassadors" className="flex gap-2 items-center">
                                                <span className="relative">Join Program</span>
                                            </Link>
                                    </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}