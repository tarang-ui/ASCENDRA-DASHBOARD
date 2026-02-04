
import React from 'react';
import { Bell, Search, ChevronDown, User as UserIcon, Menu } from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ role, setRole, onMenuClick }) => {
  return (
    <header className="h-16 bg-black border-b border-gray-800 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {/* Hamburger Menu for Mobile */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-gray-400 hover:bg-gray-900 rounded-lg transition-colors"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center bg-gray-900 rounded-lg px-4 py-2 w-64 lg:w-96 border border-gray-800">
          <Search size={16} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm ml-2 w-full text-white placeholder-gray-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-gray-900 p-1 rounded-lg border border-gray-800">
          {(Object.values(UserRole) as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${role === r
                ? 'bg-white text-black'
                : 'text-gray-500 hover:text-gray-300'
                }`}
            >
              {r.split(' ')[0]}
            </button>
          ))}
        </div>

        <button className="relative p-2 text-gray-400 hover:bg-gray-900 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="h-8 w-[1px] bg-gray-800"></div>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">Alex Rivera</p>
            <p className="text-xs text-gray-500">IEEE Member #8291</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-800 border-2 border-gray-700 flex items-center justify-center overflow-hidden group-hover:border-white transition-colors">
            <img src="https://picsum.photos/seed/alex/100" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <ChevronDown size={16} className="text-gray-500" />
        </div>
      </div>
    </header>
  );
};

export default Header;
