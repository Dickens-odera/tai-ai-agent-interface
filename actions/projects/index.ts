"use server"

import { prisma } from "@/lib/prisma";
import { DeveloperProjectSchema } from "@/schema";
import { auth } from "@clerk/nextjs/server";
import { ApiKey, ApiRequest, DeveloperProject } from "@prisma/client";
import { DeveloperProjectProps, IResponse } from "@/lib/shared/interfaces"
import * as z from 'zod';
import { getApiKeysByUserId } from "../apiKeys";

export const createProject = async(values:  z.infer<typeof DeveloperProjectSchema>) =>{
    let dataInfo: IResponse = {
        data: "",
        error: "",
        success: ""
    }

    try{
        const user = await auth();

        if(!user || !user.userId){
            throw new Error("Unauthorized");
        }

        const validData = DeveloperProjectSchema.safeParse(values);

        if(!validData.success){
            dataInfo = {
                error: 'Please check missing fields.',
                success: '',
                data: ''
            }
            return  { data: dataInfo}
        }

        if(validData.data.name == ""){
            dataInfo = {
                error: 'Project name is required.',
                success: '',
                data: ''
            }
            return  { data: dataInfo}
        }

        await prisma.developerProject.create({
            data:{
                userId: user.userId as string,
                name: validData.data.name,
                description: validData.data.description
            }
        });

        dataInfo = {
            error: "",
            success: "Project created successfully.",
            data: ""
        }

        return  { data: dataInfo}
    }catch(error){
        console.log(error);
        dataInfo = {
            error: 'Something went wrong creating project, please try again later!',
            success: '',
            data: ''
        }
        return  { data: dataInfo}
    }
}

export const archiveProject = async({ projectId }: { projectId: string }) =>{
    try{
        const user = await auth();

        if(!user || !user.userId){
            throw new Error("Unauthorzied");
        }

        const project = await prisma.developerProject.findUnique({
            where:{
                id: projectId,
                userId: user.userId as string
            }
        });

        if(!project){
            throw new Error("Project not found");
        }

        await prisma.developerProject.update({
            where: {
                id: projectId,
            },
            data:{
                isActive: false
            }
        });
    }catch(error){
        console.log(error)
    }
}

export const getProjectById = async(
    { id }: { id: string}
): Promise<DeveloperProject | null> =>{
    const user = await auth();

    if(!user || !user.userId){
        throw new Error("Unauthorzied");
    }

    return await prisma.developerProject.findUnique({
        where:{
            id,
            userId: user.userId as string
        }
    })
}

