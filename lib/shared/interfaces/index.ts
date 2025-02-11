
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
    planAlias?:string;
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
    hasFreeTrial?: boolean;
    freeTrialPeriod?: Number;
    isHighlighted?: boolean;
}

export interface IStripeCheckoutTransactionParams{
    plan: ISubscriptionPlan;
    amount: string;
    userId: string;
    description: string;
  }