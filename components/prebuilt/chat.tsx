"use client";

import React, { isValidElement, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EndspointsContext } from "@/utils/agent";
import { useActions } from "@/utils/v2-graph-agent/client";
import { LocalContext } from "@/lib/shared/local-context";
import { HumanMessageText } from "./message";
import { Textarea } from "@/components/ui/textarea"
import { Avatar } from "../common/message";
import { cn } from "@/lib/utils";
import { IconArrowBack } from "@tabler/icons-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { CornerDownLeft } from 'lucide-react';
import { INITIAL_QUESTIONS } from "../ui/dashboard/agents";

function convertFileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result as string;
      resolve(base64String.split(",")[1]); // Remove the data URL prefix
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsDataURL(file);
  });
}

function FileUploadMessage({ file }: { file: File }) {
  return (
    <div className="flex w-full max-w-fit ml-auto">
      <p>File uploaded: {file.name}</p>
    </div>
  );
}

const serializeLastEvent = (event: any) => JSON.parse(JSON.stringify(event));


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

export default function Chat() {
  const actions = useActions<typeof EndspointsContext>();
  const isMobile = useIsMobile();

  const [elements, setElements] = useState<React.JSX.Element[]>([]);
  const [history, setHistory] = useState<[role: string, content: any][]>([]);
  const [input, setInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File>();

  const formRef = useRef<HTMLFormElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [streaming, setStreaming] = useState<boolean>(false);

  async function onSubmit(input: string) {
    const newElements = [...elements];
    let base64File: string | undefined = undefined;
    let fileExtension = selectedFile?.type.split("/")[1];
    if (selectedFile) {
      base64File = await convertFileToBase64(selectedFile);
    }

    const element = await actions.agent({
      input,
      chat_history: history,
      file:
        base64File && fileExtension
          ? {
            base64: base64File,
            extension: fileExtension,
          }
          : undefined,
    });

    const aiResponseKey = `${Date.now()}-ai`;

    newElements.push(
      <div className="flex flex-col w-full gap-1 mt-auto" key={aiResponseKey}>
        {selectedFile && <FileUploadMessage file={selectedFile}/>}
        <HumanMessageText content={input}/>
        <div className="flex flex-col gap-1 w-full max-w-fit mr-auto">
        {isValidElement(element.ui) ? element.ui : null}
        </div>
      </div>,
    );
   
    //consume the value stream to obtain the final string value
    //after which we can append to our chat history state
    (async () => {
      let lastEvent:Record<string, any> = await element.lastEvent;
      console.log("LAST EVENT", lastEvent);

      if (typeof lastEvent === "object" && lastEvent !== null) {
        if (lastEvent.result) {
          console.log("RESULT TYPE")
          const aiMessage = lastEvent.result;
          const aiResponseKey = `${Date.now()}-ai`;
          // setHistory((prev) => [
          //   ...prev, 
          //   ["human", input], 
          //   ["ai", lastEvent.invoke_model.result]
          // ]);
          setHistory((prev) => [
            ...prev, 
            ["human", input],
            ["ai", lastEvent.result],
            //["ai", aiMessage]
          ]);
        }
        else if (lastEvent.tool_result) {
          const toolResult = JSON.stringify(lastEvent.tool_result, null, 2);
          const toolResultKey = `${Date.now()}-tool`;
          setHistory((prev) => [
            ...prev, 
            ["human", input], 
            ['ai', lastEvent.tool_result]
            //["ai", `Tool result: ${toolResult}`]
          ]);
        }else{
          setHistory((prev) => [
            ...prev, ["human", input], 
            //["ai", lastEvent.result]
            [
              "ai",
              `Tool result: ${JSON.stringify(lastEvent.tool_result, null)}`,
            ],
          ]);
        }
      }
      
    })();
    setElements(newElements);
    setInput("");
    setSelectedFile(undefined);
  }

  const onClickQuestion = (value: string) => {
    setInput(value);
    setTimeout(() => {
      formRef.current?.dispatchEvent(
        new Event("submit", {
          cancelable: true,
          bubbles: true,
        }),
      );
    }, 1);
  };

  return (
    <div
      //className="w-[90%] overflow-y-scroll h-[80vh] flex flex-col gap-4 mx-auto border-[1px] border-gray-200 rounded-lg p-3 shadow-sm bg-gray-50/25"
      className="w-[90%] overflow-y-scroll h-[80vh] flex flex-col gap-4 mx-auto p-3 shadow-sm bg-transparent"
      >
      <LocalContext.Provider value={onSubmit}>
        <div className="flex flex-col w-full gap-1 mt-auto">{elements}</div>
      </LocalContext.Provider>

              {/* {history.length === 0 && (
                <div className="mt-4 md:mt-6 grid md:grid-cols-2 gap-2 md:gap-4">
                  {INITIAL_QUESTIONS.map((message) => {
                    return (
                      <button
                        key={message.content}
                        type="button"
                        className="cursor-pointer select-none text-left bg-white font-normal
                        border border-gray-200 rounded-xl p-3 md:px-4 md:py-3
                        hover:bg-zinc-50 hover:scale-105 hover:border-zinc-400 transition-all duration-500 ease-in-out hover:mx-2"
                        onClick={() => onClickQuestion(message.content)}
                      >
                        {message.content}
                      </button>
                    );
                  })}
                </div>
              )} */}
      <form
        ref={formRef}
        onSubmit={async (e) => {
          e.stopPropagation();
          e.preventDefault();
          await onSubmit(input);
        }}
        className="w-[98%] sm:w-[70vw] mx-auto flex flex-row gap-2 fixed bottom-0 left-1/2 transform -translate-x-1/2 p-3 bg-transparent items-center justify-center"
      >
        {/* <Textarea
          placeholder="What's the current price of Bitcoin?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-grow items-center justify-center"
        />
        <Button type="submit">Submit</Button> */}

        {
          !isMobile && (
            <Avatar isUser={true} className="md:size-10 bg-gray-300" />
          )
        }
      

      <textarea
        placeholder="Ask me anything about crypto..."
        required
        onChange={(e) => setInput(e.target.value)}
        value={input}
        //{...inputProps}
        className={cn(
          "transition h-10 md:h-12 pl-4 pr-12 flex-1 rounded-xl p-2",
          "border border-gray-400 text-base",
          "disabled:bg-gray-100",
          //inputProps.className,
        )}
        //type="text"
      />

      <button

        type="submit"
        tabIndex={-1}
        className={cn(
          "absolute right-3 top-1/2 -translate-y-1/2",
          "opacity-100"
          ,
        )}
      >
        <CornerDownLeft  style={{
          //backgroundColor: "transparent"
        }}
        className="bg-gray-50 dark:bg-gray-900"
        />
      </button>
      </form>
    </div>
  );
}
