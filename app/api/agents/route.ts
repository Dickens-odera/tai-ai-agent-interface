import { tool } from '@langchain/core/tools'
import { z } from "zod"
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { ChatPromptTemplate } from "@langchain/core/prompts"
import { createToolCallingAgent, AgentExecutor } from  'langchain/agents'
import { NextRequest, NextResponse } from "next/server"
import { TavilySearchResults } from "@langchain/community/tools/tavily_search"
import dotenv from "dotenv"
import { mathTool } from "@/app/api/tools"

dotenv.config();

interface modelProp{
    name: string;
    description?: string;
    provider: string;
}

const geminiModels: modelProp[] = [
    {
        name: "gemini-pro",
        provider: "google"
    },
    {
        name: "gemini-1.5-flash",
        provider: "google"
    }
];

export async function POST(request: NextRequest){
    try{
        const {query} = await request.json();

        const googleApiKey = process.env.GOOGLE_API_KEY;

        if(!googleApiKey){
            return NextResponse.json("Missing Google Gemini Api Key")
        }

        const searchTool = new TavilySearchResults({
            maxResults: 2,
        })

        const tools = [searchTool, mathTool]

        const llm = new ChatGoogleGenerativeAI({
            model: geminiModels[0].name,
            maxOutputTokens: 2048,
            apiKey: googleApiKey
        })

        const prompt = ChatPromptTemplate.fromMessages([
            [
                "system",
                `You are a helpful assistant that answers the following questions as best as you can.
                 You have access to the following tools`
            ],
            ["placeholder","{chat_history}"],
            ["human", "{input}"],
            ["placeholder", "{agent_scratchpad}"]
        ])
        
        const agent = createToolCallingAgent({
            llm: llm,
            tools: tools,
            prompt: prompt
        })

        const agentExecutor = new AgentExecutor({
            agent: agent,
            tools: tools
        })

        const result = await agentExecutor.invoke({
            input: query
        })

        return NextResponse.json(result);

    }catch(error: any){
        console.log(error)
        return NextResponse.json(error.message);
    }
}