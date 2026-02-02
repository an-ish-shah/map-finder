import { useState, useRef, useEffect } from 'react';
import type { RequestMessage } from '../types';
import { Send, User, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface ChatInterfaceProps {
    messages: RequestMessage[];
    onSendMessage: (content: string) => void;
    isLoading: boolean;
}

const ChatInterface = ({ messages, onSendMessage, isLoading }: ChatInterfaceProps) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSendMessage(input);
            setInput('');
        }
    };

    return (
        <div className="flex flex-col h-full bg-transparent">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                {messages.length === 0 && (
                    <div className="flex-1 flex items-center justify-center flex-col gap-4 opacity-50">
                        <Bot size={56} className="text-muted-foreground" />
                        <p className="text-muted-foreground m-0 text-lg">Start a conversation</p>
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={cn(
                            "message-bubble flex gap-4 max-w-[75%]",
                            msg.role === 'user' ? 'self-end' : 'self-start'
                        )}
                        style={{ animationDelay: `${index * 0.05}s` }}
                    >
                        {msg.role !== 'user' && (
                            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg">
                                <Bot size={22} className="text-primary-foreground" />
                            </div>
                        )}
                        <div
                            className={cn(
                                "px-5 py-4 leading-relaxed text-base shadow-md",
                                msg.role === 'user'
                                    ? 'bg-primary text-primary-foreground rounded-[1.25rem_1.25rem_0.25rem_1.25rem]'
                                    : 'bg-card text-card-foreground rounded-[1.25rem_1.25rem_1.25rem_0.25rem] border border-border'
                            )}
                        >
                            {msg.content}
                        </div>
                        {msg.role === 'user' && (
                            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0 border border-border">
                                <User size={22} className="text-muted-foreground" />
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                    <div className="message-bubble flex gap-4 self-start">
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg">
                            <Bot size={22} className="text-primary-foreground" />
                        </div>
                        <div className="px-5 py-4 rounded-[1.25rem_1.25rem_1.25rem_0.25rem] bg-card flex gap-2 items-center border border-border">
                            <span className="typing-dot w-2.5 h-2.5 rounded-full bg-primary" />
                            <span className="typing-dot w-2.5 h-2.5 rounded-full bg-primary" />
                            <span className="typing-dot w-2.5 h-2.5 rounded-full bg-primary" />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSubmit} className="p-5 pb-6 border-t border-border bg-gradient-to-t from-background to-transparent">
                <div className="relative bg-card rounded-2xl border border-border shadow-lg">
                    <Input
                        type="text"
                        className="w-full pr-16 bg-transparent border-none rounded-2xl h-14 text-base focus-visible:ring-0 focus-visible:ring-offset-0 px-5"
                        placeholder="Type a message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={isLoading}
                    />
                    <Button
                        type="submit"
                        size="icon"
                        variant={input.trim() ? 'default' : 'ghost'}
                        className="absolute right-2 top-1/2 -translate-y-1/2"
                        disabled={isLoading || !input.trim()}
                    >
                        <Send size={20} />
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default ChatInterface;
