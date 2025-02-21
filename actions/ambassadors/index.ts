"use server"

import { prisma } from "@/lib/prisma"
import { IAmbassador } from "@/lib/shared/interfaces"

export const createAmbassador = async({ 
    name, 
    email, 
    twitterId, 
    telegramId, 
    discordId 
}: IAmbassador) =>{
    return await prisma.ambassador.create({
        data:{
            email,
            name,
            discordId,
            telegramId,
            twitterId
        }
    })
}