export const getActiveProjectsByUserId = async(
    { userId }: { userId: string}
): Promise<Array<DeveloperProjectProps> | []> =>{
    const user = await auth();

    if(!user || !user.userId){
        throw new Error("Unauthorzied");
    }

    const projects = await prisma.developerProject.findMany({
        where:{
            userId: user.userId as string
            //isActive: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    const apiKeysCount = await prisma.apiKey.groupBy({
        by: ['projectId'],
        _count:{
            _all: true
        },
        where:{
            projectId:{
                in: projects.map((project) => project.id) as string[]
            }
        }
    });

    const countMap = new Map(
        apiKeysCount.map((item) => [item.projectId, item._count._all])
    );

    return projects.map((project) =>({
        id: project.id,
        name: project.name,
        description: project.description,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt,
        deletedAt: project.deletedAt,
        isActive: project.isActive,
        totalApiKeys: countMap.get(project.id) || 0

    }))
}

export const getArchivedProjectsByUserId = async(
    { userId }:{ userId: string}
): Promise<Array<DeveloperProject> | []> =>{
    return await prisma.developerProject.findMany({
        where: {
            userId,
            isActive: false
        },
        orderBy: {
            createdAt: 'desc'
        }
    })
}

export const deleteProjectById = async(
    { projectId }: { projectId: string}
) =>{
    const user = await auth();

    if(!user || !user.userId){
        throw new Error("Unauthorized");
    }

    const existingProject = await prisma.developerProject.findUnique({
        where:{
            id: projectId,
            userId: user.userId as string
        }
    });

    if(!existingProject){
        throw new Error("Forbidden");
    }

    await prisma.apiKey.deleteMany({
        where:{
            projectId: projectId,
            userId: user.userId as string
        }
    })

    return await prisma.developerProject.delete({
        where:{
            id: projectId
        }
    })
}

export const unarchiveProject = async(
    { projectId }: { projectId: string}
): Promise<DeveloperProject | null> =>
    {
    const user = await auth();

    if(!user || !user.userId){
        throw new Error("Unauthorized");
    }

    return await prisma.developerProject.update({
        where:{
            id: projectId,
            userId: user.userId as string
        },
        data:{
            isActive: true
        }
    })
}

export const fetchApiRequests = async(): Promise<Array<ApiRequest> | []> =>{
    const user = await auth();

    if(!user || !user.userId){
        throw new Error("Unauthorized");
    }
    
    const apiKeys = await getApiKeysByUserId({ userId: user.userId as string });

    if(apiKeys.length > 0){
        const apiKeyIds = apiKeys.map(apiKey => apiKey.identifier);

        return await prisma.apiRequest.findMany({
            where:{
                apiKeyId: {
                    in: apiKeyIds as string[]
                },
            },
            orderBy:{
                requestTimestamp: 'desc'
            }
        })
    }

    return [];
}

export const getTotalApiRequestsByKeyIdentifier = async(
    { identifier }: { identifier: string }
): Promise<number> =>{
    const user = await auth();

    if(!user || !user.userId){
        throw new Error("Unauthorized");
    }

    return await prisma.apiRequest.count({
        where:{
            apiKeyId: identifier
        }
    })
}

export const getTotalAPIRequests = async(): Promise<number> =>{
    const user = await auth();

    if(!user || !user.userId){
        throw new Error("Unauthorized");
    }

    const apiKeys = await getApiKeysByUserId({ userId: user.userId as string });

    if(apiKeys.length > 0){
        const apiKeyIds = apiKeys.map(apiKey => apiKey.identifier);
        return await prisma.apiRequest.count({
            where:{
                apiKeyId: {
                    in: apiKeyIds as string[]
                }
            }
        })
    }

    return 0;
}

export const getApiUptimeByUserId = async (
  { userId }: { userId: string },
  timeRangeHours = 2
): Promise<number> => {
  try {
    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - timeRangeHours * 60 * 60 * 1000);

    const logs = await prisma.apiRequest.findMany({
      where: {
        userId: userId,
        requestTimestamp: {
          gte: startTime,
          lte: endTime,
        },
      },
      select: {
        requestTimestamp: true,
        statusCode: true,
        responseTimeMs: true,
        endpoint: true,
        userId: true,
      },
      orderBy: {
        requestTimestamp: "asc",
      },
    });

    if (!logs || logs.length === 0) {
      console.log(`No logs found for user ${userId} in the last ${timeRangeHours} hours`);
      return 100;
    }

    const totalTimeSeconds = (endTime.getTime() - startTime.getTime()) / 1000;
    const downtimeThresholdSeconds = 5 * 60; // 300 seconds

    let downtimeSeconds = 0;
    let previousTime: Date | null = null; // Start with null for first request

    for (const log of logs) {
      const currentTime = log.requestTimestamp;
      const statusCode = log.statusCode;

      if (previousTime) {
        const gap = (currentTime.getTime() - previousTime.getTime()) / 1000;
        // Only count gap as downtime if the current request failed
        if (gap > downtimeThresholdSeconds && statusCode >= 500) {
          downtimeSeconds += gap;
        }
      }

      // Only count downtime for failed requests
      if (statusCode >= 500) {
        downtimeSeconds += (log.responseTimeMs || 0) / 1000;
      }

      previousTime = currentTime;
    }

    // Final gap should not count as downtime unless proven by failures
    // Since all requests are successful, we assume uptime

    // Ensure downtime doesn’t exceed total time
    downtimeSeconds = Math.min(downtimeSeconds, totalTimeSeconds);

    const uptimeSeconds = totalTimeSeconds - downtimeSeconds;
    const uptimePercentage = (uptimeSeconds / totalTimeSeconds) * 100;

    return Number(uptimePercentage.toFixed(2));
  } catch (error) {
    console.log("Error calculating uptime:", error);
    return 0;
  } finally {
    await prisma.$disconnect();
  }
};

export const getApiUptimeByUserIdAndIdentifier = async (
    { userId, identifier }: { userId: string, identifier: string },
    timeRangeHours = 2
  ): Promise<number> => {
    try {
      const endTime = new Date();
      const startTime = new Date(endTime.getTime() - timeRangeHours * 60 * 60 * 1000);
  
      const logs = await prisma.apiRequest.findMany({
        where: {
          userId: userId,
          apiKeyId: identifier,
          requestTimestamp: {
            gte: startTime,
            lte: endTime,
          },
        },
        select: {
          requestTimestamp: true,
          statusCode: true,
          responseTimeMs: true,
          endpoint: true,
          userId: true,
        },
        orderBy: {
          requestTimestamp: "asc",
        },
      });
  
      if (!logs || logs.length === 0) {
        console.log(`No logs found for user ${userId} in the last ${timeRangeHours} hours`);
        return 100;
      }
  
      const totalTimeSeconds = (endTime.getTime() - startTime.getTime()) / 1000;
      const downtimeThresholdSeconds = 5 * 60; // 300 seconds
  
      let downtimeSeconds = 0;
      let previousTime: Date | null = null; // Start with null for first request
  
      for (const log of logs) {
        const currentTime = log.requestTimestamp;
        const statusCode = log.statusCode;
  
        if (previousTime) {
          const gap = (currentTime.getTime() - previousTime.getTime()) / 1000;
          // Only count gap as downtime if the current request failed
          if (gap > downtimeThresholdSeconds && statusCode >= 500) {
            downtimeSeconds += gap;
          }
        }
  
        // Only count downtime for failed requests
        if (statusCode >= 500) {
          downtimeSeconds += (log.responseTimeMs || 0) / 1000;
        }
  
        previousTime = currentTime;
      }
  
      // Final gap should not count as downtime unless proven by failures
      // Since all requests are successful, we assume uptime
  
      // Ensure downtime doesn’t exceed total time
      downtimeSeconds = Math.min(downtimeSeconds, totalTimeSeconds);
  
      const uptimeSeconds = totalTimeSeconds - downtimeSeconds;
      const uptimePercentage = (uptimeSeconds / totalTimeSeconds) * 100;
  
      return Number(uptimePercentage.toFixed(2));
    } catch (error) {
      console.log("Error calculating uptime:", error);
      return 0;
    } finally {
      await prisma.$disconnect();
    }
  };