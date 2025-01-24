import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export default function Banner() {
  return (
    <section className="lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-2 sm:py-28 sm:pt-10 2xl:pt-32 transition-all animate-in">
      <h1 className="py-6 text-center">
      Smarter Crypto Trading and Market Insights,  {" "}
        <span className="underline underline-offset-8 decoration-dashed decoration-purple-200">
        Powered by AI.
        </span>
      </h1>
      <p className=" text-center px-4 lg:px-0 lg:max-w-4xl">
        {/* Convert your video or voice into a Blog Post in seconds with the power
        of AI! */}
        {/* Trade smarter. Trade faster. Trade with confidence, powered by Eagle AI. */}
        {/* With cutting-edge AI-driven market analysis, real-time sentiment tracking, and automated trade execution, Eagle AI empowers you to stay ahead in the fast-moving crypto market. */}
        Tai AI agent is your ultimate crypto companion. Harness the power of AI-driven market analysis, sentiment tracking, and automated trading to make smarter, 
        faster decisions in the crypto market. Whether you&apos;re a seasoned pro or a newcomer, Tai equips you with the insights and tools you need to trade with confidence and 
        precision on top both Dexes and centralized exchanges alike.
      </p>
      
      <SignedOut>
        <Button
          variant={"link"}
          className="mt-6 text-xl rounded-full px-12 py-8 lg:mt-20 bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white font-bold shadow-lg hover:no-underline"
        >
          <Link href="/waitlist" className="flex gap-2 items-center">
            <span className="relative">Join Waitlist</span>
            {/* <ArrowRight className="animate-pulse" /> */}
          </Link>
        </Button>
      </SignedOut>

      <SignedIn>
        <Button
          variant={"link"}
          className="mt-6 text-xl rounded-full px-12 py-8 lg:mt-20 bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white font-bold shadow-lg hover:no-underline"
        >
          <Link href="/#pricing" className="flex gap-2 items-center">
            <span className="relative">Get Started</span>
            {/* <ArrowRight className="animate-pulse" /> */}
          </Link>
        </Button>
      </SignedIn>
    </section>
  );
}
