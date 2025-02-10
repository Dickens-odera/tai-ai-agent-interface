import { openai } from '@ai-sdk/openai';
import { streamText, convertToCoreMessages, tool, LanguageModel } from 'ai';
import { headers } from 'next/headers';
import { z } from 'zod';
import Binance from 'binance-api-node'

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4o-mini') as LanguageModel,
    messages: convertToCoreMessages(messages),
    system: "You are Tai, a helpful crypto assistant designed and devepoled by Ajira Pay Finance",
    tools: {
      weather: tool({
        description: 'Get the weather in a location (fahrenheit)',
        parameters: z.object({
          location: z.string().describe('The location to get the weather for'),
        }),
        execute: async ({ location }) => {
          const temperature = Math.round(Math.random() * (90 - 32) + 32);
          return {
            location,
            temperature,
          };
        },
      }),
      convertFahrenheitToCelsius: tool({
        description: 'Convert a temperature in fahrenheit to celsius',
        parameters: z.object({
          temperature: z
            .number()
            .describe('The temperature in fahrenheit to convert'),
        }),
        execute: async ({ temperature }) => {
          const celsius = Math.round((temperature - 32) * (5 / 9));
          return {
            celsius,
          };
        },
      }),
      tokenPriceTool: tool({
        description: "Fetches the real-time price of an asset",
        parameters: z.object({
          ticker: z.string().describe("The asset symbol to fetch the price for")
        }),
        execute: async({ ticker }: { ticker: string }) =>{
          ticker = ticker.toUpperCase()
          const symbol = `${ticker}USDT`
          const endpoint = `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`
          const _24hrPriceEndpoint = `https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`
          let price

          const taiBackendURL = `https://tai-backend-v1.ajirapay.finance/api/v1/${symbol}/price`
      
          // {
          //   "symbol": "BNBBTC",
          //   "priceChange": "-94.99999800",
          //   "priceChangePercent": "-95.960",
          //   "weightedAvgPrice": "0.29628482",
          //   "prevClosePrice": "0.10002000",
          //   "lastPrice": "4.00000200",
          //   "lastQty": "200.00000000",
          //   "bidPrice": "4.00000000",
          //   "bidQty": "100.00000000",
          //   "askPrice": "4.00000200",
          //   "askQty": "100.00000000",
          //   "openPrice": "99.00000000",
          //   "highPrice": "100.00000000",
          //   "lowPrice": "0.10000000",
          //   "volume": "8913.30000000",
          //   "quoteVolume": "15.30000000",
          //   "openTime": 1499783499040,
          //   "closeTime": 1499869899040,
          //   "firstId": 28385,   // First tradeId
          //   "lastId": 28460,    // Last tradeId
          //   "count": 76         // Trade count
          // }
          try{

            const headers = {
              "Access-Control-Allow-Origin": "*",
              "Accept": "application/json",
              "Content-Type": "application/json"
            }

            const response = await fetch(taiBackendURL,{
              headers: headers
            })

            if(!response.ok){
              throw new Error(`Failed to fetch ${ticker} price`)
            }

            const data = await response.json()
            
            return {
              symbol: data['symbol'],
              price: parseFloat(data['lastPrice']),
              change24h: parseFloat(data['priceChangePercent']),
              name: ticker
            }
          }catch(error:any){
            console.error(error.message);
            throw new Error(`Something went wrong getting ${ticker} price`)
          }
        }
      })
    },
  });

  return result.toDataStreamResponse();
}