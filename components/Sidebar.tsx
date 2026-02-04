
import React from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Target,
  Trophy,
  Users,
  Award,
  Briefcase,
  Settings,
  LogOut,
  X
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  currentRole: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentRole, activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'growth', label: 'Growth Journey', icon: TrendingUp },
    { id: 'goals', label: 'Goal Planner', icon: Target },
    { id: 'achievements', label: 'Milestones', icon: Trophy },
    { id: 'career', label: 'Career Hub', icon: Briefcase },
  ];

  if (currentRole === UserRole.EXECUTIVE) {
    menuItems.push({ id: 'analytics', label: 'Exec Analytics', icon: Users });
  }

  return (
    <div className="w-64 h-screen bg-black border-r border-gray-800 flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3 border-b border-gray-800">
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
          <span className="text-black font-bold text-xl">A</span>
        </div>
        <div>
          <h1 className="font-bold text-white text-lg">ASCENDRA</h1>
          <p className="text-xs text-gray-500 font-medium">IEEE Assessment</p>
        </div>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === item.id
              ? 'bg-white text-black font-semibold'
              : 'text-gray-400 hover:bg-gray-900 hover:text-white'
              }`}
          >
            <item.icon size={20} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gray-900 rounded-lg p-4 mb-4 border border-gray-800">
          <p className="text-xs text-gray-500 font-semibold mb-2">Current Role</p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${currentRole === UserRole.EXECUTIVE ? 'bg-orange-500' : 'bg-green-500'}`}></div>
            <span className="text-sm font-semibold text-white">{currentRole}</span>
          </div>
        </div>

        <button className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-red-500 transition-colors text-sm font-medium">
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
