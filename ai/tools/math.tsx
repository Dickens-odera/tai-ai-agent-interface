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