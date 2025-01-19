"use server"

import { prisma } from "@/lib/prisma"
import { IUser } from "@/lib/shared/interfaces"
import { User } from "@prisma/client"

export const createUser = async(user: IUser):Promise<User>=>{
    return await prisma.user.create({
        data: {
            clerkId: user.clerkId,
            email: user.email,
            fistName: user.firstName,
            lastName: user.lastName,
            username: user.username,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            deletedAt: user.deletedAt,
            photoUrl: user.photoUrl
        }
    });
}

export const getUserByClerkId = async(clerkId: string): Promise<User | null>=>{
    return await prisma.user.findFirst({
        where: { clerkId }
    })
}

export const softDeleteUser = async(clerkId: string): Promise<User> =>{
    return await prisma.user.update({
        where: {
            clerkId: clerkId
        },
        data: {
            deletedAt: new Date()
        }
    })
}

export const updateUser = async(clerkId: string) =>{
    return await prisma.user.update({
        where:{
            clerkId: clerkId
        },
        data: {
            updatedAt: new Date()
        }
    })
}