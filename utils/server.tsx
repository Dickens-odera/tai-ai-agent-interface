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