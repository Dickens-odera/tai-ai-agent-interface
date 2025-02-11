import Header from "@/components/home/header";
import { SmoothScrollWrapper } from "@/components/home/SmoothScrollWrapper";
import Main from "@/components/Main";

export default function Home() {
  return (
    <>
     <SmoothScrollWrapper>
      <Header />
      <Main />
     </SmoothScrollWrapper>
       
    </>
    
  );
}
