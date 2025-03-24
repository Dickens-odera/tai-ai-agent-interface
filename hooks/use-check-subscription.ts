import { getUserSubscription } from "@/actions/stripe";

const DAY_IN_MS = 86_400_000;

export const useCheckActiveSubscription = async(userId: string|null|undefined) =>{
    if(userId == null || userId == undefined){
        return false;
    }

    const subscription = await getUserSubscription(userId);

    if(!subscription || subscription == null || subscription == undefined){
        return false;
    }

    const isNotExpired = 
        subscription.stripePriceId && 
        subscription.stripeCurrentPeriodEnd?.getTime()! + DAY_IN_MS > Date.now();

    return !!isNotExpired;
}