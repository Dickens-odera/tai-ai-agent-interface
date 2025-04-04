"use client"

import React from 'react'
import type { Attachment, ChatRequestOptions, Message } from 'ai';
import { useChat } from 'ai/react';
import { useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { PureChatHeader } from './ui/chat-header';
import { MessagesArea } from './MessageArea';
import { MultimodalInput } from '@/components/multimodal-input';
import { IVote } from '@/lib/shared/interfaces';
import { fetcher } from '@/lib/utils';
import { useBlockSelector } from '@/hooks/use-block';
import { Block } from './block';
import { useTheme } from 'next-themes';
import { VisibilityType } from './visibility-selector';

function ChatArea({
  id,
  initialMessages,
  selectedModelId,
  selectedVisibilityType,
  isReadonly,
}:{
  id: string;
  initialMessages: Array<Message>;
  selectedModelId: string;
  selectedVisibilityType: VisibilityType;
  isReadonly: boolean;
}) {
    const { mutate } = useSWRConfig();
    const {theme} = useTheme()

    const {
      messages,
      setMessages,
      handleSubmit,
      input,
      setInput,
      append,
      isLoading,
      stop,
      reload,
      } = useChat({
        id,
        body: { 
          id,
          modelId: selectedModelId
        },
        initialMessages,
        maxSteps: 5,
        experimental_throttle: 100,
        onFinish: () => {
          mutate('/api/chat/history');
        },
    });

    const handleFormSubmit = async (
        event?: {
          preventDefault?: () => void;
        },
        chatRequestOptions?: ChatRequestOptions,
      ) => {
        if (event?.preventDefault) {
          event.preventDefault();
        }
    
        try {   
          handleSubmit(event, chatRequestOptions);
        } catch (error) {
          console.error('Error checking message count:', error);
        }
    };

    const { data: votes } = useSWR<Array<IVote>>(
      `/api/vote?chatId=${id}`,
      fetcher,
    );

    const [attachments, setAttachments] = useState<Array<Attachment>>([]);
    const isBlockVisible = useBlockSelector((state) => state.isVisible);

    return (
     <>
         <div className={`flex flex-col min-w-0 h-dvh bg-background overflow-scroll scrollbar-hide ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''}`}>
          {/* <PureChatHeader 
            chatId={id}
          /> */}
        <PureChatHeader
          chatId={id}
          selectedModelId={selectedModelId}
          selectedVisibilityType={selectedVisibilityType}
          isReadonly={isReadonly}
        />
          <MessagesArea
            chatId={id}
            isLoading={isLoading}
            votes={votes}
            messages={messages}
            setMessages={setMessages}
            reload={reload}
            isReadonly={isReadonly}
            isBlockVisible={isBlockVisible}
          />

      <form className="flex px-4 bg-background pb-4 md:pb-6 gap-2 w-[96%] sm:w-[80%] 2xl:w-[80%] mx-auto">
          {!isReadonly && (
            <MultimodalInput
              chatId={id}
              input={input}
              setInput={setInput}
              handleSubmit={handleFormSubmit}
              isLoading={isLoading}
              stop={stop}
              attachments={attachments}
              setAttachments={setAttachments}
              messages={messages}
              setMessages={setMessages}
              append={append}
            />
          )}
        </form>
      </div>

      <Block
        chatId={id}
        input={input}
        setInput={setInput}
        handleSubmit={handleFormSubmit}
        isLoading={isLoading}
        stop={stop}
        attachments={attachments}
        setAttachments={setAttachments}
        append={append}
        messages={messages}
        setMessages={setMessages}
        reload={reload}
        votes={votes}
        isReadonly={isReadonly}
      />
     </>
    )
}

export default ChatArea