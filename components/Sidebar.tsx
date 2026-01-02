import React from 'react';
import { 
  LayoutDashboard, Users as UsersIcon, Layers, BookOpen, 
  PieChart as PieChartIcon, Settings, Activity
} from 'lucide-react';
import { AppState } from '../types';

interface SidebarIconProps {
  icon: any;
  active: boolean;
  onClick: () => void;
}

const SidebarIcon: React.FC<SidebarIconProps> = ({ icon: Icon, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-4 rounded-2xl transition-all duration-300 relative group ${active ? 'bg-white shadow-lg text-gray-900' : 'text-gray-400 hover:text-gray-700 hover:bg-white/60'}`}
  >
    <Icon size={22} />
  </button>
);

interface SidebarProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Sidebar: React.FC<SidebarProps> = ({ state, setState }) => {
  return (
    <aside className="w-20 hidden lg:flex flex-col items-center py-8 space-y-8 z-[100]">
      <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-all duration-300">
         <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center">
            <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
         </div>
      </div>
      <nav className="flex-1 flex flex-col space-y-4">
        <SidebarIcon icon={LayoutDashboard} active={state.ui.activeTab === 'dashboard'} onClick={() => setState(p => ({ ...p, ui: { ...p.ui, activeTab: 'dashboard' }}))} />
        <SidebarIcon icon={UsersIcon} active={state.ui.activeTab === 'users'} onClick={() => setState(p => ({ ...p, ui: { ...p.ui, activeTab: 'users' }}))} />
        <SidebarIcon icon={Layers} active={state.ui.activeTab === 'batches'} onClick={() => setState(p => ({ ...p, ui: { ...p.ui, activeTab: 'batches' }}))} />
        <SidebarIcon icon={BookOpen} active={state.ui.activeTab === 'assessments'} onClick={() => setState(p => ({ ...p, ui: { ...p.ui, activeTab: 'assessments' }}))} />
        <SidebarIcon icon={Activity} active={state.ui.activeTab === 'activities'} onClick={() => setState(p => ({ ...p, ui: { ...p.ui, activeTab: 'activities' }}))} />
        <SidebarIcon icon={PieChartIcon} active={state.ui.activeTab === 'reports'} onClick={() => setState(p => ({ ...p, ui: { ...p.ui, activeTab: 'reports' }}))} />
      </nav>
      <div className="flex flex-col space-y-4">
         <SidebarIcon icon={Settings} active={state.ui.activeTab === 'settings'} onClick={() => setState(p => ({ ...p, ui: { ...p.ui, activeTab: 'settings' }}))} />
         <button className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white/50 shadow-lg hover:scale-110 transition-all">
            <img src={state.auth.user?.avatar} alt="Profile" className="w-full h-full object-cover" />
         </button>
      </div>
    </aside>
  );
};

export default Sidebar;