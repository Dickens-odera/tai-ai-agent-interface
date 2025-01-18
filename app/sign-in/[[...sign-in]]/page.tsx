import BgGradient from "@/components/common/bg-gradient";
import Header from "@/components/home/header";
import { SignIn } from "@clerk/nextjs";
import Footer from "@/components/home/footer";

export default function SignInPage() {
  return (
    <>
    <Header />
    <main className="flex justify-center items-center py-16 mx-auto w-full inset-0 h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      <BgGradient>
        <SignIn />
      </BgGradient>
    </main>
    <Footer/>
    </>
    
  );
}
