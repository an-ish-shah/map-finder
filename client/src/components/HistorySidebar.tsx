import type { ChatSession } from '../types';
import { MessageSquare, Trash2, Plus } from 'lucide-react';

interface HistorySidebarProps {
    sessions: ChatSession[];
    currentSessionId: string | undefined;
    onSelectSession: (id: string) => void;
    onNewChat: () => void;
    onDeleteSession: (id: string) => void;
    collapsed?: boolean;
}

const HistorySidebar = ({ sessions, currentSessionId, onSelectSession, onNewChat, onDeleteSession, collapsed = false }: HistorySidebarProps) => {
    if (collapsed) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                alignItems: 'center',
                padding: '0.75rem 0'
            }}>
                {/* New Chat Button - Icon only */}
                <button
                    className="btn-primary"
                    title="New Chat"
                    style={{
                        width: 40,
                        height: 40,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 0,
                        borderRadius: '0.75rem',
                        marginBottom: '1rem'
                    }}
                    onClick={onNewChat}
                >
                    <Plus size={20} />
                </button>

                {/* Session List - Icons only */}
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    width: '100%',
                    padding: '0 0.5rem'
                }}>
                    {sessions.map((session) => (
                        <div
                            key={session.id}
                            onClick={() => onSelectSession(session.id)}
                            title={session.title}
                            className="history-item"
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: '0.75rem',
                                background: currentSessionId === session.id
                                    ? 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))'
                                    : 'var(--bg-secondary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                flexShrink: 0,
                                border: currentSessionId === session.id
                                    ? '1px solid rgba(59, 130, 246, 0.3)'
                                    : '1px solid var(--border)',
                                boxShadow: currentSessionId === session.id
                                    ? '0 2px 8px rgba(59, 130, 246, 0.3)'
                                    : 'none'
                            }}
                        >
                            <MessageSquare
                                size={18}
                                color={currentSessionId === session.id ? 'white' : 'var(--text-secondary)'}
                            />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* New Chat Button */}
            <div style={{ padding: '0.75rem' }}>
                <button
                    className="btn-primary"
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        padding: '0.625rem 1rem'
                    }}
                    onClick={onNewChat}
                >
                    <Plus size={18} style={{ flexShrink: 0 }} />
                    <span style={{ fontWeight: 500 }}>New Chat</span>
                </button>
            </div>

            {/* Session List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0.5rem 0.75rem' }}>
                {sessions.length === 0 && (
                    <div style={{
                        padding: '2rem 0.5rem',
                        textAlign: 'center',
                        color: 'var(--text-secondary)',
                        opacity: 0.6,
                        fontSize: '0.8125rem'
                    }}>
                        <MessageSquare size={28} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
                        <p style={{ margin: 0 }}>No chats yet</p>
                    </div>
                )}
                {sessions.map((session) => (
                    <div
                        key={session.id}
                        onClick={() => onSelectSession(session.id)}
                        title={session.title}
                        style={{
                            padding: '0.5rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            backgroundColor: currentSessionId === session.id
                                ? 'rgba(59, 130, 246, 0.15)'
                                : 'transparent',
                            color: currentSessionId === session.id
                                ? 'var(--text-primary)'
                                : 'var(--text-secondary)',
                            marginBottom: '0.25rem',
                            borderRadius: '0.625rem',
                            border: currentSessionId === session.id
                                ? '1px solid rgba(59, 130, 246, 0.3)'
                                : '1px solid transparent',
                        }}
                        className="history-item"
                    >
                        <div style={{
                            width: 28,
                            height: 28,
                            borderRadius: '0.375rem',
                            background: currentSessionId === session.id
                                ? 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))'
                                : 'var(--bg-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}>
                            <MessageSquare
                                size={14}
                                color={currentSessionId === session.id ? 'white' : 'var(--text-secondary)'}
                            />
                        </div>
                        <div style={{
                            flex: 1,
                            minWidth: 0,
                            overflow: 'hidden'
                        }}>
                            <span style={{
                                display: 'block',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                fontSize: '0.8125rem',
                                fontWeight: currentSessionId === session.id ? 500 : 400
                            }}>
                                {session.title}
                            </span>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); onDeleteSession(session.id); }}
                            className="delete-btn"
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--text-secondary)',
                                cursor: 'pointer',
                                padding: '0.25rem',
                                borderRadius: '0.25rem',
                                flexShrink: 0,
                                opacity: 0,
                                transition: 'all 0.2s ease',
                                display: 'flex'
                            }}
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HistorySidebar;
