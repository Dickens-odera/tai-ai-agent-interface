"use client"

import { getActiveProjectsByUserId } from "@/actions/projects";
import { getSubscriptionByUserId } from "@/actions/stripe";
import { useAuth } from "@clerk/nextjs";
import { DeveloperProject, StripeSubscription } from "@prisma/client";
import * as React from 'react';
import useSWR from 'swr';

interface GlobalContextProps {
  userId: string | null | undefined;
  userSubscriptionPlan: StripeSubscription | null;
  isProUser: boolean;
  isDataLoaded: {
    projects: boolean;
    subscription: boolean;
  };
  totalProjects: number;
  developerProjects: DeveloperProject[];
  fetchProjects: () => Promise<void>;
  fetchSubscription: () => Promise<void>;
}

const initialGlobalContextValues: GlobalContextProps = {
  userId: null,
  userSubscriptionPlan: null,
  isProUser: false,
  isDataLoaded: {
    projects: false,
    subscription: false,
  },
  totalProjects: 0,
  developerProjects: [],
  fetchProjects: async () => {},
  fetchSubscription: async () => {},
};

export const GlobalContext = React.createContext<GlobalContextProps>(initialGlobalContextValues);

export const GlobalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { userId } = useAuth();
  const [userPlan, setUserPlan] = React.useState<StripeSubscription | null>(null);
  const [isPro, setIsPro] = React.useState<boolean>(false);
  const [isLoaded, setIsLoaded] = React.useState({
    projects: false,
    subscription: false,
  });
  const [developerProjects, setDeveloperProjects] = React.useState<DeveloperProject[]>([]);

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

  React.useEffect(() => {
    if (userId && !isLoaded.projects) {
      fetchProjects();
    }
  }, [userId, isLoaded.projects, fetchProjects]);

  React.useEffect(() => {
    if (userId && !isLoaded.subscription) {
      fetchSubscription();
    }
  }, [userId, isLoaded.subscription, fetchSubscription]);

  return (
    <GlobalContext.Provider 
      value={{
        userId,
        userSubscriptionPlan: userPlan,
        isProUser: isPro,
        isDataLoaded: isLoaded,
        totalProjects: isLoaded.projects ? developerProjects.length : 0,
        developerProjects,
        fetchProjects,
        fetchSubscription,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};