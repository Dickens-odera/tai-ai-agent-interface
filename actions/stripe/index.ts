"use server"

import { CheckoutTransactionParams } from '@/lib/constants';
import { stripe } from '@/lib/helpers/stripe';
import { redirect } from 'next/navigation';

export const checkoutCreditUnits = async(transaction: CheckoutTransactionParams) =>{
    try{
        const amount = Number(transaction.amount) * 100;
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        unit_amount: amount,
                        product_data: {
                            name: transaction.plan,
                            description: transaction.description
                        },
                    },
                    quantity: 1
                }
            ],
            metadata: {
                plan: transaction.plan,
                credits: transaction.credits,
                buyerId: transaction.buyerId
            },
            mode: 'payment',
            success_url: `${process.env.NEXT_PUBLIC_SERVER_URL_PROFILE}/dashboard`,
            cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL_PROFILE}/`
        });

        redirect(session.url!);

    }catch(error){
        console.log(error);
    }
}