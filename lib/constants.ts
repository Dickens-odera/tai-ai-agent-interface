import { Icons } from "@/lib/shared/icons";
import { ISubscriptionPlan } from "@/lib/shared/interfaces";

export const subscriptionPlans: ISubscriptionPlan[] = [
    {
      index: 0,
      isHighlighted: false,
      id: "basic",
      name: "Basic",
      hasFreeTrial: true,
      freeTrialPeriod: 7,
      description: "Retail traders starting out or those with basic trading needs.",
      price: "29.99",
      items: [
        "7 Days Free Trial",
        "Access to AI-driven market insights (limited to top 5 assets)", 
        "Sentiment analysis (daily updates)",
        "Automated trading execution (up to 5 trades/month)",
        "Customizable alerts & notifications (limited to 3 assets)",
        "Basic portfolio tracking and risk management",
        "Basic Backtesting",
        "24/7 support"
    ],
      paymentLink: "",
      priceId: ""
    },
    {
      index: 1,
      isHighlighted: true,
      id: "pro",
      name: "Pro",
      hasFreeTrial: false,
      description: "Active retail traders and small institutional traders looking for advanced tools.",
      price: "99.99",
      items: [
        "Full access to AI-driven market analysis (unlimited assets)", 
        "Sentiment analysis (real-time updates)",
        "Unlimited automated trade execution",
        "Top asset identification and rankings",
        "Portfolio & risk management tools",
        "Advanced technical indicators and charts",
        "Customizable alerts & notifications (up to 10 assets)",
        "Multi-exchange integration (e.g., OKX, Binance, Coinbase Pro, Kraken)",
        "Advanced Backtesting",
        "Priority email and chat support"
    ],
      paymentLink: "",
      priceId: "",
    },
    {
        index: 2,
        isHighlighted: false,
        id: "enterprice",
        name: "Enterprise",
        hasFreeTrial: false,
        description: "Institutional investors, hedge funds, or traders requiring advanced features and dedicated support.",
        price: "199.99",
        items: [
            "All features from the Pro Plan", 
            "Advanced AI analytics for large portfolios (customizable to business needs)",
            "Sentiment analysis and market predictions (customized for client preferences)",
            "API access for programmatic trading integration",
            "Premium trading strategies and risk management tools",
            "Advanced reporting and insights (with white-labeled options)",
            "Dedicated account manager & 24/7 VIP support",
            "Professional Backtesting Suite",
            "Customizable alerts & notifications (unlimited assets)"
        ],
        paymentLink: "",
        priceId: ""
      },
  ];
  
  export const ORIGIN_URL =
    process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "";

export interface FeatureProps{
    title: string,
    description: string
}

export const features: FeatureProps[] = [
    {
        title: "AI-Driven Market Analysis",
        description: "Harness advanced machine learning algorithms to analyze vast amounts of market data in real-time. Eagle AI provides accurate, up-to-the-minute insights that help you make informed trading decisions based on current market conditions."
    },
    {
        title: "Sentiment Analysis",
        description: "Eagle AI analyzes social media, news, and market trends to gauge market sentiment and predict potential price movements. Get an edge by understanding market emotions and sentiment shifts before they impact the market."
    },
    {
        title: "Automated Trade Execution",
        description: "Automate your trading strategies with ease. Set your preferences, define your risk tolerance, and Eagle AI handles the execution—ensuring you never miss an opportunity, even when you're away from your screen."
    },
    {
        title: "Top Asset Identification",
        description: "Leverage AI to identify the best-performing crypto assets across multiple exchanges. Whether you're looking for short-term opportunities or long-term investments, Eagle AI scans and ranks assets for optimal performance."
    },
    {
        title: "Multi-Exchange Integration",
        description: "Trade seamlessly across leading centralized exchanges, including Binance, all from one unified platform. Eagle AI ensures you have access to the best opportunities, no matter where they arise"
    },
    {
        title: "Customizable Alerts & Notifications",
        description: "Stay informed with real-time alerts. Whether it's a price change, market shift, or a trading opportunity, set custom notifications to keep you updated and ahead of the curve."
    },
    {
        title: "Portfolio & Risk Management",
        description: "Eagle AI helps you manage your portfolio and balance risk across your investments. Get recommendations to diversify your holdings and optimize returns, all while keeping your risk levels in check."
    },
    {
        title: "Advanced Technical Indicators",
        description: "Gain insights using powerful technical analysis tools, from moving averages to RSI and MACD. Eagle AI's advanced charting features help you analyze trends and patterns, guiding your trading decisions with precision."
    },
    {
        title: "User-Friendly Interface",
        description: "Designed for both beginners and professionals, Eagle AI offers an intuitive and easy-to-navigate interface. With minimal learning curve, you can quickly harness its powerful features to enhance your trading experience"
    },
    {
        title: "24/7 Support & Community",
        description: "Get the help you need with 24/7 customer support. Plus, connect with the Eagle AI community to share insights, strategies, and tips on maximizing the platform's full potential."
    }
];

