import { useState, useEffect, useCallback } from 'react';
import { Panel, Group, Separator } from 'react-resizable-panels';
import HistorySidebar from './components/HistorySidebar';
import ChatInterface from './components/ChatInterface';
import MapPanel from './components/MapPanel';
import { getHistory, sendMessage, deleteSession } from './services/api';
import type { ChatSession, LocationData } from './types';
import { PanelLeftClose, PanelLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState<LocationData | undefined>();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [autoCollapsed, setAutoCollapsed] = useState(false);

  // Responsive sidebar - auto collapse on narrow screens
  const checkWindowSize = useCallback(() => {
    const isNarrow = window.innerWidth < 800;
    if (isNarrow && !sidebarCollapsed) {
      setSidebarCollapsed(true);
      setAutoCollapsed(true);
    } else if (!isNarrow && autoCollapsed) {
      setSidebarCollapsed(false);
      setAutoCollapsed(false);
    }
  }, [sidebarCollapsed, autoCollapsed]);

  useEffect(() => {
    checkWindowSize();
    window.addEventListener('resize', checkWindowSize);
    return () => window.removeEventListener('resize', checkWindowSize);
  }, [checkWindowSize]);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const data = await getHistory();
    setSessions(data);
  };

  const handleSendMessage = async (content: string) => {
    setIsLoading(true);
    try {
      const { session, response } = await sendMessage(content, currentSessionId);

      // Update sessions list (move current to top or add new)
      setSessions(prev => {
        const others = prev.filter(s => s.id !== session.id);
        return [session, ...others];
      });

      setCurrentSessionId(session.id);

      if (response.location) {
        setLocation(response.location);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      alert('Failed to send message. Please check the backend connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setCurrentSessionId(undefined);
    setLocation(undefined);
  };

  const handleDeleteSession = async (id: string) => {
    // Optimistic update
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      handleNewChat();
    }
    try {
      await deleteSession(id);
    } catch (error) {
      console.error("Failed to delete", error);
      loadHistory(); // Revert on fail
    }
  }

  const currentSession = sessions.find(s => s.id === currentSessionId);
  const messages = currentSession ? currentSession.messages : [];

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="px-5 py-4 flex items-center justify-between shrink-0 border-b border-border bg-card">
        <div className="flex items-center gap-4">
          <Button
            onClick={() => {
              setSidebarCollapsed(!sidebarCollapsed);
              setAutoCollapsed(false);
            }}
            variant="outline"
            size="icon"
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <PanelLeft size={20} /> : <PanelLeftClose size={20} />}
          </Button>
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-lg p-2 flex">
              <Sparkles size={20} className="text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold text-foreground">
              MapFinder
            </h1>
          </div>
        </div>
        <div className="text-sm text-muted-foreground bg-secondary px-3 py-1.5 rounded-full border border-border">
          v1.0.0
        </div>
      </header>

      {/* Main Content */}
      <Group orientation="horizontal" className="flex-1 overflow-hidden">
        {/* Sidebar - fixed width based on collapsed state */}
        <div className={cn(
          "h-full flex flex-col border-r border-border shrink-0 transition-all duration-200 bg-card/50 overflow-hidden",
          sidebarCollapsed ? "w-[72px]" : "w-64"
        )}>
          <HistorySidebar
            sessions={sessions}
            currentSessionId={currentSessionId}
            onSelectSession={(id) => { setCurrentSessionId(id); setLocation(undefined); }}
            onNewChat={handleNewChat}
            onDeleteSession={handleDeleteSession}
            collapsed={sidebarCollapsed}
          />
        </div>

        <Panel defaultSize={50} minSize={30}>
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        </Panel>

        <Separator className="w-1 bg-border cursor-col-resize hover:bg-primary transition-colors" />

        <Panel defaultSize={30} minSize={20} className="border-l border-border bg-card/30">
          <MapPanel location={location as LocationData} />
        </Panel>
      </Group>
    </div>
  );
}

export default App;
