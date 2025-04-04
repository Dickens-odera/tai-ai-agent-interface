import { getChatById, getMessagesByChatId } from '@/actions/chat';
import ChatArea from '@/components/ChatArea';
import { DataStreamHandler } from '@/components/data-stream-handler';
import { DEFAULT_MODEL_NAME, models } from '@/lib/ai/models';
import { convertToUIMessages } from '@/lib/utils';
import { auth } from '@clerk/nextjs/server';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

import React from 'react'

export default async function ChatItemPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const { id } = params;
    const user = await auth()

    const chat = await getChatById({ id });

    const cookieStore = await cookies();
    const modelIdFromCookie = cookieStore.get('model-id')?.value;
    const selectedModelId =
      models.find((model) => model.id === modelIdFromCookie)?.id ||
      DEFAULT_MODEL_NAME;

    if (!chat) {
      return  <ChatArea 
        id={id} 
        initialMessages={[{
          content: "No history related to this chat",
          role: "system",
          id: ""
        }]}
        selectedVisibilityType='private'
        isReadonly={true}
        selectedModelId={selectedModelId}
    />
    }

    const messagesFromDb = await getMessagesByChatId({
        id,
    });


  return (
    <>
        <ChatArea 
          id={chat.id} 
          initialMessages={convertToUIMessages(messagesFromDb)}
          selectedModelId={selectedModelId}
          selectedVisibilityType={chat.visibility as 'private' | 'public'}
          isReadonly={user.userId !== chat.userId}
    />

    <DataStreamHandler id={id} />
    </>
  )
}
