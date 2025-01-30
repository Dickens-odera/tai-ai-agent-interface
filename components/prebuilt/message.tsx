import Markdown from "react-markdown";
//import Markdown from "markdown-to-jsx";
import { cn } from "@/lib/utils"
import { Avatar } from "../common/message";
export interface MessageTextProps {
  content: string;
}

export function AIMessageText(props: MessageTextProps) {
  return (
   <article>
    <div 
    className="flex mr-auto w-fit max-w-[700px] bg-purple-50 rounded-md px-2 py-1 mt-3">
      <div className="text-normal text-left break-words">
      <Avatar isUser={false} />
        <Markdown>
          { props.content }
        </Markdown>
      </div>
    </div>
   </article>
  );
}

export function HumanMessageText(props: MessageTextProps) {
  return (
    <>
    <div className="flex flex-row items-center justify-start gap-1">
      <div className="flex ml-auto w-fit max-w-[700px] bg-gray-200 rounded-md px-2 py-1">
        <div className="text-normal text-gray-800 text-left break-words">
          {props.content}
        </div>
      </div>
      <Avatar isUser={true} />
    </div>

    </>

  );
}
