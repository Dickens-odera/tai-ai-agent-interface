
export interface Model {
  id: string;
  label: string;
  apiIdentifier: string;
  description: string;
  isPro: boolean;
  isPlatformActivated: boolean; 
}

export interface ModelProviderProps {
  name: string;
  isPlatformActivated: boolean;
  models: Array<Model> | undefined; 
}

export const SUPPORTED_MODEL_PROVIDERS: ModelProviderProps[] = [
  {
    name: 'openai',
    isPlatformActivated: true,
    models: [
      {
        id: 'gpt-4o-mini',
        label: 'GPT 4o mini',
        apiIdentifier: 'gpt-4o-mini',
        description: 'Small model for fast, lightweight tasks',
        isPro: false,
        isPlatformActivated: true
      },
      {
        id: 'gpt-4o',
        label: 'GPT 4o',
        apiIdentifier: 'gpt-4o',
        description: 'Great for most questions',
        isPro: true,
        isPlatformActivated: true
      },
      {
        id: 'o3-mini',
        label: 'o3 Mini',
        apiIdentifier: 'o3-mini',
        description: 'Fast, flexible, intelligent reasoning model',
        isPro: true,
        isPlatformActivated: true
      },
      {
        id: 'gpt-4.1',
        label: 'GPT-4.1',
        apiIdentifier: 'gpt-4.1',
        description: 'Smartest model for complex tasks.',
        isPro: true,
        isPlatformActivated: true
      },
      {
        id: 'gpt-4.1-mini',
        label: 'GPT-4.1 Mini',
        apiIdentifier: 'gpt-4.1-mini',
        description: 'Affordable model balancing speed and intelligence.',
        isPro: true,
        isPlatformActivated: true
      },
      {
        id: 'gpt-4.1-nano',
        label: 'GPT-4.1 Nano',
        apiIdentifier: 'gpt-4.1-nano',
        description: 'Fastest, most cost-effective model for low-latency tasks.',
        isPro: true,
        isPlatformActivated: true
      },
    ]
  },
  {
    name: 'deepseek',
    isPlatformActivated: true,
    models:[
      {
        id: 'deepseek-chat',
        label: 'Deepseek Chat',
        apiIdentifier: 'deepseek-chat',
        description: 'Fast, flexible, intelligent reasoning model',
        isPro: true,
        isPlatformActivated: false
      },
    ]
  },
  {
    name: 'anthropic',
    isPlatformActivated: false,
    models: []
  },
  {
    name: 'groq',
    isPlatformActivated: false,
    models: []
  },
  {
    name: 'mistral',
    isPlatformActivated: false,
    models: []
  }
]

export const models: Array<Model> = [
  {
    id: 'gpt-4o-mini',
    label: 'GPT 4o mini',
    apiIdentifier: 'gpt-4o-mini',
    description: 'Small model for fast, lightweight tasks.',
    isPro: false,
    isPlatformActivated: true
  },
  {
    id: 'gpt-4o',
    label: 'GPT 4o',
    apiIdentifier: 'gpt-4o',
    description: 'Great for most questions.',
    isPro: true,
    isPlatformActivated: true
  },
  {
    id: 'gpt-4.1',
    label: 'GPT-4.1',
    apiIdentifier: 'gpt-4.1',
    description: 'Smartest model for complex tasks.',
    isPro: true,
    isPlatformActivated: true
  },
  {
    id: 'gpt-4.1-mini',
    label: 'GPT-4.1 Mini',
    apiIdentifier: 'gpt-4.1-mini',
    description: 'Affordable model balancing speed and intelligence.',
    isPro: true,
    isPlatformActivated: true
  },
  {
    id: 'gpt-4.1-nano',
    label: 'GPT-4.1 Nano',
    apiIdentifier: 'gpt-4.1-nano',
    description: 'Fastest, most cost-effective model for low-latency tasks.',
    isPro: true,
    isPlatformActivated: true
  },
  {
    id: 'o3-mini',
    label: 'o3 Mini',
    apiIdentifier: 'o3-mini',
    description: 'Fast, flexible, intelligent reasoning model.',
    isPro: true,
    isPlatformActivated: true
  },
  {
    id: 'claude-3.7-sonnet',
    label: 'Claude 3.7 Sonnet',
    apiIdentifier: 'claude-3.7-sonnet',
    description: 'Better at coding and complex reasoning tasks.',
    isPro: true,
    isPlatformActivated: false
  },
  {
    id: 'deepseek-chat',
    label: 'Deepseek R1',
    apiIdentifier: 'deepseek-chat',
    description: 'Advanced and high performing model.',
    isPro: true,
    isPlatformActivated: false
  }
] as const;

export const DEFAULT_MODEL_NAME: string = 'gpt-4o-mini';
