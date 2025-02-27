"use server"

import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export const createProject = async(
    { name, description }: { name: string, description: string|null}
) =>{
    try{
        const user = await auth();

        if(!user || user.userId){
            throw new Error("Unauthorized");
        }

        await prisma.developerProject.create({
            data:{
                userId: user.userId as string,
                name: name,
                description: description,
                deletedAt: null
            }
        })
    }catch(error){
        console.log(error);
    }
}

export const archiveProject = async() =>{
    try{

    }catch(error){
        console.log(error)
    }
}

export const getProjectById = async() =>{
    try{

    }catch(error){
        console.log(error);
    }
}

export const getProjectsByUserId = async() =>{
    try{

    }catch(error){
        console.log(error);
    }
}