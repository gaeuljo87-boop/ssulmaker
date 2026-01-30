import React from 'react';
import { useEditor } from '../context/EditorContext';
import { Monitor, Music, Settings, Type } from 'lucide-react';

const Layout = ({ children }) => {
    const { activeTab, setActiveTab } = useEditor();

    return (
        <div className="layout">
            {/* Sidebar / Navigation */}
            <nav className="sidebar">
                <div className="logo">
                    <Monitor size={28} color="var(--accent-primary)" />
                </div>
                <div className="nav-items">
                    <NavItem
                        icon={<Type size={24} />}
                        active={activeTab === 'editor'}
                        onClick={() => setActiveTab('editor')}
                    />
                    <NavItem
                        icon={<Music size={24} />}
                        active={activeTab === 'assets'}
                        onClick={() => setActiveTab('assets')}
                    />
                    <NavItem
                        icon={<Settings size={24} />}
                        active={activeTab === 'settings'}
                        onClick={() => setActiveTab('settings')}
                    />
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="main-content">
                {children}
            </main>

            <style jsx>{`
        .layout {
          display: flex;
          height: 100vh;
          background: var(--bg-primary);
          color: var(--text-primary);
        }
        .sidebar {
          width: 80px;
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px 0;
          background: var(--bg-secondary);
        }
        .logo {
          margin-bottom: 40px;
        }
        .nav-items {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .nav-item {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: all 0.2s;
        }
        .nav-item:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }
        .nav-item.active {
          background: var(--accent-glow);
          color: var(--accent-primary);
        }
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
      `}</style>
        </div>
    );
};

const NavItem = ({ icon, active, onClick }) => (
    <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>
        {icon}
    </button>
);

export default Layout;