export interface NavItem {
    title: string;
    href?: string;
    disabled?: boolean;
    external?: boolean;
    icon?: keyof typeof Icons;
    label?: string;
    description?: string;
  }

export const homePageMobileNavItems: NavItem[] =[
  {
    title: "Products",
    href: "/#products",
    icon: "list",
    label: "Products"
  },
  {
    title: "Ambassadors",
    href: "/ambassadors",
    icon: "ambassadors",
    label: "Ambassadors"
  },
  {
    title: "How It Works",
    href: "/#how-it-works",
    icon: "info",
    label: "How It Works"
  },
  {
    title: "Agents",
    href: "/#agents",
    icon: "agent",
    label: "agents"
  },
  {
    title: "Features",
    href: "/#features",
    icon: "bollingerBands",
    label: "features"
  },
  {
    title: "Developers",
    href: "/#developers",
    icon: "developers",
    label: "developers"
  },
  {
    title: "Pricing",
    href: "/#pricing",
    icon: "billing",
    label: "Pricing"
  },
  // {
  //   title: "Company",
  //   href: "/#company",
  //   icon: "dashboard",
  //   label: "company"
  // },

];

export const navItems: NavItem[] = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: "dashboard",
      label: "Dashboard",
    },
    {
        title: "Ask Tai",
        href: "https://chat.tai-ai.ajirapay.finance",
        icon: "agent",
        label: "agent",
    },
  //   {
  //     title: "Agents",
  //     href: "/dahbaord/agents",
  //     icon: "agent",
  //     label: "agent",
  // },
    // {
    //   title: "Markets",
    //   href: "/dashboard/markets",
    //   icon: "bollingerBands",
    //   label: "markets",
    // },
    // {
    //   title: "Portfolio",
    //   href: "/dashboard/portfolio",
    //   icon: "chart",
    //   label: "chart",
    // },
    {
        title: 'Stake',
        href: '/dashboard/token',
        icon: 'stake',
        label: 'stake'
    },
    // {
    //   title: "Airdrops",
    //   href:"/dashboard/airdrops",
    //   icon: 'airdrop',
    //   label: 'airdrop'
    // },
    // {
    //   title: "Settings",
    //   href: "/dashboard/settings",
    //   icon: "settings",
    //   label: "settings",
    // },
    // {
    //     title: 'Plans & Billing',
    //     href: '/dashboard/billing',
    //     icon: 'credit_card',
    //     label: 'credit_card'
    // },
    {
        title: "Developers",
        href: "/dashboard/developers",
        icon: "developers",
        label: "developers",
    }
  ];

