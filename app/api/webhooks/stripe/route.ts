import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/helpers/stripe";
import Stripe from "stripe";

import { prisma } from "@/lib/prisma";
import { IStripeSubscription } from "@/lib/shared/interfaces";
import { storeSubscriptionData } from "@/actions/stripe";

export async function POST(request: NextRequest){
    const body = await request.text();

    const signature = request.headers.get('stripe-signature') as string;
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    let event: Stripe.Event;

    try{
        event = stripe.webhooks.constructEvent(body, signature, endpointSecret);
    }catch(error){
        return NextResponse.json({
            message: "Webhook error", 
            error: error
        })
    }

    const eventType = event.type;

    const session = event.data.object as Stripe.Checkout.Session;

    if(eventType === "checkout.session.completed"){
        const subscription = await stripe.subscriptions.retrieve(
            session.subscription as string
        );

        if(!session?.metadata?.userId){
            return new NextResponse("User id is required", { status: 400 });
        }

        const subscriptionData: IStripeSubscription = {
            userId: session?.metadata?.userId,
            stripeSubscriptionId: subscription.id,
            stripeCustomerId: subscription.customer as string,
            stripePriceId: subscription.items.data[0].price.id,
            stripeCurrentPeriodEnd: new Date(
                subscription.current_period_end * 1000
            ),
        }

        await storeSubscriptionData(subscriptionData);
    }

    if(eventType === "invoice.payment_succeeded"){
        const subscription = await stripe.subscriptions.retrieve(
            session.subscription as string
        );

        await prisma.stripeSubscription.update({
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

    return new Response("Ok", { status: 200 });
}