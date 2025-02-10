import "server-only"

import { JSX, ReactNode, isValidElement } from "react"
import { createStreamableUI, createStreamableValue } from "ai/rsc"
import { Runnable, RunnableLambda } from "@langchain/core/runnables"
import {
    CallbackManagerForToolRun,
    CallbackManagerForRetrieverRun,
    CallbackManagerForChainRun
} from "@langchain/core/callbacks/manager"
import { StreamEvent } from "@langchain/core/tracers/log_stream"
import { OpenAIProvider } from "@ai-sdk/openai"
import { CompiledStateGraph } from "@langchain/langgraph"
import { AIProvider } from "./client"
import { AIMessage } from "@/ai/message";
import { ChartContainer, ChartLoading } from "@/components/prebuilt/chart-container"
import { LineItemsTable, LineItemsTableLoading } from "@/components/prebuilt/line-items-table"
import { WebSearchResults, WebSearchResultsLoading } from "@/components/prebuilt/web-search-results"
import { InsiderTransactionsTable, InsiderTransactionsTableLoading } from "@/components/prebuilt/insider-transactions-table"
import PriceLoader from "@/components/prebuilt/tai-responses/price-fetcher/loading"
import PriceResultComponent from "@/components/prebuilt/tai-responses/price-fetcher/price-result"

const STREAM_UI_RUN_NAME = "stream_ui_lambda"

type ToolComponent = {
    loading: (props?: any) => React.JSX.Element;
    final: (props?: any) => React.JSX.Element;
  };

type ToolComponentMap = {
  [tool: string]: ToolComponent;
};

interface PriceResultProps{
  symbol: string;
  price: string
}

const TOOL_COMPONENT_MAP: ToolComponentMap = {
    "market-analyzer": {
      loading: (props?: any) => <ChartLoading {...props} />,
      final: (props?: any) => <ChartContainer {...props} />,
    },
    "portfolio-manager": {
      loading: (props?: any) => <LineItemsTableLoading/>,
      final: (props?: any) => <LineItemsTable {...props} />,
    },
    "get-ticker-price": {
      loading: (props?: any) => <PriceLoader/>,
      final: (props?: any) => <PriceResultComponent {...props} />,
    },
    "risk-assesser": {
      loading: (props?: any) => <InsiderTransactionsTableLoading/>,
      final: (props?: any) => <InsiderTransactionsTable {...props} />,
    },
    "technical-analyzer": {
        loading: (props?: any) => <InsiderTransactionsTableLoading/>,
        final: (props?: any) => <InsiderTransactionsTable {...props} />,
    },
    "trade-axecutor": {
        loading: (props?: any) => <InsiderTransactionsTableLoading/>,
        final: (props?: any) => <InsiderTransactionsTable {...props} />,
    }
  };

  // Add this utility function at the top level
const sanitizeLangChainObject = (obj: any) => {
  if (!obj) return obj;
  
  // Handle HumanMessage/AIMessage
  if (obj._type === 'HumanMessage' || obj._type === 'AIMessage') {
    return {
      content: obj.content,
      type: obj._type,
      name: obj.name,
      // Add other needed properties
    };
  }

  // Handle other LangChain objects
  return JSON.parse(JSON.stringify(obj));
};

export type RunUICallbacks = Record<
  string,
  ReturnType<typeof createStreamableUI | typeof createStreamableValue>
>;

export type EventHandlerFields = {
  ui: ReturnType<typeof createStreamableUI>;
  callbacks: RunUICallbacks;
};

export type EventHandler =
  | ((event: StreamEvent, fields: EventHandlerFields) => void)
  | ((event: StreamEvent, fields: EventHandlerFields) => Promise<void>);

