import React from "react";
import Markdown from "markdown-to-jsx";
import { cn } from "@/lib/utils"

import { Message as MessageProps } from "ai/react";
//import UpstashLogo from "@/components/upstash-logo";
import { IconUser } from "@tabler/icons-react";
import eagleLogo from '@/app/assets/logo/apple-touch-icon.png';
import Image from "next/image";
import { BotIcon } from "lucide-react";

const AgentLogo = () =>{
    return (
        <>
            <Image src={eagleLogo.src}alt="agent-logo" className="h-10 w-10" width={10} height={10} />
        </>
    )
}

const Message: React.FC<MessageProps> = ({ content, role }) => {
  const isUser = role === "user";

  return (
    <article
      className={cn(
        "mb-4 flex items-start gap-4 p-4 md:p-5 rounded-2xl",
        isUser ? "" : "bg-purple-50",
      )}
    >
      <Avatar isUser={isUser} />
      <Markdown
        className={cn(
          "py-1.5 md:py-1 space-y-4",
          isUser ? "font-semibold" : "",
        )}
        options={{
          overrides: {
            wrapper: 'article',
            ol: ({ children }) => <ol className="list-decimal">{children}</ol>,
            ul: ({ children }) => <ol className="list-disc">{children}</ol>,
          },
        }}
      >
        {content}
      </Markdown>
    </article>
  );
};

const Avatar: React.FC<{ isUser?: boolean; className?: string }> = ({
  isUser = false,
  className,
}) => {
  return (
    <div
      className={cn(
        "flex items-center justify-center size-8 shrink-0 rounded-full",
        isUser ? "bg-gray-200 text-gray-700" : "bg-orange-500",
        className,
      )}
    >
      {isUser ? <IconUser size={20} /> : <BotIcon className="w-6 h-6 bg-transparent text-white"/>}
    </div>
  );
};

export default Message;
export { Avatar };
