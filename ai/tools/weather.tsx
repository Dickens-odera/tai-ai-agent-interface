import { tool } from '@langchain/core/tools'
import { z } from "zod"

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