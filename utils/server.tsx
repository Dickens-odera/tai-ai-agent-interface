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

        const handleInvokeModelEvent = (output: Record<string, any>)=>{
            if("tool_calls" in output && output.tool_calls.length > 0){
              const toolCall = output.tool_calls[0];
              if(!selectedToolComponent && !selectedToolUI){
                selectedToolComponent = TOOL_COMPONENT_MAP[toolCall.type];
                selectedToolUI = createStreamableUI(
                  selectedToolComponent.loading(),
                );
                ui.append(selectedToolUI?.value)
              }
            }
        }

        const handleInvokeToolsEvent = (output: Record<string, any>)=>{
          if(selectedToolUI && selectedToolComponent){
            const toolData = output.tool_result;
            selectedToolUI.done(selectedToolComponent.final(toolData));
          }
        }

        const handleChatModelStreamEvent = (
          streamEvent: StreamEvent,
          chunk: Record<string, any>
        )=>{
          if(!callbacks[streamEvent.run_id]){
            const textStream = createStreamableValue();
            ui.append(<AIMessage value={textStream.value} />);
            callbacks[streamEvent.run_id]= textStream;
           }

           if(callbacks[streamEvent.run_id]){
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

        if(
          streamEvent.event === "on_chat_model_stream" && 
          chunk && 
          typeof chunk === "object"
        ) {
            handleChatModelStreamEvent(streamEvent, chunk);
        }

        lastEventValue = streamEvent;
      }

      resolve(lastEventValue?.data.output);

      Object.values(callbacks).forEach((cb) => cb.done())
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