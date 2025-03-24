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

export interface IMoralisMarketResponse{
    symbol: string;
    name: string;
    logo? : string;
    circulating_supply?: string;
    total_supply?: string;
    market_cap_usd?: string;
    market_cap_rank?: string;
    market_cap_24hr_change?: string;
    market_cap_24hr_percent_change?: string;
    total_volume?: string;
    usd_price?: string;
    usd_price_24hr_high?: string;
    usd_price_24hr_low?: string;
    usd_price_24hr_change?: string;
    usd_price_24hr_percent_change?: string;
    usd_price_ath?: string;
    ath_percent_change?: string;
    ath_date?: string;
    usd_price_1hr_percent_change?: string;
    usd_price_7d_percent_change?: string;
    usd_price_30d_percent_change?: string;
}

export interface IAmbassador{
    name: string;
    email: string;
    twitterId? :string;
    telegramId?: string;
    discordId?: string;
    website?: string;
}

export interface IResponse{
    error: string;
    success: string;
    data: any
}

export interface DeveloperKeyProps{
    id: string;
    name: string | null;
    description: string | null;
    environment: string | null;
    createdAt: Date;
    expiresAt: Date | null;
    isActive: boolean;
    identifier: string | null;
    totalApiRequests: number;
    project: string;
}

export interface DeveloperProjectProps {
    id: string;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date | null;
    deletedAt: Date | null;
    isActive: boolean;
    totalApiKeys: number;
}

export interface ApiKeyChartDataPoint {
    date: string;
    successful: number;
    redirected: number;
    clientErrors: number;
    serverErrors: number;
}
  
export interface DeveloperApiKeyChartProps {
    initialData: ApiKeyChartDataPoint[];
}

export interface StripePlanProps {
    id: string;
    userId: string;
    planAlias: string;
    stripePriceId: string;
    stripeCurrentPeriodEnd: Date | null;
}

export interface ChartDataParams {
    page?: number;
    pageSize?: number;
    startDate?: Date;
    endDate?: Date;
}

export interface ApiRequestData {
  date: string;
  successful: number;
  redirected: number;
  clientErrors: number;
  serverErrors: number;
}

export interface ScalingConfig {
  yAxis: {
    scale: 'linear' | 'log';
    label: string;
  };
}