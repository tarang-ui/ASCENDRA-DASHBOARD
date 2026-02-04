
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import ExecAnalytics from './views/ExecAnalytics';
import Growth from './views/Growth';
import Goals from './views/Goals';
import Achievements from './views/Achievements';
import Career from './views/Career';
import { UserRole } from './types';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.MEMBER);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <ExecAnalytics />;
      case 'growth':
        return <Growth />;
      case 'goals':
        return <Goals />;
      case 'achievements':
        return <Achievements />;
      case 'career':
        return <Career />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex bg-black min-h-screen">
      <Sidebar
        currentRole={currentRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <main className="flex-1 lg:ml-64 min-h-screen pb-12">
        <Header
          role={currentRole}
          setRole={setCurrentRole}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="max-w-[1400px] mx-auto">
          {renderView()}
        </div>
      </main>


    </div>
  );
};

export default App;
