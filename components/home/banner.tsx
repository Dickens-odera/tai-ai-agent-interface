import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

export default function Banner() {
  return (
    <section className="lg:max-w-6xl mx-auto flex flex-col z-0 items-center justify-center py-16 sm:py-28 sm:pt-10 2xl:pt-32 transition-all animate-in">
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
        EagleAI agent is your ultimate crypto companion. Harness the power of AI-driven market analysis, sentiment tracking, and automated trading to make smarter, 
        faster decisions in the crypto market. Whether you&apos;re a seasoned pro or a newcomer, Eagle AI equips you with the insights and tools you need to trade with confidence and 
        precision on top both Dexes and centralized exchanges alike.
      </p>

      <Button
        variant={"link"}
        className="mt-6 text-xl rounded-full px-12 py-8 lg:mt-20 bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-white font-bold shadow-lg hover:no-underline"
      >
        <Link href="/#pricing" className="flex gap-2 items-center">
          <span className="relative">Try EagleAI </span>
          <ArrowRight className="animate-pulse" />
        </Link>
      </Button>
    </section>
  );
}
