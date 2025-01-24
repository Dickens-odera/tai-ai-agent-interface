import BgGradient from "@/components/common/bg-gradient";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import { Waitlist } from "@clerk/nextjs";

export default function UserWaitlist() {
  return (
    <>
    <Header/>
    <main className="flex justify-center items-center py-16 mx-auto w-full inset-0 h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      <BgGradient>
        <Waitlist />
      </BgGradient>
    </main>
    <Footer />
    </>
    
  );
}
