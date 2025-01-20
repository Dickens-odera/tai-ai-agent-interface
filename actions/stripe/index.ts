"use server"

import { stripe } from '@/lib/helpers/stripe';
import { prisma } from '@/lib/prisma';
import { StripeCheckoutTransactionParams, IStripeSubscription } from '@/lib/shared/interfaces';
import { currentUser} from '@clerk/nextjs/server';
import { StripeSubscription } from '@prisma/client';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export const initiatePlanUpgrade = async(
    planParams: StripeCheckoutTransactionParams
) =>{
    try{
        const user = await currentUser();

        if(!user){
            console.log("User not found");
            return NextResponse.json({
                messaeg: "Unauthorized",
                status: 401
            });
        }

        const amount = Number(planParams.amount) * 100;
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        unit_amount: amount,
                        recurring: {
                            interval: "month"
                        },
                        product_data: {
                            name: planParams.plan,
                            description: planParams.description
                        },
                    },
                    quantity: 1
                }
            ],
            client_reference_id: user.id,
            metadata: {
                userId: user.id
            },
            mode: 'subscription',
            success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/dashboard/billing/success`,
            cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/dashboard/billing`,
            payment_method_types: ["card"],
            customer_email : user.emailAddresses[0].emailAddress
        });

        redirect(session.url!);
        //return NextResponse.redirect(session.url!);

    }catch(error){
        console.log(error);
        return NextResponse.json({
            message: "Error creating subscription",
            status: 500,
            data: ""
        })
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
            stripePriceId: subscription.stripePriceId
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