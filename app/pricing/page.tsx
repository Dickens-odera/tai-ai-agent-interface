import Footer from '@/components/home/footer'
import Header from '@/components/home/header'
import Pricing from '@/components/home/pricing'
import React from 'react'

function PricingHome() {
  return (
    <>
    <main className='bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]'>
        <Header />
        <Pricing />
        <Footer />
    </main>
       
    </>
  )
}

export default PricingHome