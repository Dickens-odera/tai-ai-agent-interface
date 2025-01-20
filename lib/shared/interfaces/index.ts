
export interface IUser{
    clerkId: string;
    email: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    photoUrl?: string;
    createdAt: Date;
    updatedAt?: Date;
    deletedAt?: Date | null;
}

export interface IStripeSubscription{
    userId: string;
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
    stripePriceId?: string;
    stripeCurrentPeriodEnd?: Date;
}

export interface ISubscriptionPlan{
    index: Number,
    id: string;
    name: string;
    description: string;
    price: string;
    items: Array<String>,
    paymentLink? : string;
    priceId?: string;
}

export interface IStripeCheckoutTransactionParams{
    plan: string;
    amount: string;
    userId: string;
    description: string;
  }