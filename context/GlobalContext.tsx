"use client"

import { getActiveProjectsByUserId } from "@/actions/projects";
import { getSubscriptionByUserId } from "@/actions/stripe";
import { useAuth } from "@clerk/nextjs";
import { DeveloperProject, StripeSubscription } from "@prisma/client";
import * as React from 'react';

interface GlobalContextProps {
  userId: string | null | undefined;
  userSubscriptionPlan: StripeSubscription | null;
  isProUser: boolean;
  isDataLoaded: boolean;
  totalProjects: number;
  developerProjects: DeveloperProject[];
  loadUserData: () => Promise<void>;
}

const initialGlobalContextValues: GlobalContextProps = {
  userId: null,
  userSubscriptionPlan: null,
  isProUser: false,
  isDataLoaded: false,
  totalProjects: 0,
  developerProjects: [],
  loadUserData: async () => {}
};

export const GlobalContext = React.createContext<GlobalContextProps>(initialGlobalContextValues);

export const GlobalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { userId } = useAuth();
  const [userPlan, setUserPlan] = React.useState<StripeSubscription | null>(null);
  const [isPro, setIsPro] = React.useState<boolean>(false);
  const [isLoaded, setIsLoaded] = React.useState<boolean>(false);
  const [developerProjects, setDeveloperProjects] = React.useState<DeveloperProject[]>([]);
  
  const loadUserData = React.useCallback(async () => {
    if (!userId) {
      return;
    }

    try {
      const plan = await getSubscriptionByUserId(userId);
      setUserPlan(plan);
      setIsPro(!!plan);
      
      const projects = await getActiveProjectsByUserId({ userId });
      setDeveloperProjects(projects);
      
      setIsLoaded(true);
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  }, [userId]);

  React.useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  return (
    <GlobalContext.Provider 
      value={{
        userId,
        userSubscriptionPlan: userPlan,
        isProUser: isPro,
        isDataLoaded: isLoaded,
        totalProjects: developerProjects.length,
        developerProjects,
        loadUserData
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};