"use server"

import { prisma } from "@/lib/prisma";
import { Vote } from "@prisma/client";

type VoteProps = {
    chatId: string;
    messageId: string;
    type: 'up' | 'down';
}

export const voteMessage = async({ chatId, messageId, type}: VoteProps) =>{
    const existingVote = await prisma.vote.findFirst({ 
        where: {
            chatId: chatId,
            messageId: messageId
        }
    })

    if(existingVote){
        await prisma.vote.update({
            where: {
                id: existingVote.id
            },
            data: {
                isUpvoted: type === "up"
            }
        })
    }

    await prisma.vote.create({
        data:{
            chatId: chatId,
            isUpvoted: type === "up",
            messageId: messageId
        }
    })
}

export const getVotesByChatId = async({ id }: { id: string}): Promise<Array<Vote> | []> =>{
    return await prisma.vote.findMany({
        where:{
            chatId: id
        }
    })
}


