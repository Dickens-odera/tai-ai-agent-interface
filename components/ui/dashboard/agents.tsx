'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '../button'
import { Message as MessageProps, useChat } from "ai/react";
import Message from '@/components/common/message';
import MessageLoading from '@/components/common/message-loader';
import { cn } from "@/lib/utils"
import PromptForm from '@/components/common/prompt-form';
import { ScrollArea } from '@/components/ui/scroll-area';

export const INITIAL_QUESTIONS = [
    {
      content: "What is the price of Bitcoin now and how does it compare with other assets?",
    },
    {
      content: "Which is the top performing asset on Binance today?",
    },
    {
      content: "Based on the price of various crypto assets right now, which asset do you recommend for a buy signal?",
    },
    {
      content: "What is the sentiment out there on Bitcoin?",
    },
  ];
  
function AgentPage() {
    const formRef = useRef<HTMLFormElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
  
    const [streaming, setStreaming] = useState<boolean>(false);

    const {messages, input, handleInputChange, handleSubmit, setInput} = useChat({
        api: "/api/chat",
        initialMessages: [
          {
            id: "0",
            role: "system",
            content: `**Welcome to TaiAi**

Your ultimate crypto companion.`,
          },
        ],
        onResponse: () => {
          setStreaming(false);
        },
         
    });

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

    useEffect(() => {
        if (messagesEndRef.current) {
          messagesEndRef.current.scrollIntoView();
        }
      }, [messages]);
    
      const onSubmit = useCallback(
        (e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          handleSubmit(e);
          setStreaming(true);
        },
        [handleSubmit],
      );

  return (
<div 
    //className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8"
    className='w-[90%] mx-auto'
    >
    <div className="flex flex-col items-start justify-center gap-2 text-start">
    {messages.map((message: MessageProps) => {
          return <Message key={message.id} {...message} />;
        })}

        {/* loading */}
        {streaming && <MessageLoading />}

        {messages.length === 1 && (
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
        )}

        <div ref={messagesEndRef} />


        <div
        className={cn(
          "fixed z-10 bottom-0 inset-x-0 ",
          "mx-auto sm:w-[50%] flex w-full justify-center items-center",
          //"bg-white max-w-7xl ",
        )}
      >
        <span
          className="absolute bottom-full h-10 inset-x-0 from-white/0
         bg-gradient-to-b to-white pointer-events-none"
        />

        <div className="w-full max-w-screen-md rounded-xl px-4 md:px-5 py-6 ">
          <PromptForm
            ref={formRef}
            onSubmit={onSubmit}
            inputProps={{
              disabled: streaming,
              value: input,
              onChange: handleInputChange,
            }}
            buttonProps={{
              disabled: streaming,
            }}
          />
        </div>
      </div>
    </div>
  </div>
  )
}

export default AgentPage