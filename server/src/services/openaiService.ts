import OpenAI from 'openai';
import dotenv from 'dotenv';
import { RequestMessage, OpenAIResponse } from '../types';

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `
You are a helpful AI assistant.
You MUST generate your response in a valid JSON format with the following structure:
{
  "content": "The actual response text in markdown format",
  "location": { "lat": number, "lng": number, "name": "Location Name", "zoom": number }
}
The "location" field is OPTIONAL. Include it ONLY if the user explicitly asks for a location or if your response helps visualize a specific place on a map.
Example:
User: "Where is Paris?"
Response: { "content": "Paris is the capital of France...", "location": { "lat": 48.8566, "lng": 2.3522, "name": "Paris, France", "zoom": 12 } }
`;

export const generateResponse = async (messages: RequestMessage[]): Promise<OpenAIResponse> => {
    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                ...messages
            ],
            response_format: { type: 'json_object' },
        });

        const content = completion.choices[0].message.content;
        if (!content) {
            throw new Error('No content received from OpenAI');
        }

        return JSON.parse(content) as OpenAIResponse;
    } catch (error) {
        console.error('OpenAI API Error:', error);
        return {
            content: "I'm sorry, I encountered an error communicating with the AI service. Please ensure your API key is correctly configured.",
        };
    }
};
