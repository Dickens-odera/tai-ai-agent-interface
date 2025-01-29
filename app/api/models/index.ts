export interface modelProp{
    name: string;
    description?: string;
    provider: string;
}

export const models: modelProp[] = [
    {
        name: "gemini-pro",
        provider: "google"
    },
    {
        name: "gemini-1.5-flash",
        provider: "google"
    },
    {
        name: "gemini-1.5-pro",
        provider: "google"
    }
];