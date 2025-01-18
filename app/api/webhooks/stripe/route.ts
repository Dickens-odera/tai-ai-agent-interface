import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/helpers/stripe";

import { checkoutCreditUnits } from "@/actions/stripe";

export async function POST(request: NextRequest){
    const body = await request.text();

    const signature = request.headers.get('stripe-signature') as string;
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    let event;

    try{
        event = stripe.webhooks.constructEvent(body, signature, endpointSecret);
    }catch(error){
        return NextResponse.json({
            message: "Webhook error", 
            error: error
        })
    }

    const eventType = event.type;

    if(eventType == "checkout.session.completed"){
        const { id, amount_total, metadata } = event.data.object;
        const transaction = {
            stripeId: id,
            amount: amount_total ? amount_total / 100: 0,
            plan: metadata?.plan || "",
            credits: Number(metadata?.credits) || 0,
            buyerId: metadata?.buyerId || "",
            createdAt: new Date(),
        };

        //TODO add these values to the database with user and transaction data

        const newTransaction = "";//await createTransaction(transaction);

        return NextResponse.json({
            message: "Success",
            transaction: newTransaction
        });
    }

    return new Response("", { status: 200 });
}