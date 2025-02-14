import { BlockKind } from "@/components/block";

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

export interface IChat{
    id: string;
    userId: string;
    title: string;
    createdAt: any;
    updatedAt: any;
    deletedAt: any;
    visibility?: string;
}

export interface IMessage{
    id: string;
    chatId: string;
    role: string;
    createdAt: any;
    updatedAt: any;
    deletedAt: any;
    content: any
}

export interface IDocument{
    id?: string;
    title: string;
    userId: string;
    content: string;
    createdAt?: any;
    updatedAt?: any;
    deletedAt?: any
    kind?: BlockKind;
}

export interface ISuggestion{
    id?: string;
    userId: string;
    documentId: string;
    documentCreatedAt?: Date | null;
    originalText: string;
    description: string;
    suggestedText: string;
    isResolved?: boolean;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date| null;
}

export interface IVote{
    id?: string;
    messageId: string;
    chatId?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date| null;
    isUpvoted?: boolean;
}