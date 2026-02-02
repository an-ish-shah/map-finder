import axios from 'axios';
import type { ChatSession, OpenAIResponse, RequestMessage } from '../types';

const api = axios.create({
    baseURL: '/api',
});

export const getHistory = async (): Promise<ChatSession[]> => {
    const response = await api.get<ChatSession[]>('/history');
    return response.data;
};

export const sendMessage = async (
    message: string,
    sessionId?: string
): Promise<{ session: ChatSession; response: OpenAIResponse }> => {
    const response = await api.post<{ session: ChatSession; response: OpenAIResponse }>('/chat', {
        message: { role: 'user', content: message } as RequestMessage,
        sessionId,
    });
    return response.data;
};

export const deleteSession = async (id: string): Promise<void> => {
    await api.delete(`/history/${id}`);
};
