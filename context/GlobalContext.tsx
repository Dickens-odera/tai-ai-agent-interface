"use client"

import { getApiKeyChartData, getApiKeysByUserId } from "@/actions/apiKeys";
import { fetchApiRequests, getActiveProjectsByUserId, getApiUptimeByUserId } from "@/actions/projects";
import { getSubscriptionByUserId } from "@/actions/stripe";
import { ApiKeyChartDataPoint, DeveloperApiKeyChartProps, DeveloperKeyProps, DeveloperProjectProps, StripePlanProps } from "@/lib/shared/interfaces";
import { useAuth } from "@clerk/nextjs";
import { ApiKey, ApiRequest, DeveloperProject, StripeSubscription } from "@prisma/client";
import * as React from 'react';
import useSWR from 'swr';

interface GlobalContextProps {
  userId: string | null | undefined;
  userSubscriptionPlan: StripeSubscription | null;
  isProUser: boolean;
  isDataLoaded: {
    projects: boolean;
    subscription: boolean;
    developerKeys: boolean;
    apiRequests:boolean;
    apiUptime: boolean;
    apiChartData: boolean;
  };
  totalProjects: number;
  totalDeveloperKeys: number;
  totalApiRequests: number;
  apiUptimePercentage: number;
  developerProjects: DeveloperProjectProps[];
  developerkeys: DeveloperKeyProps[];
  apiRequests: ApiRequest[];
  developerApiChartData: ApiKeyChartDataPoint[]
  fetchProjects: () => Promise<void>;
  fetchSubscription: () => Promise<void>;
  fetchApiKeys: () => Promise<void>;
  fetchDeveloperApiRequests: () => Promise<void>;
}

const initialGlobalContextValues: GlobalContextProps = {
  userId: null,
  userSubscriptionPlan: null,
  isProUser: false,
  isDataLoaded: {
    projects: false,
    subscription: false,
    developerKeys: false,
    apiRequests: false,
    apiUptime: false,
    apiChartData: false
  },
  totalProjects: 0,
  totalDeveloperKeys: 0,
  totalApiRequests: 0,
  apiUptimePercentage: 0,
  developerProjects: [],
  developerkeys: [],
  apiRequests:[],
  developerApiChartData:[],
  fetchProjects: async () => {},
  fetchSubscription: async () => {},
  fetchApiKeys: async() => {},
  fetchDeveloperApiRequests: async() =>{},
};

export const GlobalContext = React.createContext<GlobalContextProps>(initialGlobalContextValues);

export const GlobalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { userId } = useAuth();
  const [userPlan, setUserPlan] = React.useState<StripeSubscription | null>(null);
  const [developerkeys, setDeveloperKeys ] = React.useState<DeveloperKeyProps[]>([])
  const [apiRequests, setApiRequests ] = React.useState<ApiRequest[]>([])
  const [developerProjects, setDeveloperProjects] = React.useState<DeveloperProjectProps[]>([]);
  const [developerApiChartData, setDeveloperApiChartData] = React.useState<ApiKeyChartDataPoint[]>([]);

  const [upTime, setApiUptime] = React.useState<number>(0)

  const [isPro, setIsPro] = React.useState<boolean>(false);
  const [isLoaded, setIsLoaded] = React.useState({
    projects: false,
    subscription: false,
    developerKeys: false,
    apiRequests: false,
    apiUptime: false,
    apiChartData: false
  });

  const fetchProjects = React.useCallback(async () => {
    if (!userId) return;

    try {
      const projects = await getActiveProjectsByUserId({ userId });
      setDeveloperProjects(projects);
      setIsLoaded(prev => ({ ...prev, projects: true }));
    } catch (error) {
      console.error("Error loading projects:", error);
    }
  }, [userId]);

  const fetchSubscription = React.useCallback(async () => {
    if (!userId) return;

    try {
      const plan = await getSubscriptionByUserId(userId);
      setUserPlan(plan);
      setIsPro(!!plan);
      setIsLoaded(prev => ({ ...prev, subscription: true }));
    } catch (error) {
      console.error("Error loading subscription:", error);
    }
  }, [userId]);

  const fetchApiKeys = React.useCallback(async() =>{
    if (!userId) return;
    try{
      const keys = await getApiKeysByUserId({ userId });
      setDeveloperKeys(keys);
      setIsLoaded(prev => ({ ...prev, developerKeys: true }));
    }catch(error){
      console.error("Error loading developer keys:", error);
    }
  },[userId])

  const fetchDeveloperApiRequests = React.useCallback(async() =>{
    if(!userId) return;
    try{
      const requests = await fetchApiRequests();
      setApiRequests(requests);
      setIsLoaded(prev => ({ ...prev, apiRequests: true }));
    }catch(error){
      console.error("Error loading api requests:", error);
    }
  },[userId])

  const fetchApiUptime = React.useCallback( async() =>{
    if(!userId) return;

    const apiUptime = await getApiUptimeByUserId({ userId: userId as string});
    setApiUptime(apiUptime);
    setIsLoaded(prev => ({ ...prev, apiUptime: true }));
  },[userId])

  const fetchDeveloperChatData = React.useCallback(async() =>{
    if(!userId) return;

    const developerApiRequestData = await getApiKeyChartData();
    setIsLoaded(prev => ({ ...prev, apiChartData: true }));
    setDeveloperApiChartData(developerApiRequestData ?? [])
  },[userId])

  React.useEffect(() => {
    if (!userId) return;

    const loadAllData = async () => {
      try {
        const [
          projectsPromise,
          subscriptionPromise,
          apiKeysPromise,
          apiRequestsPromise,
          apiUptimePromise,
          apiChartDataPromise
        ] = [
          fetchProjects(),
          fetchSubscription(),
          fetchApiKeys(),
          fetchDeveloperApiRequests(),
          fetchApiUptime(),
          fetchDeveloperChatData()
        ];

        await Promise.all([
          projectsPromise,
          subscriptionPromise,
          apiKeysPromise,
          apiRequestsPromise,
          apiUptimePromise,
          apiChartDataPromise
        ]);
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };

    loadAllData();
  }, [userId, fetchProjects, fetchSubscription, fetchApiKeys, fetchDeveloperApiRequests, fetchApiUptime]);

  return (
    <GlobalContext.Provider 
      value={{
        userId,
        userSubscriptionPlan: userPlan,
        isProUser: isPro,
        isDataLoaded: isLoaded,
        totalProjects: isLoaded.projects ? developerProjects.length : 0,
        developerProjects,
        developerkeys,
        totalDeveloperKeys: isLoaded.developerKeys ? developerkeys.length : 0,
        apiUptimePercentage: upTime,
        fetchProjects,
        fetchSubscription,
        fetchApiKeys,
        fetchDeveloperApiRequests,
        totalApiRequests: isLoaded.apiRequests ? apiRequests.length : 0,
        apiRequests,
        developerApiChartData
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};