export function streamRunnableUI<RunInput, RunOutput>(
    runnable:
      | Runnable<RunInput, RunOutput>
      | CompiledStateGraph<RunInput, Partial<RunInput>>,
    inputs: RunInput,
    // options: {
    //   eventHandlers: Array<EventHandler>;
    // },
  ) {
    const ui = createStreamableUI();
    const [lastEvent, resolve] = withResolvers<
      Array<any> | Record<string, any>
    >();
  
    (async () => {
      let lastEventValue: StreamEvent | null = null;
      //const callbacks: RunUICallbacks = {};
      const callbacks: Record<string, ReturnType<typeof createStreamableUI | typeof createStreamableValue>> = {};

      let selectedToolComponent: ToolComponent | null = null;
      let selectedToolUI: ReturnType<typeof createStreamableUI> | null = null;
  
      for await (const streamEvent of (
        runnable as Runnable<RunInput, RunOutput>
      ).streamEvents(inputs, {
        version: "v1",
      })) {
        const { output,chunk} = streamEvent.data;
        const [ type ] = streamEvent.event.split("_").slice(2);

        console.log("STREAM EVENT TYPE", type)

        if (
          streamEvent.name === STREAM_UI_RUN_NAME &&
          isValidElement(streamEvent.data.output.value)
        ) {
          if (streamEvent.data.output.type === "append") {
            ui.append(streamEvent.data.output.value);
          } else if (streamEvent.data.output.type === "update") {
            ui.update(streamEvent.data.output.value);
          }
        }

        const handleInvokeModelEvent = (output: Record<string, any>)=>{
          console.log("Streaming model event result", output);
            if("tool_calls" in output && output.tool_calls.length > 0){
              const toolCall = output.tool_calls[0];
              if(!selectedToolComponent && !selectedToolUI){
                selectedToolComponent = TOOL_COMPONENT_MAP[toolCall.type];
                console.log("selected tool component type", selectedToolComponent)
                selectedToolUI = createStreamableUI(
                  selectedToolComponent.loading(),
                );
                ui.append(selectedToolUI?.value)
              }
            }
        }

        // const handleInvokeToolsEvent = (output: Record<string, any>)=>{
        //   console.log("Streaming tool result", output);
        //   if(selectedToolUI && selectedToolComponent){
        //     const toolData = output.tool_result;
        //     console.log("TOOL DATA", toolData)
        //     selectedToolUI.done(selectedToolComponent.final(toolData));
        //   }
        // }
        // const handleInvokeToolsEvent = (output: Record<string, any>) => {
        //   if (selectedToolUI && selectedToolComponent) {
        //     // Convert LangChain objects to plain objects
        //     const sanitizeData = (data: any) => {
        //       if (data?.content && data?._type) { // Check for LangChain message structure
        //         return {
        //           content: data.content,
        //           type: data._type,
        //           // Add other serializable properties
        //         };
        //       }
        //       return data;
        //     };
        
        //     const toolData = sanitizeData(output.tool_result);
        //     selectedToolUI.done(selectedToolComponent.final(toolData));
        //   }
        // };
        const handleInvokeToolsEvent = (output: Record<string, any>) => {
          if (selectedToolUI && selectedToolComponent) {
            const rawData = output.tool_result;
            const safeData = sanitizeLangChainObject(rawData);
            selectedToolUI.done(selectedToolComponent.final(rawData));
          }
        };

        const handleChatModelStreamEvent = (
          streamEvent: StreamEvent,
          chunk: Record<string, any>
        )=>{
          if(!callbacks[streamEvent.run_id]){
            const textStream = createStreamableValue();
            console.log("STREAMABLE VALUE ", textStream.value)

            const safeValue = sanitizeLangChainObject(chunk);
            //key={streamEvent.run_id.toString()}
            ui.append(<AIMessage value={textStream.value} />);
            callbacks[streamEvent.run_id]= textStream;
           }

           if (callbacks[streamEvent.run_id]) {
            const safeChunk = sanitizeLangChainObject(chunk);
            callbacks[streamEvent.run_id].append(chunk.content);
          }
        }

        if(type === "end" && output && typeof output === "object"){
          if(streamEvent.name === "invoke_model"){
            handleInvokeModelEvent(output);
          }else if(streamEvent.name === "invoke_tools"){
            handleInvokeToolsEvent(output);
          }
        }

        console.log("Stream Event:", streamEvent);
        console.log("Chunk Type:", typeof chunk, "Chunk Value:", chunk);

        console.log(streamEvent.event === "on_chat_model_stream")

        const chunkData = streamEvent.data?.chunk;

        if (
          streamEvent.event === "on_chat_model_stream" && 
          chunkData && 
          typeof chunkData === "object" && 
          !Array.isArray(chunkData)
        ) {
            handleChatModelStreamEvent(streamEvent, chunkData);
        }

        lastEventValue = streamEvent;
      }

      //resolve(lastEventValue?.data.output);
      //resolve(JSON.parse(JSON.stringify(lastEventValue?.data.output)));
      //Object.values(callbacks).forEach((cb) => cb.done())
      //ui.done();
    const resolveValue =
    lastEventValue?.data.output || lastEventValue?.data.chunk?.data?.output;
    resolve(JSON.parse(JSON.stringify(resolveValue)))
    Object.values(callbacks).forEach((cb) => cb.done());
    ui.done();
    })();

    return {ui: ui.value, lastEvent}

  }
/**
 * Yields a UI element within a runnable
 * which can be streamed to the client via `streamRunableUI`
 * @param config callback
 * @param initialValue initial React node to be sent to the client
 * @returns Vercel AI RSC compatible streamble UI
 */
export const createRunnableUI = async(
    config: 
        | CallbackManagerForToolRun
        | CallbackManagerForRetrieverRun
        | CallbackManagerForChainRun
        | undefined,
    initialValue?: ReactNode 
): Promise<ReturnType<typeof createStreamableUI>> =>{
    if(!config) throw new Error("No config provided");

    const lambda = RunnableLambda.from((init?: ReactNode) =>{
        const ui = createStreamableUI(init);
        return ui;
    }).withConfig({ runName: STREAM_UI_RUN_NAME});

    return lambda.invoke(initialValue, { callbacks: config.getChild() })
}
/**
 * Expose these endpoints outside for the client
 * We wrap the functions in order to properly resolve importing
 * client components
 * 
 * TODO reaplace with createAI instead, even though that
 * implicitly handles state management
 * See https://github.com/vercel/next.js/pull/59615
 * @param actions 
 */
export function exposeEndpoints<T extends Record<string,unknown>>(
    actions: T,
): {
    (props: { children: ReactNode}): Promise<JSX.Element>;
    $$types?: T;
}{
    return async function AI(props: { children: ReactNode}){
        return <AIProvider actions={actions}>{props.children}</AIProvider>
    }
}

/**
 * To emulate the upcoming Promise.withResolvers
 */
export function withResolvers<T>(){
   let resolve: (value: T) => void;
   let reject: (reason?: any) => void;
   
   const innerPromise = new Promise<T>((res, rej) =>{
    resolve = res;
    reject = rej;
   })

   //@ts-expect-error
   return [innerPromise,resolve, reject] as const;
}