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

const STREAM_UI_RUN_NAME = "stream_ui_lambda"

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