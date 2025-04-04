
export interface Model {
  id: string;
  label: string;
  apiIdentifier: string;
  description: string;
  isPro: boolean;
  isPlatfornmActivated: boolean; 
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
        isPlatfornmActivated: true
      },
      {
        id: 'gpt-4o',
        label: 'GPT 4o',
        apiIdentifier: 'gpt-4o',
        description: 'Great for most questions',
        isPro: true,
        isPlatfornmActivated: true
      },
      {
        id: 'o3-mini',
        label: 'o3 Mini',
        apiIdentifier: 'o3-mini',
        description: 'Fast, flexible, intelligent reasoning model',
        isPro: true,
        isPlatfornmActivated: true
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
        isPlatfornmActivated: true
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
    description: 'Small model for fast, lightweight tasks',
    isPro: false,
    isPlatfornmActivated: true
  },
  {
    id: 'gpt-4o',
    label: 'GPT 4o',
    apiIdentifier: 'gpt-4o',
    description: 'Great for most questions',
    isPro: true,
    isPlatfornmActivated: true
  },
  {
    id: 'o3-mini',
    label: 'o3 Mini',
    apiIdentifier: 'o3-mini',
    description: 'Fast, flexible, intelligent reasoning model',
    isPro: true,
    isPlatfornmActivated: true
  },
  {
    id: 'claude-3.7-sonnet',
    label: 'Claude 3.7 Sonnet',
    apiIdentifier: 'claude-3.7-sonnet',
    description: 'Better at coding and complex reasoning tasks',
    isPro: true,
    isPlatfornmActivated: false
  },
] as const;

export const DEFAULT_MODEL_NAME: string = 'gpt-4o-mini';
