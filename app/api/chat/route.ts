import { openai } from '@ai-sdk/openai';
import { generateText, LanguageModel, streamText, type CoreMessage } from 'ai';
import { AIMessage, ChatMessage, HumanMessage } from "@langchain/core/messages";
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { createRetrieverTool } from "langchain/tools/retriever";
import { AgentExecutor, createOpenAIFunctionsAgent } from "langchain/agents";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";
import { deepseek } from '@ai-sdk/deepseek';
import { createDeepSeek } from '@ai-sdk/deepseek';
//import { initChatModel } from "@langchain/community/chat_models/universal";
import { ChatDeepSeek } from "@langchain/deepseek";

const deepseekV3 = createDeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY ?? '',
  baseURL: "https://api.deepseek.com/v1"
});

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: CoreMessage[] } = await req.json()

  // const deepseekR1 = await initChatModel("deepseek-r1", {
  //   modelProvider: "ollama"
  // })

  const deepseekLLM = new ChatDeepSeek({
    model: "deepseek-reasoner", //deepseek-r1
    temperature: 0,
    // other params...
  });

  const result = streamText({
    //model: deepseekV3('deepseek-chat') as LanguageModel,
    model: openai("gpt-4o-mini") as LanguageModel,
    // temperature: 0.7,
    // maxRetries: 5,
    // onFinish: ()=>{
    //   console.log("Task complete")
    // },
    system: `You are Tai, a helpful crypto assistant designed and devepoled by Ajira Pay Finance.
      Your work and goal is to respond to a crypto trader's questions with precision and speed.
      If you receive a greeting from the user, generate a welcome message that is very professional yet appealing, in your greeting response, also say who you are and what you can help the user with.
      Ensure to answer the questions in depth and in such a way that can be understood by anyone, whether a native or a non-native in crypto. 
      if the topic is not related to crypto or cryptocurrencies or the crypto markets or exchanges, 
      politely tell the user to ask you something else related to crypto and the general crypto market as you have no access to data outside crypto. 
      Be precise and straight forward giving explanations where possible to enhance a deeper and better understanding from your response.
      Be very friendly yet very professional.
      
      Some of the key areas of your specialization include but not limited to:
      1. Real-time crypto markets analysis.
      2. Portfolio Management.
      3. Risk Assessment.
      4. Technical Analysis of the crypto markets and crypto data.
      5. Sentiment Analysis on crypto and crypto tickers.
      6. Real-time Trade Execution.
      7. General information about crypto, cryptocurrencies or the crypto market.`,
    messages,
  });

  return result.toDataStreamResponse();
}