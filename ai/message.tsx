"use client";

import { AIMessageText } from "@/components/prebuilt/message";
import { StreamableValue, useStreamableValue } from "ai/rsc";

export function AIMessage(props: { value: StreamableValue<any> }) {
  
  const [data, error, pending] = useStreamableValue(props.value);
  console.log("AI MESSAGE DATA VALUE", data)
  if (pending) {
    return <p>Loading...</p>;
  }
  if (!data) {
    return null;
  }
  if(error){
    return <p>Something went wrong.</p>
  }
  return <AIMessageText content={data} />;
}