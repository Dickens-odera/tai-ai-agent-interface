"use server"

import { prisma } from "@/lib/prisma"
import { ApiKey } from "@prisma/client"

export const getApiKeysByUserId = async(
    { userId }: { userId: string }
): Promise<Array<ApiKey> | []> =>{
    return await prisma.apiKey.findMany({
        where: {
            userId
        },
        orderBy: {
            createdAt: 'desc'
        }
    })
}

export const getApiKeyById = async(
    { id }: { id: string }
): Promise<ApiKey | null> =>{
    return await prisma.apiKey.findUnique({
        where:{
            id
        }
    })
}

export const getTotalApiKeysByUserId = async(
    { userId }: { userId: string }
): Promise<number> =>{
    return await prisma.apiKey.count({
        where:{
            userId,
            isActive: true
        }
    })
}

export const getApiKeysByProjectId = async(
    { userId, projectId }: { userId: string, projectId: string}
): Promise<Array<ApiKey> | []> =>{
    return await prisma.apiKey.findMany({
        where:{
            userId,
            projectId
        }
    })
}