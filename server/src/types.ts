export interface RequestMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export interface ChatSession {
    id: string;
    title: string;
    messages: RequestMessage[];
    lastUpdated: string;
}

export interface OpenAIResponse {
    content: string;
    location?: {
        lat: number;
        lng: number;
        name: string;
        zoom?: number;
    };
}
