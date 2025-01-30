import "server-only"

import {RemoteRunnable} from "@langchain/core/runnables/remote"
import {exposeEndpoints, streamRunnableUI} from "@/utils/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000/api/chat";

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