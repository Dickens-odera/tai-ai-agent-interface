"use server"

import { CheckoutTransactionParams } from '@/lib/constants';
import { stripe } from '@/lib/helpers/stripe';
import { prisma } from '@/lib/prisma';
import { IStripeSubscription } from '@/lib/shared/interfaces';
import { useAuth } from '@clerk/nextjs';
import { currentUser} from '@clerk/nextjs/server';
import { StripeSubscription } from '@prisma/client';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';

export const checkoutCreditUnits = async(transaction: CheckoutTransactionParams) =>{
    try{
        const {userId} = useAuth();
        const user = await currentUser();

        if(!userId || !user){
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const amount = Number(transaction.amount) * 100;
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
                            name: transaction.plan,
                            description: transaction.description
                        },
                    },
                    quantity: 1
                }
            ],
            client_reference_id: userId,
            metadata: {
                plan: transaction.plan,
                credits: transaction.credits,
                userId: userId
            },
            mode: 'payment',
            success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/dashboard`,
            cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/`,
            payment_method_types: ["card"],
            customer_email : user.emailAddresses[0].emailAddress
        });

       // redirect(session.url!);
        return new NextResponse("Ok",{ status: 200 });

    }catch(error){
        console.log(error);
        return NextResponse.json({
            message: "Error creating subscription",
            status: 500,
            data: null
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