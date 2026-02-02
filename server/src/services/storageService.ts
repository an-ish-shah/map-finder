import fs from 'fs/promises';
import path from 'path';
import { ChatSession } from '../types';

const DATA_DIR = path.join(__dirname, '../../data');
const HISTORY_FILE = path.join(DATA_DIR, 'history.json');

// Ensure data directory exists
const initStorage = async () => {
    try {
        await fs.mkdir(DATA_DIR, { recursive: true });
        try {
            await fs.access(HISTORY_FILE);
        } catch {
            await fs.writeFile(HISTORY_FILE, JSON.stringify([]));
        }
    } catch (error) {
        console.error('Failed to initialize storage:', error);
    }
};

export const getHistory = async (): Promise<ChatSession[]> => {
    await initStorage();
    try {
        const data = await fs.readFile(HISTORY_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading history:', error);
        return [];
    }
};

export const saveSession = async (session: ChatSession): Promise<void> => {
    await initStorage();
    const history = await getHistory();
    const existingIndex = history.findIndex(s => s.id === session.id);

    if (existingIndex >= 0) {
        history[existingIndex] = session;
    } else {
        history.unshift(session);
    }

    await fs.writeFile(HISTORY_FILE, JSON.stringify(history, null, 2));
};

export const deleteSession = async (id: string): Promise<void> => {
    await initStorage();
    const history = await getHistory();
    const newHistory = history.filter(s => s.id !== id);
    await fs.writeFile(HISTORY_FILE, JSON.stringify(newHistory, null, 2));
};
