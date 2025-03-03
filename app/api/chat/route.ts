import { openai } from '@ai-sdk/openai';
import { streamText, convertToCoreMessages, createDataStreamResponse, tool, LanguageModel, JSONValue, type Message, generateObject } from 'ai';
import { z } from 'zod';
import { generateUUID, getMostRecentUserMessage } from '@/utils/chat/chatUtils';
import { createChat, deleteChatById, generateTitleFromUserMessage, getChatById, saveMessages } from '@/actions/chat';
import { useGlobalContext } from '@/hooks/useGlobalContext';
import { auth, currentUser } from '@clerk/nextjs/server'
import { sanitizeResponseMessages } from '@/lib/utils';

export const maxDuration = 30;

type AllowedTools = 
| 'tokenPriceTool'
| 'weatherTool'
| 'convertFahrenheitToCelsius'
| 'technicalAnaLyzer'

const taiAiTools: AllowedTools[] =[
  'tokenPriceTool',
  'weatherTool',
  'convertFahrenheitToCelsius',
  'technicalAnaLyzer'
]

const allTools: AllowedTools[] = [...taiAiTools];

const pendingToolExecutions: Map<string, { toolName: string; params: any; resolve: (value: any) => void }> = new Map();

export async function POST(req: Request) {
  const { id, messages } : {
    id: string,
    messages: Array<Message>
  } = await req.json();

  const coreMessages = convertToCoreMessages(messages);
  const userMessage = getMostRecentUserMessage(coreMessages);

  const { userId } = await auth();

  if(!userId){
    return new Response('Unauthorized', { status: 400 });
  }

  if (!userMessage) {
    return new Response('No user message found', { status: 400 });
  }

  const chat = await getChatById({ id });

  if (!chat) {
    const title = await generateTitleFromUserMessage({ message: userMessage });
    await createChat({ id: id, title: title, userId: userId });
  }

  const userMessageId = generateUUID();

  await saveMessages({
    messages: [
      { 
        ...userMessage, 
        id: userMessageId, 
        chatId: id,
        createdAt: new Date(),
        //updatedAt: new Date(),
        //deletedAt: null,
        content: userMessage.content as JSONValue
      },
    ],
  });

  const toolCallCache = new Set<string>()

  const shouldExecuteToolCall = (toolName: string, params: any): boolean =>{
    const key = JSON.stringify({ toolName, params});
    if(toolCallCache.has(key)){
      return false;
    }
    toolCallCache.add(key);
    return true;
  }

  return createDataStreamResponse({
    execute: async (dataStream) =>{
      dataStream.writeData({
        type: "user-message-id",
        content: userMessageId
      })

      dataStream.writeData({
        type: 'query-loading',
        content: {
          isLoading: true,
          taskNames: ['Analyzing your query...']
        }
      });

      const { object } = await generateObject({
        model: openai('gpt-4o-mini') as LanguageModel,
        output: 'array',
        schema: z.object({
          task_name: z.string(),
          class: z
            .string()
            .describe('The name of the sub-task'),
        }),
        prompt: `You are a reasoning agent tasked with breaking down a user query into minimal, tightly-scoped sub-tasks. 
        Given the user query: "${userMessage.content}", 
        identify the primary intent and create the fewest sub-tasks needed to fully answer it. 
        - Use present progressive tense (e.g., "Analyzing BTC technicals", "Fetching BTC price").
        - Include the ticker (e.g., BTC) only if explicitly mentioned or implied in the query.
        - For technical analysis queries (e.g., "technical analysis for BTC"), use only "Analyzing [ticker] technicals" and rely on the technicalAnaLyzer tool, which includes price data (open, high, low, close).
        - For real-time price queries (e.g., "current BTC price"), use only "Fetching [ticker] price".
        - Avoid redundant tasks; if technical analysis is requested, do not add a separate price fetch unless real-time price is explicitly asked for.
        - Keep task names short (max 5 words), clear, and tool-actionable.`,
      });

      // Stream the tasks in the query loading state
      dataStream.writeData({
        type: 'query-loading',
        content: {
          isLoading: true,
          taskNames: object.map(task => task.task_name)
        }
      });

      let receivedFirstChunk = false;

      // Create a transient version of coreMessages with task names
      const coreMessagesWithTaskNames = [...coreMessages];
      // Replace the last user message content with task names
      const lastMessage = coreMessagesWithTaskNames[coreMessagesWithTaskNames.length - 1];
      if (coreMessagesWithTaskNames.length > 0 && lastMessage?.role === 'user') {
        const taskList = object.map(task => task.task_name).join('\n');
        coreMessagesWithTaskNames[coreMessagesWithTaskNames.length - 1] = {
          role: 'user',
          content: taskList
        };
      }

      const result = streamText({
        model: openai('gpt-4o-mini') as LanguageModel, //gpt-4o-mini, o3-mini
        messages: coreMessagesWithTaskNames,//convertToCoreMessages(messages),
        system: `You are Tai, a helpful crypto assistant developed by Ajira Pay Finance. 
        The current date is ${new Date().toLocaleDateString()}. 
        Your goal is to provide detailed, clear, and actionable responses to user queries about cryptocurrencies. 
        - For technical analysis queries, use only the technicalAnaLyzer tool, which provides comprehensive data including open, high, low, close prices and indicators (SMA_20, EMA_20, RSI, MACD, etc.). Do not call tokenPriceTool unless real-time price is explicitly requested (e.g., "current price of BTC").
        - When explaining technical analysis, include:
        1. A clear summary of the trend (Bullish, Bearish, or Neutral) and the key factors driving it.
        2. Detailed explanations of key indicators (e.g., SMA_20, EMA_20, RSI, MACD, Stochastic, Ichimoku, etc.), what their values mean, and how they influence the trend.
        3. Potential price movement implications based on the analysis (e.g., likely to rise, fall, or consolidate).
        4. Caveats or considerations (e.g., market volatility, data recency, external factors like news).
        - Use a conversational tone suitable for both novice and experienced traders, explaining technical terms simply when needed. 
        - Minimize API calls by relying on the most relevant tool for the query.
        - If a ticker is unsupported, respond with an error message and suggest alternatives (e.g., BTC, ETH)`,
        experimental_activeTools: allTools,
        maxSteps: 5,
        onChunk(event) {
          const isToolCall = event.chunk.type === 'tool-call';
          if (!receivedFirstChunk && !isToolCall) {
            receivedFirstChunk = true;
            // Set query-loading to false on first token
            dataStream.writeData({
              type: 'query-loading',
              content: {
                isLoading: false,
                taskNames: []
              }
            });
          }
        },
        onFinish: async({ response }) =>{
          await new Promise((resolve) => setTimeout(resolve, 1000));

          if(userId){
            try{
              const responseMessagesWithoutIncompleteToolCalls = sanitizeResponseMessages(response.messages);
              if(responseMessagesWithoutIncompleteToolCalls.length > 0){
                await saveMessages({
                  messages: responseMessagesWithoutIncompleteToolCalls.map((message) => {
                    const messageId = generateUUID();
  
                    if(message.role === "assistant"){
                      dataStream.writeMessageAnnotation({
                        messageIdFromServer: messageId
                      })
                    }
  
                    return {
                      id: messageId,
                      chatId: id,
                      role: message.role,
                      content: message.content,
                      createdAt: new Date()
                    }
                  })
                })
              }else{
                console.log('No valid messages to save');
              }
            }catch(error){
              console.error('Failed to save chat:', error);
            }
          }
        },
        tools: {
          weatherTool: tool({
            description: 'Get the weather in a location (fahrenheit)',
            parameters: z.object({
              location: z.string().describe('The location to get the weather for'),
            }),
            execute: async ({ location }) => {
              if(!shouldExecuteToolCall("weatherTool", { location })){
                return null;
              }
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
              if(!shouldExecuteToolCall("convertFahrenheitToCelsius", { temperature })){
                return null;
              }
              const celsius = Math.round((temperature - 32) * (5 / 9));
              return {
                celsius,
              };
            },
          }),
          technicalAnaLyzer: tool({
              description: "Performs technical analysis on a crypto ticker, including open, high, low, close prices and indicators (SMA_20, EMA_20, RSI, MACD, etc.). Use this for all technical analysis queries unless real-time price is explicitly requested.",
              parameters: z.object({
                ticker: z.string().describe("The asset symbol on which the technical analysis should be performed.")
              }),
              execute: async({ ticker }: { ticker : string}) =>{
                if(!shouldExecuteToolCall("technicalAnaLyzer", { ticker })){
                  return null;
                }

                ticker = ticker.toUpperCase()
                const symbol = `${ticker}-USD`

                const endpoint = `https://tai-backend-v1.ajirapay.finance/api/v1/${symbol}/analysis`
                //get the historical price of the asset
                //calculate the technical analysis parameters
                //pass this result to an LLM
                //return result to the user
                //recommendation from AI - Buy|Sell|Hold
                //RSI
                //MACD
                //MA_50
                //MA_200

                try{

                  const apiKey = process.env.TAI_AI_API_KEY;

                  if(!apiKey){
                    throw new Error("Missing configuration");
                  }

                  const headers = {
                    "Access-Control-Allow-Origin": "*",
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                  }
                  
                  const response = await fetch(endpoint,{
                    headers: headers
                  })
      
                  if(!response.ok){
                    throw new Error(`Failed to fetch ${ticker} technical analysis data`)
                  }
      
                  const data = await response.json()
                  
                  if(data['success'] == true){

                    
                    const analysisData = {
                      ticker: ticker,
                      symbol: symbol,
                      trend: data['trend'],
                      open: data['data']['open'],
                      close: data['data']['close'],
                      high: data['data']['high'],
                      low: data['data']['low'],
                      sma20: data['data']['SMA_20'],
                      ema20: data['data']['EMA_20'],
                      rsi: data['data']['RSI'],
                      macd: data['data']['MACD'],
                      macdSignal: data['data']['MACD_SIGNAL'],
                      macdDiff: data['data']['MACD_DIFF'],
                      bbUpper: data['data']['BB_UPPER'],
                      bbLower: data['data']['BB_LOWER'],
                      bbMiddle: data['data']['BB_MIDDLE'],
                      atr: data['data']['ATR'],
                      ichimokuA: data['data']['ICHIMOKU_A'],
                      ichimokuB: data['data']['ICHIMOKU_B'],
                      stochK: data['data']['STOCH_K'],
                      stochD: data['data']['STOCH_D'],
                      cci: data['data']['CCI'],
                      obv: data['data']['OBV'],
                      timestamp: data['data']['timestamp']
                    }

                    return analysisData
                  }

                  return `Error: No technical analysis data available for "${ticker}". Please Try any other asset like BTC, ETH, or SOL instead.`;
                }catch(error){
                  console.log(error)
                  return `Error: Failed to retrieve technical analysis for "${ticker}". Please ensure the ticker is correct (e.g., BTC, ETH, SOL).`;
                }
              }
          }),
          tokenPriceTool: tool({
            description: "Fetches the real-time price of a crypto asset (last price, 24h change. etc). Use only for explicit real-time price queries, not technical analysis.",
            parameters: z.object({
              ticker: z.string().describe("The asset symbol to fetch the real-time price for")
            }),
            execute: async({ ticker }: { ticker: string }) =>{
              if(!shouldExecuteToolCall("tokenPriceTool", { ticker })){
                return null;
              }
              ticker = ticker.toUpperCase()
              const symbol = `${ticker}USDT`
              const endpoint = `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`
              const _24hrPriceEndpoint = `https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`
              let price
    
              const taiBackendURL = `https://tai-backend-v1.ajirapay.finance/api/v1/${ticker}/price`
          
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
                const apiKey = process.env.TAI_AI_API_KEY;

                  if(!apiKey){
                    throw new Error("Missing configuration");
                  }

                const headers = {
                  "Access-Control-Allow-Origin": "*",
                  "Accept": "application/json",
                  "Content-Type": "application/json",
                  "Authorization": `Bearer ${apiKey}`
                }
    
                const response = await fetch(taiBackendURL,{
                  headers: headers
                })
    
                if(!response.ok){
                  return `Error: Failed to retrieve the price for "${ticker}". Please ensure the ticker is correct (e.g., BTC, ETH, SOL).`;

                  //throw new Error(`Failed to fetch ${ticker} price`)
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
                return `Error: Failed to retrieve the price for "${ticker}". Please ensure the ticker is correct (e.g., BTC, ETH, SOL).`;
                //throw new Error(`Something went wrong getting ${ticker} price`)
              }
            }
          })
        },
      });

      //return result.toDataStreamResponse();
      result.mergeIntoDataStream(dataStream);
    }
  })
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return new Response('ID Not Found', { status: 404 });
  }

  const user = await auth();

  if (!user) {
    return new Response('Unauthorized', { status: 401 });
  }

  try {
    const chat = await getChatById({ id });

    if (chat?.userId !== user.userId) {
      return new Response('Unauthorized', { status: 401 });
    }

    await deleteChatById({ id });

    return new Response('Chat deleted', { status: 200 });
  } catch (error) {
    return new Response('An error occurred while processing your request', {
      status: 500,
    });
  }
}