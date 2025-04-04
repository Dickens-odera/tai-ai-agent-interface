
export interface Model {
  id: string;
  label: string;
  apiIdentifier: string;
  description: string;
  isPro: boolean;
}

export const models: Array<Model> = [
  {
    id: 'gpt-4o-mini',
    label: 'GPT 4o mini',
    apiIdentifier: 'gpt-4o-mini',
    description: 'Small model for fast, lightweight tasks',
    isPro: false,
  },
  {
    id: 'gpt-4o',
    label: 'GPT 4o',
    apiIdentifier: 'gpt-4o',
    description: 'Great for most questions',
    isPro: true
  },
  {
    id: 'o3-mini',
    label: 'o3 Mini',
    apiIdentifier: 'o3-mini',
    description: 'Fast, flexible, intelligent reasoning model',
    isPro: true
  },
  {
    id: 'claude-3.7-sonnet',
    label: 'Claude 3.7 Sonnet',
    apiIdentifier: 'claude-3.7-sonnet',
    description: 'Better at coding and complex reasoning tasks',
    isPro: true
  },
] as const;

export const DEFAULT_MODEL_NAME: string = 'gpt-4o-mini';
