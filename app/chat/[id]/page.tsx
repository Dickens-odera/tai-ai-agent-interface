import { getChatById, getMessagesByChatId } from '@/actions/chat';
import ChatArea from '@/components/ChatArea';
import { DataStreamHandler } from '@/components/data-stream-handler';
import { convertToUIMessages } from '@/lib/utils';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

import React from 'react'

export default async function ChatItemPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const { id } = params;

    const chat = await getChatById({ id });

    if (!chat) {
      return  <ChatArea 
      id={id} 
      initialMessages={[{
        content: "No history related to this chat",
        role: "system",
        id: ""
      }]}
      isReadonly={false}
  />
        // notFound();
    }

    const messagesFromDb = await getMessagesByChatId({
        id,
    });


  return (
    <>
        <ChatArea 
        id={chat.id} 
        initialMessages={convertToUIMessages(messagesFromDb)}
        isReadonly={false}
    />

    <DataStreamHandler id={id} />
    </>
  )
}