export const sampleApiRequestsData = [
    { date: "2025-01-02 03:14", successful: 1284459, redirected: 24, clientErrors: 36, serverErrors: 12 },
    { date: "2025-01-02 14:37", successful: 3164, redirected: 45, clientErrors: 68, serverErrors: 23 },
    { date: "2025-01-03 08:22", successful: 2012, redirected: 29, clientErrors: 43, serverErrors: 14 },
    { date: "2025-01-04 19:55", successful: 2605, redirected: 37, clientErrors: 56, serverErrors: 19 },
    { date: "2025-01-05 02:41", successful: 1944, redirected: 28, clientErrors: 42, serverErrors: 14 },
    { date: "2025-01-06 11:09", successful: 3518, redirected: 50, clientErrors: 75, serverErrors: 25 },
    { date: "2025-01-07 04:33", successful: 46444, redirected: 66, clientErrors: 99, serverErrors: 33 },
    { date: "2025-01-08 15:18", successful: 44957, redirected: 64, clientErrors: 96, serverErrors: 32 },
    { date: "2025-01-09 23:47", successful: 2938, redirected: 43, clientErrors: 64, serverErrors: 21 },
    { date: "2025-01-10 07:52", successful: 53453, redirected: 73, clientErrors: 109, serverErrors: 36 },
    { date: "2025-01-11 12:04", successful: 1190, redirected: 17, clientErrors: 25, serverErrors: 8 },
    { date: "2025-01-12 09:31", successful: 4743, redirected: 68, clientErrors: 101, serverErrors: 34 },
    { date: "2025-01-13 18:46", successful: 35135, redirected: 50, clientErrors: 75, serverErrors: 25 },
    { date: "2025-01-14 06:22", successful: 505, redirected: 72, clientErrors: 108, serverErrors: 36 },
    { date: "2025-01-15 21:59", successful: 250, redirected: 36, clientErrors: 54, serverErrors: 18 },
    { date: "2025-01-16 03:37", successful: 203, redirected: 29, clientErrors: 43, serverErrors: 14 },
    { date: "2025-01-17 14:12", successful: 230, redirected: 33, clientErrors: 49, serverErrors: 16 },
    { date: "2025-01-18 08:25", successful: 564, redirected: 81, clientErrors: 121, serverErrors: 40 },
    { date: "2025-01-19 19:48", successful: 541, redirected: 77, clientErrors: 116, serverErrors: 39 },
    { date: "2025-01-20 02:16", successful: 8251738471, redirected: 42, clientErrors: 63, serverErrors: 21 },
    { date: "2025-01-21 10:33", successful: 236, redirected: 34, clientErrors: 51, serverErrors: 17 },
    { date: "2025-01-22 05:44", successful: 276, redirected: 39, clientErrors: 59, serverErrors: 20 },
    { date: "2025-01-23 16:27", successful: 258, redirected: 37, clientErrors: 55, serverErrors: 18 },
    { date: "2025-01-24 22:58", successful: 474, redirected: 68, clientErrors: 101, serverErrors: 34 },
    { date: "2025-01-25 07:11", successful: 5326567465, redirected: 47, clientErrors: 70, serverErrors: 23 },
    { date: "2025-01-26 13:42", successful: 144, redirected: 21, clientErrors: 31, serverErrors: 10 },
    { date: "2025-01-27 01:29", successful: 562, redirected: 80, clientErrors: 120, serverErrors: 40 },
    { date: "2025-01-28 09:53", successful: 211, redirected: 30, clientErrors: 45, serverErrors: 15 },
    { date: "2025-01-29 18:06", successful: 389, redirected: 56, clientErrors: 83, serverErrors: 28 },
    { date: "2025-01-30 04:38", successful: 583, redirected: 83, clientErrors: 125, serverErrors: 42 },
    { date: "2025-01-31 15:22", successful: 270, redirected: 39, clientErrors: 58, serverErrors: 19 },
    { date: "2025-02-01 23:49", successful: 422, redirected: 60, clientErrors: 90, serverErrors: 30 },
    { date: "2025-02-02 08:14", successful: 306, redirected: 44, clientErrors: 66, serverErrors: 22 },
    { date: "2025-02-03 12:26", successful: 564, redirected: 81, clientErrors: 121, serverErrors: 40 },
    { date: "2025-02-04 03:51", successful: 609, redirected: 87, clientErrors: 130, serverErrors: 43 },
    { date: "2025-02-05 14:37", successful: 713, redirected: 102, clientErrors: 153, serverErrors: 51 },
    { date: "2025-02-06 20:08", successful: 482, redirected: 69, clientErrors: 103, serverErrors: 34 },
    { date: "2025-02-07 06:42", successful: 251, redirected: 36, clientErrors: 54, serverErrors: 18 },
    { date: "2025-02-08 17:25", successful: 286, redirected: 41, clientErrors: 61, serverErrors: 20 },
    { date: "2025-02-09 01:54", successful: 437, redirected: 62, clientErrors: 94, serverErrors: 31 },
    { date: "2025-02-10 10:19", successful: 424, redirected: 61, clientErrors: 91, serverErrors: 30 },
    { date: "2025-02-11 05:33", successful: 306, redirected: 44, clientErrors: 66, serverErrors: 22 },
    { date: "2025-02-12 16:16", successful: 250, redirected: 36, clientErrors: 54, serverErrors: 18 },
    { date: "2025-02-13 22:47", successful: 6572563846, redirected: 94, clientErrors: 141, serverErrors: 47 },
    { date: "2025-02-14 08:02", successful: 596, redirected: 85, clientErrors: 128, serverErrors: 43 },
    { date: "2025-02-15 12:14", successful: 517, redirected: 74, clientErrors: 111, serverErrors: 37 },
    { date: "2025-02-16 03:39", successful: 643, redirected: 92, clientErrors: 138, serverErrors: 46 },
    { date: "2025-02-17 14:24", successful: 455, redirected: 65, clientErrors: 98, serverErrors: 33 },
    { date: "2025-02-18 19:55", successful: 295, redirected: 42, clientErrors: 63, serverErrors: 21 },
    { date: "2025-02-19 06:29", successful: 284, redirected: 41, clientErrors: 61, serverErrors: 20 },
    { date: "2025-02-20 17:12", successful: 155, redirected: 22, clientErrors: 33, serverErrors: 11 },
    { date: "2025-02-21 01:41", successful: 141, redirected: 20, clientErrors: 30, serverErrors: 10 },
    { date: "2025-02-22 10:06", successful: 379, redirected: 54, clientErrors: 81, serverErrors: 27 },
    { date: "2025-02-23 05:20", successful: 357, redirected: 51, clientErrors: 77, serverErrors: 26 },
    { date: "2025-02-24 16:03", successful: 316, redirected: 45, clientErrors: 68, serverErrors: 23 },
    { date: "2025-02-25 22:34", successful: 270, redirected: 39, clientErrors: 58, serverErrors: 19 },
    { date: "2025-02-26 07:49", successful: 616, redirected: 88, clientErrors: 132, serverErrors: 44 },
    { date: "2025-02-27 12:01", successful: 296, redirected: 42, clientErrors: 63, serverErrors: 21 },
    { date: "2025-02-28 03:26", successful: 146, redirected: 21, clientErrors: 31, serverErrors: 10 },
    { date: "2025-03-01 14:11", successful: 434, redirected: 62, clientErrors: 93, serverErrors: 31 },
    { date: "2025-03-02 19:42", successful: 287, redirected: 41, clientErrors: 62, serverErrors: 21 },
    { date: "2025-03-03 06:16", successful: 265, redirected: 38, clientErrors: 57, serverErrors: 19 },
    { date: "2025-03-04 16:59", successful: 616, redirected: 88, clientErrors: 132, serverErrors: 44 },
    { date: "2025-03-05 01:28", successful: 184, redirected: 26, clientErrors: 39, serverErrors: 13 },
    { date: "2025-03-06 09:53", successful: 5737251930, redirected: 82, clientErrors: 123, serverErrors: 41 },
    { date: "2025-03-07 05:07", successful: 161, redirected: 23, clientErrors: 34, serverErrors: 11 },
    { date: "2025-03-08 15:50", successful: 374, redirected: 53, clientErrors: 80, serverErrors: 27 },
    { date: "2025-03-09 21:21", successful: 483, redirected: 69, clientErrors: 104, serverErrors: 35 },
    { date: "2025-03-10 07:46", successful: 497, redirected: 71, clientErrors: 106, serverErrors: 35 },
    { date: "2025-03-11 12:58", successful: 643, redirected: 92, clientErrors: 138, serverErrors: 46 },
    { date: "2025-03-12 04:23", successful: 249, redirected: 36, clientErrors: 53, serverErrors: 18 },
    { date: "2025-03-13 15:08", successful: 168, redirected: 24, clientErrors: 36, serverErrors: 12 },
    { date: "2025-03-14 20:39", successful: 637, redirected: 91, clientErrors: 137, serverErrors: 46 },
    { date: "2025-03-15 06:14", successful: 147, redirected: 21, clientErrors: 31, serverErrors: 10 },
    { date: "2025-03-16 16:57", successful: 562, redirected: 80, clientErrors: 120, serverErrors: 40 },
    { date: "2025-03-17 01:26", successful: 455, redirected: 65, clientErrors: 98, serverErrors: 33 },
    { date: "2025-03-18 09:51", successful: 476, redirected: 68, clientErrors: 102, serverErrors: 34 },
    { date: "2025-03-19 05:05", successful: 696, redirected: 99, clientErrors: 149, serverErrors: 50 },
    { date: "2025-03-20 15:48", successful: 189, redirected: 27, clientErrors: 41, serverErrors: 14 },
    { date: "2025-03-21 21:19", successful: 441, redirected: 63, clientErrors: 95, serverErrors: 32 },
    { date: "2025-03-22 07:44", successful: 599, redirected: 86, clientErrors: 128, serverErrors: 43 },
    { date: "2025-03-23 12:56", successful: 266, redirected: 38, clientErrors: 57, serverErrors: 19 },
    { date: "2025-03-24 04:21", successful: 410, redirected: 59, clientErrors: 88, serverErrors: 29 },
    { date: "2025-03-25 15:04", successful: 721, redirected: 103, clientErrors: 154, serverErrors: 51 },
    { date: "2025-03-25 15:05", successful: 218, redirected: 31, clientErrors: 47, serverErrors: 16 },
    { date: "2025-03-25 15:06", successful: 231, redirected: 33, clientErrors: 50, serverErrors: 17 },
    { date: "2025-03-25 15:07", successful: 576, redirected: 82, clientErrors: 123, serverErrors: 41 },
    { date: "2025-03-25 15:08", successful: 657, redirected: 94, clientErrors: 141, serverErrors: 47 },
    { date: "2025-03-25 15:09", successful: 245, redirected: 35, clientErrors: 52, serverErrors: 17 },
    { date: "2025-03-25 15:10", successful: 184, redirected: 26, clientErrors: 39, serverErrors: 13 },
    { date: "2025-03-25 15:11", successful: 597, redirected: 85, clientErrors: 128, serverErrors: 43 },
  ];

