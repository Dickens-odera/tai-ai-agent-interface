"use server"

import { IMoralisMarketResponse } from "@/lib/shared/interfaces"

export const getTopPerformingMarketsByMarketCap = async() =>{
    try{
        const endpoint = "https://tai-backend-v1.ajirapay.finance/api/v1/markets/summary"

        const TAI_AI_API_KEY = process.env.TAI_AI_API_KEY;

        if(TAI_AI_API_KEY || TAI_AI_API_KEY == null){
          throw new Error("Unauthorized");
        }

        const headers = {
            "Access-Control-Allow-Origin": "*",
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": `Bearer ${TAI_AI_API_KEY}`
          }

          const response = await fetch(endpoint,{
            headers: headers
          })

          if(!response.ok){
            throw new Error(`Failed to fetch assets`)
          }
          
          const data = await response.json()

          return data

    }catch(error){
        console.log(error);
        throw new Error(`Server error`)
    }
}