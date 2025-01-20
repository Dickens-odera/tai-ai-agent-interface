import { getUserSubscription } from "@/actions/stripe";
import { useAuth } from "@clerk/nextjs";

const DAY_IN_MS = 86_400_000;

export const useCheckActiveSubscription = async() =>{
    const {userId} = useAuth();

    if(!userId){
        return false;
    }

    const subscription = await getUserSubscription(userId);

    if(!subscription || subscription == null){
        return false;
    }

    const isNotExpired = 
        subscription.stripePriceId && 
        subscription.stripeCurrentPeriodEnd?.getTime()! + DAY_IN_MS > Date.now();

    return !!isNotExpired;
}