export const sampleData = [{"date":"2025-03-10 00:00:11","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 00:00:37","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 00:17:41","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 01:39:36","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 07:14:16","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 07:15:54","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 07:17:10","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 07:19:38","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 07:19:39","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 09:51:29","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 09:52:09","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 09:54:51","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 09:54:52","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 10:39:11","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-10 10:39:32","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 11:45:01","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 11:45:02","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 11:45:05","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 14:28:47","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 14:28:48","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 14:28:52","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 14:53:02","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 14:53:03","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 14:53:07","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 15:38:34","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 16:25:00","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-12 16:25:58","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-14 13:17:31","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-14 13:18:05","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-16 05:16:12","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-21 06:39:59","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-21 11:35:26","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-21 11:37:04","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-22 18:38:04","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-22 18:38:23","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-22 18:40:37","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-22 18:41:28","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 08:29:12","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 08:29:32","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 08:46:16","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 08:46:34","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 08:47:35","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 08:59:19","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 15:33:58","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 15:34:24","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:03:58","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:04:27","successful":2,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:26:47","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:26:49","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:26:52","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:31:48","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:31:50","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:31:52","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:51:33","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:51:34","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 21:51:37","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:22:37","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:22:38","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:22:40","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:28:44","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:28:45","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:28:47","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:29:06","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:29:07","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:30:02","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:30:03","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:30:06","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:43:18","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:43:19","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 22:43:22","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 23:31:22","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 23:31:23","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 23:31:27","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0},{"date":"2025-03-24 23:31:50","successful":1,"redirected":0,"clientErrors":0,"serverErrors":0}]
