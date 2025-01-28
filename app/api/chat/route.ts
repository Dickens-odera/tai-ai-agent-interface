import { openai } from '@ai-sdk/openai';
import { generateText, LanguageModel, streamText } from 'ai';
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

const deepseekV3 = createDeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY ?? '',
  baseURL: "https://api.deepseek.com/v1"
});

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    //model: deepseekV3('deepseek-chat') as LanguageModel,
    model: openai("gpt-4o-mini") as LanguageModel,
    system: `You are a helpful crypto assistant that responds to a crypto trader's response.
      Ensure to answer the questions in depth and a way that can be understood eve by a 5 year old child. 
      if the topic is not related to crypto or cryptocurrencies or the crypto markets or exchanges, 
      politely tell the user to ask something else as you have no access to data outside crypto.`,
    messages,
  });

  return result.toDataStreamResponse();
}