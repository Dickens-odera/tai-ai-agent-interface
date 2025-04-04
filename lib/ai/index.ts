import { wrapLanguageModel, LanguageModelV1 } from 'ai';
import { createDeepSeek, deepseek } from '@ai-sdk/deepseek';
import { createAnthropic, anthropic } from '@ai-sdk/anthropic';
import { createOpenAI } from '@ai-sdk/openai';
import { customMiddleware } from './custom-middleware';
import {ModelProviderProps, SUPPORTED_MODEL_PROVIDERS} from './models'; 

export interface CustomModelProps{
    modelProvider: string;
    modelIdentifier: string;
}

export const getModelProviderByIdentifier = (modelIdentifier: string): string => {
    const modelProvider = SUPPORTED_MODEL_PROVIDERS.find((provider: ModelProviderProps) => {
        if(!provider.models) return;
        return provider.models.some(model => model.apiIdentifier === modelIdentifier && provider.isPlatformActivated);
    });
    return modelProvider?.name as string;
}

export const customModel = (modelIndentifier: string) =>{
    let provider;
    const providerName = getModelProviderByIdentifier(modelIndentifier);

    if(!providerName){
        return;
    }
    
    switch (providerName) {
        case 'openai':
            provider = createOpenAI({
                apiKey: process.env.OPENAI_API_KEY,
                compatibility: 'strict' 
            })
            break;
        case 'deepseek':
            provider = createDeepSeek({
                apiKey: process.env.DEEPSEEK_API_KEY
            })
            break;
        case 'anthropic':
            provider = createAnthropic({
                apiKey: process.env.ANTHROPIC_API_KEY
            });
            break;
        
        default:
            provider = createOpenAI({
                apiKey: process.env.OPENAI_API_KEY,
                compatibility: 'strict'
            })
    }

    const customizedModel = wrapLanguageModel({
        model: provider.languageModel(modelIndentifier) as LanguageModelV1,
        middleware: customMiddleware,
    })

    return customizedModel;
}
