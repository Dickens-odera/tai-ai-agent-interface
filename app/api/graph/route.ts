import { tool } from '@langchain/core/tools'
import { HumanMessage } from "@langchain/core/messages"
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { TavilySearchResults } from "@langchain/community/tools/tavily_search"
import { StateGraph, StateGraphArgs, MemorySaver, Annotation } from "@langchain/langgraph";
import { AgentState, ToolNode } from "@langchain/langgraph/prebuilt"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { weatherTool } from "@/app/api/tools"

import dotenv from "dotenv"
import { models } from '@/app/api/models';

dotenv.config()

export async function POST(request: Request){
    try{
        const {query} = await request.json();

        const GraphState = Annotation.Root({
            messages: Annotation({
                reducer: (x:any, y:any) => x.concat(y)
            })
        })

        const tools = [weatherTool]
        const toolNode = new ToolNode(tools)

        const llm = new ChatGoogleGenerativeAI({
            model: models[2].name,
            maxOutputTokens: 2048,
            apiKey: process.env.GOOGLE_API_KEY
        }).bindTools(tools)

        //when to stop/continue

        function souldContinue(state: any){
            const messages = state.messages;
            const lastMessage = messages[messages.length - 1];

            if(lastMessage.tool_calls?.length){
                return "tools";
            }

            return "__end__";
        }

        async function callModel(state: any){
            const messages = state.messages;
            const response = await llm.invoke(messages);

            return { "messages": [ response ] }
        }

        const workflow = new StateGraph(GraphState)
            .addNode("agent", callModel)
            .addNode("tools", toolNode)
            .addEdge("__start__", "agent")
            .addConditionalEdges("agent", souldContinue)
            .addEdge("tools", "agent")

        const checkPointer = new MemorySaver() //saves conversation state

        const graph = workflow.compile({checkpointer: checkPointer})

        const finalState = await graph.invoke(
            {
                messages:[
                    new HumanMessage(query)
                    //new HumanMessage("Who founded Bitcoin? Tell me more about his background including past contributions in the crypto and Bitcoin space.")
                ],
            },
            {
                configurable: { thread_id: "42"}
            }
        )

        return NextResponse.json({
            response: finalState.messages[finalState.messages.length -1].content
        })
    }catch(error: any){ 
        console.log(error);
        return NextResponse.json(error.message);
    }
}