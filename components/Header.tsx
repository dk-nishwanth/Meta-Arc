import React from 'react';
import { Bell, Info } from 'lucide-react';
import { AppState } from '../types';

interface HeaderProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Header: React.FC<HeaderProps> = ({ state, setState }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-4 z-50">
       <div className="flex items-center">
          <h1 className="text-2xl font-bold text-gray-800">Meta Arc</h1>
       </div>
       
       <div className="flex items-center space-x-4">
          <button className="w-10 h-10 bg-white/40 backdrop-blur-xl border border-white/50 rounded-2xl flex items-center justify-center text-gray-700 hover:bg-white/60 transition-all shadow-lg">
             <Bell size={18} />
          </button>
          <button className="w-10 h-10 bg-white/40 backdrop-blur-xl border border-white/50 rounded-2xl flex items-center justify-center text-gray-700 hover:bg-white/60 transition-all shadow-lg">
             <Info size={18} />
          </button>
       </div>
    </header>
  );
};

export default Header;