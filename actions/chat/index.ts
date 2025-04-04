"use server"

import { VisibilityType } from "@/components/visibility-selector";
import { customModel } from "@/lib/ai";
import { prisma } from "@/lib/prisma";
import { openai } from "@ai-sdk/openai";
import { auth } from "@clerk/nextjs/server";
import { Chat, Message } from "@prisma/client";
import { CoreUserMessage, generateText, LanguageModel} from "ai";
import { cookies } from 'next/headers';

interface IChatProps{
    id?: string;
    title: string;
    userId: string;
}

export type MessageProps = {
    id: string;
    chatId: string;
    role: string;
    content: any,
    createdAt: Date;
  };

export const createChat = async({ id, title, userId }: IChatProps) =>{
    await prisma.chat.create({
        data:{
            id: id,
            title :title,
            userId: userId,
            visibility: 'private'
        }
    })
}

export const getChatById = async({ id }: { id: string }): Promise<Chat | null> =>{
    try{
        const chat = await prisma.chat.findUnique({
            where:{
                id: id
            }
        });

        return chat;
    }catch(error){
        console.log(error);
        throw new Error("Failed to get chat history");
    }
}

export const getUserChatHistory = async(userId: string): Promise<Chat[] | []> =>{
    return await prisma.chat.findMany({
        where:{
            userId: userId
        },
        orderBy: {
            createdAt: "desc"
        }
    })
}

export const deleteChatById = async({ id }: { id: string}) =>{
    return await prisma.chat.delete({
        where: {
            id
        }
    })
}

export const saveMessages = async({ messages }: { messages: Array<MessageProps> }) =>{
    return await prisma.message.createMany({
        data: messages.map((message) => ({
            chatId: message.chatId,
            content: message.content,
            role: message.role
        }))
    })
}

export const getMessagesByChatId = async({ id }: { id: string }): Promise<Message[] | []> =>{
    return await prisma.message.findMany({
        where: {
            chatId: id
        },
        orderBy: {
            createdAt: 'asc'
        }
    })
}

export async function generateTitleFromUserMessage({
    message,
  }: {
    message: CoreUserMessage;
  }) {
    const { text: title } = await generateText({
      model: customModel('gpt-4o-mini') as LanguageModel,// openai('gpt-4o-mini') as LanguageModel,
      system: `\n
      - you will generate a short title based on the first message a user begins a conversation with
      - ensure it is not more than 80 characters long
      - the title should be a summary of the user's message
      - do not use quotes or colons`,
      prompt: JSON.stringify(message),
    });
  
    return title;
}

export const deleteMessagesByChatIdAfterTimestamp = async({ chatId, timestamp}: { chatId: string, timestamp:any}) =>{
    return await prisma.message.deleteMany({
        where: {
            chatId: chatId,
            createdAt: {
                gt: timestamp
            }
        }
    })
}

export async function deleteTrailingMessages({ id }: { id: string }) {
    const [message] = await getMessagesByChatId({ id });
  
    await deleteMessagesByChatIdAfterTimestamp({
      chatId: message.chatId,
      timestamp: message.createdAt,
    });
}

export const updateChatVisiblityById = async({ chatId, visibility}: { chatId: string, visibility: string}) =>{
    const user = await auth();

    if(!user || !user.userId){
        throw new Error("Unauthorized");
    }

    const chat = await prisma.chat.findUnique({
        where:{
            userId: user.userId as string,
            id: chatId
        }
    })

    if(chat){
        await prisma.chat.update({
            where:{
                id: chatId
            },
            data: {
                visibility: visibility
            }
        })
    }
}

export async function updateChatVisibility({
    chatId,
    visibility,
  }: {
    chatId: string;
    visibility: VisibilityType;
  }) {
    await updateChatVisiblityById({ chatId, visibility });
  }


export async function saveModelId(model: string) {
    const cookieStore = await cookies();
    cookieStore.set('model-id', model);
}