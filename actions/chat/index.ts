"use server"

import { prisma } from "@/lib/prisma";
import { openai } from "@ai-sdk/openai";
import { Chat } from "@prisma/client";
import { CoreUserMessage, generateText, LanguageModel} from "ai";

interface IChatProps{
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

export const createChat = async({ title, userId }: IChatProps) =>{
    await prisma.chat.create({
        data:{
            title :title,
            userId: userId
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

export const getUserChatHistory = async(userId: string): Promise<Chat[] | null> =>{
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

export async function generateTitleFromUserMessage({
    message,
  }: {
    message: CoreUserMessage;
  }) {
    const { text: title } = await generateText({
      model: openai('gpt-4o-mini') as LanguageModel,
      system: `\n
      - you will generate a short title based on the first message a user begins a conversation with
      - ensure it is not more than 80 characters long
      - the title should be a summary of the user's message
      - do not use quotes or colons`,
      prompt: JSON.stringify(message),
    });
  
    return title;
}
