import { Model, models } from "../ai/models";

interface ModelParams {
    apiIdentifier: string;
}

export const getModelByIdenfifier = ({ apiIdentifier }: ModelParams): Model | undefined => {
    return models.find((model) => model.apiIdentifier === apiIdentifier);
} 