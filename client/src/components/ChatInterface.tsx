import { useState, useRef, useEffect } from 'react';
import type { RequestMessage } from '../types';
import { Send, User, Bot } from 'lucide-react';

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
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'transparent' }}>
            {/* Messages Area */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem'
            }}>
                {messages.length === 0 && (
                    <div style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        gap: '1rem',
                        opacity: 0.5
                    }}>
                        <Bot size={48} color="var(--text-secondary)" />
                        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Start a conversation</p>
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className="message-bubble"
                        style={{
                            display: 'flex',
                            gap: '0.75rem',
                            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                            maxWidth: '75%',
                            animationDelay: `${index * 0.05}s`,
                        }}
                    >
                        {msg.role !== 'user' && (
                            <div style={{
                                width: 36,
                                height: 36,
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                            }}>
                                <Bot size={20} color="white" />
                            </div>
                        )}
                        <div
                            style={{
                                padding: '0.875rem 1.125rem',
                                borderRadius: msg.role === 'user' ? '1.25rem 1.25rem 0.25rem 1.25rem' : '1.25rem 1.25rem 1.25rem 0.25rem',
                                background: msg.role === 'user'
                                    ? 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))'
                                    : 'var(--bg-secondary)',
                                color: 'var(--text-primary)',
                                lineHeight: '1.6',
                                fontSize: '0.9375rem',
                                boxShadow: msg.role === 'user'
                                    ? '0 4px 12px rgba(59, 130, 246, 0.25)'
                                    : '0 2px 8px rgba(0, 0, 0, 0.2)',
                                border: msg.role === 'user' ? 'none' : '1px solid var(--border)',
                            }}
                        >
                            {msg.content}
                        </div>
                        {msg.role === 'user' && (
                            <div style={{
                                width: 36,
                                height: 36,
                                borderRadius: '12px',
                                background: 'var(--bg-tertiary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                border: '1px solid var(--border)'
                            }}>
                                <User size={20} color="var(--text-secondary)" />
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                    <div className="message-bubble" style={{ display: 'flex', gap: '0.75rem', alignSelf: 'flex-start' }}>
                        <div style={{
                            width: 36,
                            height: 36,
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                        }}>
                            <Bot size={20} color="white" />
                        </div>
                        <div style={{
                            padding: '1rem 1.25rem',
                            borderRadius: '1.25rem 1.25rem 1.25rem 0.25rem',
                            background: 'var(--bg-secondary)',
                            display: 'flex',
                            gap: '6px',
                            alignItems: 'center',
                            border: '1px solid var(--border)'
                        }}>
                            <span className="typing-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }} />
                            <span className="typing-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }} />
                            <span className="typing-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }} />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSubmit} style={{
                padding: '1rem 1.5rem 1.5rem',
                borderTop: '1px solid var(--border)',
                background: 'linear-gradient(to top, var(--bg-primary), transparent)'
            }}>
                <div style={{
                    position: 'relative',
                    background: 'var(--bg-secondary)',
                    borderRadius: '1rem',
                    border: '1px solid var(--border)',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                }}>
                    <input
                        type="text"
                        className="input-field"
                        style={{
                            width: '100%',
                            paddingRight: '3.5rem',
                            background: 'transparent',
                            border: 'none',
                            borderRadius: '1rem'
                        }}
                        placeholder="Type a message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        style={{
                            position: 'absolute',
                            right: '0.5rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: input.trim() ? 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))' : 'transparent',
                            border: 'none',
                            cursor: isLoading || !input.trim() ? 'not-allowed' : 'pointer',
                            color: input.trim() ? 'white' : 'var(--text-secondary)',
                            display: 'flex',
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            transition: 'all 0.3s ease',
                            opacity: isLoading ? 0.5 : 1
                        }}
                        disabled={isLoading || !input.trim()}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChatInterface;
