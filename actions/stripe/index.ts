"use server"

import { stripe } from '@/lib/helpers/stripe';
import { prisma } from '@/lib/prisma';
import { IStripeCheckoutTransactionParams, IStripeSubscription } from '@/lib/shared/interfaces';
import { currentUser} from '@clerk/nextjs/server';
import { StripeSubscription } from '@prisma/client';
import { redirect } from 'next/navigation';
import Stripe from 'stripe';

export const initiatePlanUpgrade = async(
    planParams: IStripeCheckoutTransactionParams
) =>{
    const user = await currentUser();
    let session: Stripe.Checkout.Session | null = null;

    try{
        if(!user){
            return;
        }
        
        const amount = Number(planParams.amount) * 100;

        const hasFreeTrial = planParams.plan.hasFreeTrial;

        let stripeObj = {
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        unit_amount: amount,
                        recurring: {
                            interval: "month"
                        },
                        product_data: {
                            name: planParams.plan.name,
                            description: planParams.description
                        },
                    },
                    quantity: 1
                }
            ],
            client_reference_id: user.id,
            metadata: {
                userId: user.id,
                plan_alias: planParams.plan.id
            },
            mode: 'subscription',
            success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/dashboard/billing/success`,
            cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/dashboard/billing`,
            payment_method_types: ["card", "cashapp"],
            customer_email : user.emailAddresses[0].emailAddress,
            payment_method_collection: "always"
        }

        Object.assign(stripeObj, hasFreeTrial ? {
            subscription_data: {
                trial_period_days: planParams.plan.freeTrialPeriod,
                trial_settings: {
                    end_behavior: {
                        missing_payment_method: "pause"
                    }
                }
            }
        }: {} )

        session = await stripe.checkout.sessions.create(stripeObj as Stripe.Checkout.SessionCreateParams);

    }catch(error){
        console.log("Stripe checkout error", error);
    }finally{
        if(session != null){
            redirect(`${session.url!}`);
        }
    }
}

export const storeSubscriptionData = async(
    subscription: IStripeSubscription
): Promise<StripeSubscription> =>{
    return await prisma.stripeSubscription.create({
        data:{
            userId: subscription.userId,
            stripeSubscriptionId: subscription.stripeSubscriptionId,
            stripeCurrentPeriodEnd: subscription.stripeCurrentPeriodEnd,
            stripeCustomerId: subscription.stripeCustomerId,
            stripePriceId: subscription.stripePriceId,
            planAlias: subscription.planAlias
        }
    });
}

export const getSubscriptionByUserId = async(
    userId: string
): Promise<StripeSubscription | null> =>{
    return await prisma.stripeSubscription.findUnique({
        where: {
            userId
        }
    });
}

export const updateUserSubscription= async(
    subscription: Stripe.Subscription
): Promise<StripeSubscription> =>{
    return await prisma.stripeSubscription.update({
        where: {
            stripeSubscriptionId: subscription.id
        },
        data:{
          stripePriceId: subscription.items.data[0].price.id,
          stripeCurrentPeriodEnd: new Date(
            subscription.current_period_end * 1000
          )  
        }
    });
}

export const getUserSubscription = async(
    userId: string
): Promise<StripeSubscription | null> =>{
    return await prisma.stripeSubscription.findUnique({
        where: {
            userId: userId
        },
        select: {
            stripeSubscriptionId: true,
            stripeCurrentPeriodEnd: true,
            stripeCustomerId: true,
            stripePriceId: true,
            createdAt: true,
            deletedAt: true,
            updatedAt: true,
            id: true,
            userId: true,
            planAlias: true
        }
    });
}