import { tool } from '@langchain/core/tools'
import { z } from "zod"

export const mathTool = tool(
    async({input}) =>{
        return `${input * 2}`
    },
    {
        name: "math_tool",
        description: "As simple math tool",
        schema: z.object({
            input: z.number()
            .describe("The value to multiple the with 2")
        })
    }
)

export const weatherTool = tool(
    async({ query}) =>{
        if(query.toLowerCase().includes("sf") ||
        query.toLowerCase().includes("San Franscisco")){
            return "It's 60 degrees and foggy"
        }
        return "Its 0 degrees and sunny"
    },
    {
        name: "weather_tool",
        description: "Gets the current weather of a location",
        schema: z.object({
            query: z.string()
            .describe("The query to use in your sarch")
        })
    }
)