"use server"

import { prisma } from "@/lib/prisma"
import { ApiKeyChartDataPoint, ChartDataParams, DeveloperKeyProps, IResponse } from "@/lib/shared/interfaces"
import { ApiKeyFormSchema } from "@/schema"
import { auth } from "@clerk/nextjs/server"
import { ApiKey } from "@prisma/client"
import * as z from 'zod'
import { format } from "date-fns";

export const getApiKeysByUserId = async(
    { userId }: { userId: string }
): Promise<Array<DeveloperKeyProps> | []> =>{
    const apiKeys = await prisma.apiKey.findMany({
        where: {
            userId
        },
        orderBy: {
            createdAt: 'desc'
        }
    })

    const requestCounts = await prisma.apiRequest.groupBy({
        by: ["apiKeyId"],
        _count: {
          _all: true,
        },
        where: {
          apiKeyId: {
            in: apiKeys.map((key) => key.identifier) as string[]
          },
        },
    });

    const countMap = new Map(
        requestCounts.map((item) => [item.apiKeyId, item._count._all])
    );

    const projects = await prisma.developerProject.findMany({
        where: {
          id: {
            in: apiKeys.map((key) => key.projectId).filter(Boolean) as string[],
          },
        },
        select: {
            id: true,
            name: true,
        },
      });

    const projectMap = new Map(
        projects.map((project) => [project.id, project.name])
    );

    return apiKeys.map((key) => ({
        //...key,
        //totalApiRequests: countMap.get(key.identifier) || 0,
        id: key.id,
        name: key.name,
        description: key.description,
        environment: key.environment,
        createdAt: key.createdAt,
        expiresAt: key.expiresAt,
        isActive: key.isActive,
        identifier: key.identifier,
        totalApiRequests: countMap.get(key.identifier) || 0,
        project: projectMap.get(key.projectId as string) || "",
    }));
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
        },
        orderBy: {
            createdAt: 'desc'
        }
    })
}

export const createApiKey = async(
    values: z.infer<typeof ApiKeyFormSchema>
) =>{
    let dataInfo: IResponse = {
        data: "",
        error: "",
        success: ""
    }
    
    try{
        const user = await auth();

        if(!user){
            throw new Error("Unauthorized.")
        }

        const validatedData = ApiKeyFormSchema.safeParse(values);

        if(!validatedData.success){
            dataInfo = {
                data: "",
                error: "Please check that all fields are correct.",
                success: ""
            }
            return { data: dataInfo }
        }

        const endpoint = `https://tai-backend-service.ajirapay.finance/api/v1/keys`
        const staleEndpoint = `https://tai-backend-v1.ajirapay.finance/api/v1/keys`

        const payload = {
            "name": validatedData.data.name,
            "description": validatedData.data.description,
            "project_id": validatedData.data.project_id,
            "user_id": user.userId as string,
            "environment": validatedData.data.environment as string
        }

        const headers = {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Access-Control-Allow-Origin":"*"
        }

        const response = await fetch(endpoint, {
            method: "POST",
            headers: headers, 
            body: JSON.stringify(payload),
        })

        if(!response.ok){
            dataInfo = {
                data: "",
                error: "Failed to create key, please try again.",
                success: ""
            }
            return { data: dataInfo }
        }

        const result = await response.json()

        dataInfo = {
            data: {
                pub_key: result.plaintext_key,
                id: result.plaintext_key
            },
            error: "",
            success: "Key created successfully."
        }

        return { data: dataInfo }

    }catch(error){
        console.log(`Error creating API key: ERROR ${error}`);
        dataInfo = {
            data: "",
            error: "Something went wrong, please try again.",
            success: ""
        }
        return { data: dataInfo }
    }
}

export const deleteApiKey = async({ id }: { id: string }) =>{
    return await prisma.apiKey.delete({
        where:{
            id
        }
    })
}

export const archiveApiKey = async({id}: { id: string}) =>{
    return await prisma.apiKey.update({
        where:{
            id
        },
        data:{
            isActive: false
        }
    })
}

export const unarchiveApiKey = async({id}: { id: string}) =>{
    return await prisma.apiKey.update({
        where:{
            id
        },
        data:{
            isActive: true
        }
    })
}

export const deleteApiKeysByUserId = async({ userId }: { userId: string}) =>{
    const keys = await prisma.apiKey.findMany({
        where:{
            userId
        }
    });

    if(keys.length > 0){
        await prisma.apiKey.deleteMany({
            where:{
                userId
            }
        })
    }
}

export const getApiKeyChartData = async(
        params: ChartDataParams = {}
    ) => {
        const user = await auth();
        if(!user || !user.userId) return;

        const { 
            page = 1, 
            pageSize = 1000, 
            startDate, 
            endDate 
        } = params;

        const apiRequests = await prisma.apiRequest.findMany({
            where: {
            userId: user.userId as string,
            ...(startDate && endDate && {
                requestTimestamp: {
                    gte: startDate,
                    lte: endDate
                }
            })
            },
            select: {
                requestTimestamp: true,
                statusCode: true
            },
            skip: (page - 1) * pageSize,
            take: pageSize,
            orderBy: {
                requestTimestamp: 'asc'
            }
    });

    // Aggregate data by date
    const aggregatedData = apiRequests.reduce((acc, req) => {
        //const date = format(new Date(req.requestTimestamp), "yyyy-MM-dd HH:mm:ss"); // Minute-level granularity
        const timestamp = new Date(req.requestTimestamp);
        const date = format(timestamp, "yyyy-MM-dd HH:mm:ss");

        if (!acc[date]) {
          acc[date] = {
            date,
            successful: 0,     // 2xx
            redirected: 0,     // 3xx
            clientErrors: 0,   // 4xx
            serverErrors: 0,   // 5xx
          };
        }
    
        const status = req.statusCode;
        if (status >= 200 && status < 300) {
          acc[date].successful += 1;      // 200 OK, 201 Created, 204 No Content, etc.
        } else if (status >= 300 && status < 400) {
          acc[date].redirected += 1;      // 301 Moved Permanently, 302 Found, etc.
        } else if (status >= 400 && status < 500) {
          acc[date].clientErrors += 1;    // 400 Bad Request, 404 Not Found, etc.
        } else if (status >= 500 && status < 600) {
          acc[date].serverErrors += 1;    // 500 Internal Server Error, 503 Service Unavailable, etc.
        } else {
          // Handle rare or invalid status codes (e.g., 0, 999) as client errors by default
          acc[date].clientErrors += 1;
        }
    
        return acc;
      }, {} as Record<string, { date: string; successful: number; redirected: number; clientErrors: number; serverErrors: number }>);

    // Convert to array format
    const chartData = Object.values(aggregatedData).sort((a, b) => 
        new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return chartData;
}