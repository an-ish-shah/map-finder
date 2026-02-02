import type { ChatSession } from '../types';
import { MessageSquare, Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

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
            <div className="flex flex-col h-full items-center py-4 px-3 overflow-hidden">
                {/* New Chat Button - Icon only */}
                <Button
                    onClick={onNewChat}
                    size="icon"
                    className="mb-4 shrink-0"
                    title="New Chat"
                >
                    <Plus size={20} />
                </Button>

                {/* Session List - Icons only */}
                <ScrollArea className="flex-1 w-full">
                    <div className="flex flex-col items-center gap-3">
                        {sessions.map((session) => (
                            <Button
                                key={session.id}
                                onClick={() => onSelectSession(session.id)}
                                title={session.title}
                                variant={currentSessionId === session.id ? 'default' : 'secondary'}
                                size="icon"
                                className="shrink-0"
                            >
                                <MessageSquare size={18} />
                            </Button>
                        ))}
                    </div>
                </ScrollArea>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full overflow-hidden">
            {/* New Chat Button */}
            <div className="p-4 shrink-0">
                <Button
                    onClick={onNewChat}
                    className="w-full gap-3"
                >
                    <Plus size={20} className="shrink-0" />
                    <span className="font-medium">New Chat</span>
                </Button>
            </div>

            {/* Session List */}
            <ScrollArea className="flex-1">
                <div className="px-4 pb-4">
                    {sessions.length === 0 && (
                        <div className="py-8 px-2 text-center text-muted-foreground opacity-60 text-sm">
                            <MessageSquare size={32} className="mx-auto mb-3 opacity-50" />
                            <p className="m-0">No chats yet</p>
                        </div>
                    )}
                    <div className="flex flex-col gap-2">
                        {sessions.map((session) => (
                            <div
                                key={session.id}
                                onClick={() => onSelectSession(session.id)}
                                title={session.title}
                                className={cn(
                                    "group flex items-center gap-3 p-3 cursor-pointer rounded-lg transition-all",
                                    currentSessionId === session.id
                                        ? "bg-primary/15 text-foreground border border-primary/30"
                                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground border border-transparent"
                                )}
                            >
                                <div className={cn(
                                    "w-8 h-8 rounded-md flex items-center justify-center shrink-0",
                                    currentSessionId === session.id
                                        ? "bg-primary"
                                        : "bg-secondary"
                                )}>
                                    <MessageSquare
                                        size={16}
                                        className={currentSessionId === session.id ? "text-primary-foreground" : "text-muted-foreground"}
                                    />
                                </div>
                                <div className="flex-1 min-w-0 overflow-hidden">
                                    <span className={cn(
                                        "block whitespace-nowrap overflow-hidden text-ellipsis text-sm",
                                        currentSessionId === session.id ? "font-medium" : ""
                                    )}>
                                        {session.title}
                                    </span>
                                </div>
                                <Button
                                    onClick={(e) => { e.stopPropagation(); onDeleteSession(session.id); }}
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 opacity-0 group-hover:opacity-60 hover:opacity-100 hover:text-destructive shrink-0"
                                >
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </ScrollArea>
        </div>
    );
};

export default HistorySidebar;
