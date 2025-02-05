import "server-only"

import {RemoteRunnable} from "@langchain/core/runnables/remote"
import {exposeEndpoints, streamRunnableUI} from "@/utils/server"
import { HumanMessage, AIMessage } from "@langchain/core/messages";

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000/api/chat";

export const convertChatHistoryToMessages = (
  chat_history: [role: string, content: string][],
) => {
  return chat_history.map(([role, content]) => {
    switch (role) {
      case "human":
        return new HumanMessage(content);
      case "assistant":
      case "ai":
        return new AIMessage(content);
      default:
        return new HumanMessage(content);
    }
  });
};

export function processFile(input: {
  input: string;
  chat_history: [role: string, content: string][];
  file?: {
    base64: string;
    extension: string;
  };
}) {
  if (input.file) {
    const imageTemplate = new HumanMessage({
      content: [
        {
          type: "image_url",
          image_url: {
            url: `data:image/${input.file.extension};base64,${input.file.base64}`,
          },
        },
      ],
    });
    return {
      input: input.input,
      chat_history: [
        ...convertChatHistoryToMessages(input.chat_history),
        imageTemplate,
      ],
    };
  } else {
    return {
      input: input.input,
      chat_history: convertChatHistoryToMessages(input.chat_history),
    };
  }
}

async function agent(inputs: {
  input:string;
  chat_history: [role: string,content:string][],
  file?:{
    base64: string;
    extension: string;
  };
}){
  "use server";

    const remoteRunnable = new RemoteRunnable({
      url: API_BASE_URL
    });

    const processedInputs = processFile(inputs);

    //return streamRunnableUI(remoteRunnable,processedInputs);

    return streamRunnableUI(remoteRunnable,{
      input: [
        ...inputs.chat_history.map(([role, content]) => ({
          type: role,
          content
        })),
        {
          type: "human",
          content: inputs.input
        }
      ]
    });
}

export const EndspointsContext = exposeEndpoints({ agent })