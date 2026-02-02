import express from 'express';
import { generateResponse } from '../services/openaiService';
import { getHistory, saveSession, deleteSession } from '../services/storageService';
import { v4 as uuidv4 } from 'uuid';
import { ChatSession, RequestMessage } from '../types';

const router = express.Router();

// Get all chat sessions (summary)
router.get('/history', async (req, res) => {
    const history = await getHistory();
    res.json(history);
});

// Create new chat or continue existing
router.post('/chat', async (req, res) => {
    const { message, sessionId } = req.body; // message is { role, content }

    if (!message || !message.content) {
        res.status(400).json({ error: 'Message content is required' });
        return;
    }

    let session: ChatSession;
    const history = await getHistory();

    if (sessionId) {
        const found = history.find(s => s.id === sessionId);
        if (found) {
            session = found;
        } else {
            res.status(404).json({ error: 'Session not found' });
            return;
        }
    } else {
        // New session
        session = {
            id: uuidv4(),
            title: message.content.slice(0, 30) + '...',
            messages: [],
            lastUpdated: new Date().toISOString(),
        };
    }

    // Add user message
    const userMsg: RequestMessage = { role: 'user', content: message.content };
    session.messages.push(userMsg);

    try {
        // Get AI response
        // We send context window. For now, send all messages.
        // In production, you'd truncate.
        const aiResponse = await generateResponse(session.messages);

        // Add AI message to history
        // We store the raw content for history, but maybe we should store the location too?
        // Let's store the full response including location metadata if we want to retrieve it later.
        // However, clean RequestMessage usually just has string content. 
        // Let's stringify the content if it has location, OR just store the content text.
        // For simplicity, we just store the text content in the message list, 
        // but we return the full object to the UI for immediate rendering.

        // Actually, to preserve the map on reload, we might want to store metadata.
        // But RequestMessage interface is simple. Let's stick to simple text in history for now.
        // The user can ask for the map again.

        session.messages.push({ role: 'assistant', content: aiResponse.content });
        session.lastUpdated = new Date().toISOString();

        await saveSession(session);

        res.json({ session, response: aiResponse });
    } catch (error) {
        res.status(500).json({ error: 'Failed to process chat' });
    }
});

router.delete('/history/:id', async (req, res) => {
    const { id } = req.params;
    await deleteSession(id);
    res.json({ success: true });
});

export default router;
