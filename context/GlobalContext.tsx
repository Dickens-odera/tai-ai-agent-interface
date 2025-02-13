"use client"

import { getSubscriptionByUserId } from "@/actions/stripe";
import { useAuth } from "@clerk/nextjs";
import { auth, currentUser, User } from "@clerk/nextjs/server";
import { StripeSubscription } from "@prisma/client";
import * as React from 'react';

interface IGlobalContextProps{
    //plan
    //userId
    //user
    //subscription
    //user: User | null | undefined
    userId: string | null | undefined
    userSubscriptionPlan: StripeSubscription | null
    isProUser: boolean
    isDataLoaded: boolean
}

const initialGlobalContextValues: IGlobalContextProps = {
    //user: null,
    userId: null,
    userSubscriptionPlan: null,
    isProUser: false,
    isDataLoaded: false
}

export const GlobalContext = React.createContext<IGlobalContextProps>(initialGlobalContextValues);

export const GlobaContextProvider = ({children}: { children:React.ReactNode}) =>{
    const [user, setUser] = React.useState<User | null | undefined>(null)
    const [userPlan, setUserPlan] = React.useState<StripeSubscription|null>(null)
    const [isPro, setIsPro] = React.useState<boolean>(false)
    const [isLoaded, setIsLoaded] = React.useState<boolean>(false)

    const { userId } = useAuth();

    const loadData = async() =>{
        if(userId == null || userId == undefined){
            return;
        }
        
        // const _user = await currentUser();
        // setUser(_user);

        const plan = await getSubscriptionByUserId(userId as string);
        setUserPlan(plan)

        if(plan != null || plan != undefined){
            setIsPro(true)
        }

        setIsLoaded(true)
    }

    React.useEffect(() =>{
        loadData();
    },[userId])

    return (
        <GlobalContext.Provider value={{
            userId: userId,
            userSubscriptionPlan: userPlan,
            isProUser: isPro,
            isDataLoaded: isLoaded
        }}>
                { children }
        </GlobalContext.Provider>
    )
}