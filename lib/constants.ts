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
        "24/7 support"
    ],
      paymentLink: "https://buy.stripe.com/test_00g5la7cY04UbaEbIK",
      priceId:
        process.env.NODE_ENV === "development"
          ? "price_1QifLoCRGqmlwKfpgKc4YlRb"
          : "",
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
        "Multi-exchange integration (e.g., Binance, Coinbase Pro, Kraken)",
        "Priority email and chat support"
    ],
      paymentLink: "https://buy.stripe.com/test_14kaFu2WIeZO2E8fYZ",
      priceId:
        process.env.NODE_ENV === "development"
          ? "price_1QifMICRGqmlwKfpbpwQY36I"
          : "",
    },
    {
        index: 2,
        isHighlighted: false,
        id: "enterprice",
        name: "Enterprise",
        hasFreeTrial: false,
        description: "Institutional investors, hedge funds, or traders requiring advanced features and dedicated support.",
        price: "299.99",
        items: [
            "All features from the Pro Plan", 
            "Advanced AI analytics for large portfolios (customizable to business needs)",
            "Sentiment analysis and market predictions (customized for client preferences)",
            "API access for programmatic trading integration",
            "Premium trading strategies and risk management tools",
            "Advanced reporting and insights (with white-labeled options)",
            "Dedicated account manager & 24/7 VIP support",
            "Customizable alerts & notifications (unlimited assets)"
        ],
        paymentLink: "https://buy.stripe.com/test_fZe4h640MdVKbaEaEE",
        priceId:
          process.env.NODE_ENV === "development"
            ? "price_1QifMoCRGqmlwKfpYS5Olvu7"
            : "",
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
    title: "How It Works",
    href: "#how-it-works",
    icon: "agent",
    label: "How It Works"
  },
  {
    title: "Pricing",
    href: "#pricing",
    icon: "billing",
    label: "Pricing"
  },
  {
    title: "Agents",
    href: "#agents",
    icon: "agent",
    label: "agents"
  },
  {
    title: "Company",
    href: "#company",
    icon: "bollingerBands",
    label: "agents"
  },
  {
    title: "Developers",
    href: "#developers",
    icon: "developers",
    label: "developers"
  }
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
        href: "/chat",
        icon: "agent",
        label: "agent",
    },
  //   {
  //     title: "Agents",
  //     href: "/dahbaord/agents",
  //     icon: "agent",
  //     label: "agent",
  // },
    {
      title: "Markets",
      href: "/dashboard/markets",
      icon: "bollingerBands",
      label: "markets",
    },
    {
      title: "Portfolio",
      href: "/dashboard/portfolio",
      icon: "chart",
      label: "chart",
    },
    {
        title: 'History',
        href: '/dashboard/history',
        icon: 'history',
        label: 'history'
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: "settings",
      label: "settings",
    },
    {
        title: 'Plans & Billing',
        href: '/dashboard/billing',
        icon: 'credit_card',
        label: 'credit_card'
    },
    {
        title: "Developers",
        href: "/dashboard/developers",
        icon: "developers",
        label: "developers",
    }
  ];
  