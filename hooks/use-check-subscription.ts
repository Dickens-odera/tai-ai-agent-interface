import { getUserSubscription } from "@/actions/stripe";
import { currentUser } from "@clerk/nextjs/server";

const DAY_IN_MS = 86_400_000;

export const useCheckActiveSubscription = async() =>{
    const user = await currentUser();

    if(!user){
        return false;
    }

    const subscription = await getUserSubscription(user.id);

    if(!subscription || subscription == null){
        return false;
    }

    const isNotExpired = 
        subscription.stripePriceId && 
        subscription.stripeCurrentPeriodEnd?.getTime()! + DAY_IN_MS > Date.now();

    return !!isNotExpired;
}