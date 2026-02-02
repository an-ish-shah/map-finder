import { useState, useEffect, useCallback } from 'react';
import { Panel, Group, Separator } from 'react-resizable-panels';
import HistorySidebar from './components/HistorySidebar';
import ChatInterface from './components/ChatInterface';
import MapPanel from './components/MapPanel';
import { getHistory, sendMessage, deleteSession } from './services/api';
import type { ChatSession, LocationData } from './types';
import { PanelLeftClose, PanelLeft, Sparkles } from 'lucide-react';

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
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div className="glass-panel" style={{
        padding: '0.875rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 10,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => {
              setSidebarCollapsed(!sidebarCollapsed);
              setAutoCollapsed(false);
            }}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              borderRadius: '0.5rem',
              padding: '0.5rem',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              display: 'flex',
              transition: 'all 0.2s ease'
            }}
          >
            {sidebarCollapsed ? <PanelLeft size={20} /> : <PanelLeftClose size={20} />}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
              borderRadius: '0.5rem',
              padding: '0.375rem',
              display: 'flex',
              boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
            }}>
              <Sparkles size={18} color="white" />
            </div>
            <h1 style={{
              margin: 0,
              fontSize: '1.125rem',
              fontWeight: 600,
              background: 'linear-gradient(135deg, var(--text-primary), var(--text-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>MapFinder</h1>
          </div>
        </div>
        <div style={{
          fontSize: '0.75rem',
          color: 'var(--text-secondary)',
          background: 'var(--bg-secondary)',
          padding: '0.25rem 0.625rem',
          borderRadius: '1rem',
          border: '1px solid var(--border)'
        }}>
          v1.0.0
        </div>
      </div>

      {/* Main Content */}
      <Group orientation="horizontal" style={{ flex: 1 }}>
        {/* Sidebar - fixed width based on collapsed state */}
        <div className="glass-panel" style={{
          width: sidebarCollapsed ? '60px' : '240px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid var(--border)',
          flexShrink: 0,
          transition: 'width 0.2s ease'
        }}>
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

        <Separator style={{ width: '4px', background: 'var(--border)', cursor: 'col-resize' }} />

        <Panel defaultSize={30} minSize={20} className="glass-panel" style={{ borderLeft: '1px solid var(--border)', borderTop: 0, borderBottom: 0, borderRight: 0 }}>
          <MapPanel location={location as LocationData} />
        </Panel>
      </Group>
    </div>
  );
}

export default App;
