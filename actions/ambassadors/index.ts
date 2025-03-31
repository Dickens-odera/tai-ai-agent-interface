"use server"

import { AmbassadorFormSchema } from "@/schema"

import { prisma } from "@/lib/prisma"
import { IResponse } from "@/lib/shared/interfaces"
import { Ambassador } from "@prisma/client"
import * as z from "zod"

export const createAmbassador = async(
    values: z.infer<typeof AmbassadorFormSchema>
) =>{

    let dataInfo: IResponse = {
        data: "",
        error: "",
        success: ""
    }

    try{
        const validatedFields = AmbassadorFormSchema.safeParse(values);
        
        if(validatedFields.data?.telegramId == ""){
            dataInfo = {
                error: 'Please provide your telegram username.',
                success: '',
                data: ''
            }
            return  { data: dataInfo}
        }

        if(!validatedFields.success){
            dataInfo = {
                error: 'Please check missing fields.',
                success: '',
                data: ''
            }
            return  { data: dataInfo}
        }
        
        const existingAmbassadorByEmail = await getAmbassadorByEmail( { email: validatedFields.data.email })
        
        if(existingAmbassadorByEmail){
            dataInfo = {
                error: 'Email already added as an ambassador.',
                success: '',
                data: ''
            }
            return  { data: dataInfo}
        }

        const existingAmbassadorByTg = await getAmbassadorByTelegramId( { telegramId: validatedFields.data.telegramId })

        if(existingAmbassadorByTg){
            dataInfo = {
                error: 'Telegram Id already added as an ambassador.',
                success: '',
                data: ''
            }
            return  { data: dataInfo}
        }

        if(validatedFields.data.twitterId != null){
            const existingAmbassadorByTwitterId = await getAmbassadorByTwitterId(
                { twitterId: validatedFields.data.twitterId as string }
            );

            if(existingAmbassadorByTwitterId){
                dataInfo = {
                    error: 'An ambassador with this twitter ID exists.',
                    success: '',
                    data: ''
                }
                return  { data: dataInfo}
            }
        }

        await prisma.ambassador.create({
            data: values
        });
        
        //send an email
        dataInfo = {
            error: "",
            success: "Thank you for showing your interest in our ambassador program, we'll contact you soon for the next steps!",
            data: ""
        }

        return  { data: dataInfo}
    }catch(error){
        console.log(error);
        dataInfo = {
            error: 'Something went wrong signing you up as an ambassador. Please try again later',
            success: '',
            data: ''
        }
        return  { data: dataInfo}
    }
}

export const getAmbassadorByEmail = async(
    { email }: { email: string}
): Promise<Ambassador | null> =>{
    return await prisma.ambassador.findUnique({
        where: {
            email
        }
    })
}

export const getAmbassadorByTwitterId = async(
    { twitterId }: { twitterId: string }
): Promise<Ambassador | null> =>{
    return await prisma.ambassador.findUnique({
        where: {
            twitterId
        }
    })
}

export const getAmbassadorByTelegramId = async(
    { telegramId }: { telegramId: string }
): Promise<Ambassador | null> =>{
    return await prisma.ambassador.findUnique({
        where: {
            telegramId
        }
    })
}

export const getAmbassadorByDiscordId = async(
    { discordId }: { discordId: string }
): Promise<Ambassador | null> =>{
    return await prisma.ambassador.findUnique({
        where: {
            discordId
        }
    })
}

export const listAllApplicants = async(): Promise<Array<Ambassador>> =>{
    return await prisma.ambassador.findMany({
        orderBy: {
            createdAt: "desc"
        }
    })
}