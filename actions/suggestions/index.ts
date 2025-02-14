"use server"

import { prisma } from "@/lib/prisma"
import { ISuggestion } from "@/lib/shared/interfaces"
import { Suggestion } from "@prisma/client"

export const saveSuggestions = async({ suggestions }: { suggestions: Array<ISuggestion> }) =>{
    return await prisma.suggestion.createMany({
       data: suggestions.map((suggestion) =>({
        description: suggestion.description,
        documentId: suggestion.documentId,
        originalText: suggestion.originalText,
        documentCreatedAt: suggestion.documentCreatedAt ?? new Date(),
        suggestedText: suggestion.suggestedText,
        userId: suggestion.userId,
        isResolved: suggestion.isResolved,
        createdAt: new Date(),
        updatedAt: new Date(),
        id: suggestion.id
       }))
    })
}

export const deleteDocumentsByIdAfterTimestamp = async({ id, timestamp}: {id: string, timestamp: Date}) =>{
    await prisma.suggestion.deleteMany({
        where:{
            AND:[
                {
                    documentId: {
                        equals: id
                    },
                    documentCreatedAt:{
                        gt: timestamp
                    }
                },
            ]
        },

    })

    return await prisma.document.deleteMany({
        where:{
            AND:[
                {
                    id: {
                        equals: id
                    },
                    createdAt: {
                        gt: timestamp
                    }
                }
            ]
        }
    })
}

export const getSuggestionsByDocumentId = async({ documentId }:{ documentId: string }): Promise<Array<Suggestion> | []> =>{
    return await prisma.suggestion.findMany({
        where:{
            documentId: documentId
        }
    })
}