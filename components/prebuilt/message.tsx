"use client"

import Markdown from "react-markdown";
//import Markdown from "markdown-to-jsx";
import { cn } from "@/lib/utils"
import { Avatar } from "../common/message";
import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";

// export interface MessageTextProps {
//   content: string| HumanMessage | AIMessage | SystemMessage;
// }

export interface MessageTextProps {
  content: string | {
    content: string;
    type?: 'human' | 'ai' | 'system';
    // Add other serializable properties if needed
  };
}
export function AIMessageText(props: MessageTextProps) {
  const content = typeof props.content === 'string' 
    ? props.content 
    : props.content.content;

  return (
    <article>
      <div className="flex mr-auto w-fit max-w-[700px] bg-purple-50 dark:bg-black rounded-md px-2 py-1 mt-2 mb-2">
        <div className="text-normal text-left break-words">
          <div className="flex flex-row items-center justify-start gap-1">
            <Avatar isUser={false} />
            <p className="font-semibold text-md">Tai</p>
          </div>
          <Markdown className="">
            {content}
          </Markdown>
        </div>
      </div>
    </article>
  );
}

export function HumanMessageText(props: MessageTextProps) {
  const content = typeof props.content === 'string'
    ? props.content
    : props.content.content;

  return (
    <div className="flex flex-row items-center justify-start gap-1 mb-2">
       <Avatar isUser={true} />
      <div className="flex ml-auto w-fit max-w-[700px] bg-gray-200 rounded-md px-2 py-1">
        <div className="text-normal text-gray-800 text-left break-words">
          {content}
        </div>
      </div>
      {/* <Avatar isUser={true} /> */}
    </div>
  );
}
