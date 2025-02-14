"use server"

import { prisma } from "@/lib/prisma"
import { IDocument } from "@/lib/shared/interfaces"
import { Document } from "@prisma/client"

export const saveDocument = async({
    id,
    title,
    content,
    kind,
    userId
}: IDocument) =>{
    return await prisma.document.create({
        data: {
            //id: id,
            userId: userId,
            content: content,
            title: title,
            kind: 'TEXT'
        }
    })
}

export const getDocumentsById = async({ id }: { id: string }): Promise<Array<Document> | []> =>{
    return await prisma.document.findMany({
        where: {
            id
        }
    })
}

export const getDocumentById = async({ id }: { id: string }): Promise<Document | null> =>{
    return await prisma.document.findUnique({
        where: {
            id
        }
    })
}

export const deleteDocumentsById = async({ id }: { id: string }) =>{
    return await prisma.document.deleteMany({
        where: {
            id
        }
    })
}

export const deleteDocumentById = async({ id, timestamp }: { id: string, timestamp: Date }) =>{
    return await prisma.document.delete({
        where: {
            id: id,
            
        }
    })
}
