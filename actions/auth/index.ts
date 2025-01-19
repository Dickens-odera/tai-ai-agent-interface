"use server"

import { prisma } from "@/lib/prisma"
import { IUser } from "@/lib/shared/interfaces"
import { User } from "@prisma/client"

export const createUser = async(user: IUser):Promise<User>=>{
    return await prisma.user.create({
        data: {
            id: user.id,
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