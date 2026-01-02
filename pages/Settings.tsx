import React from 'react';
import { 
  User as UserIcon, Lock, Sliders, MessageSquare, FileUp, LogOut
} from 'lucide-react';
import { AppState } from '../types';

interface SettingsProps {
  state: AppState;
  onLogout: () => void;
}

const Settings: React.FC<SettingsProps> = ({ state, onLogout }) => {
  return (
    <div className="bg-white rounded-2xl p-8 min-h-[800px] shadow-sm border border-gray-100 animate-in slide-in-from-right-12 duration-700">
      <div className="mb-16">
         <h2 className="text-6xl font-black tracking-tighter mb-4">Core Settings.</h2>
         <p className="text-gray-400 font-bold text-lg">Manage node preferences and security protocols.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-4">
           {[
             { label: 'Profile Configuration', icon: UserIcon },
             { label: 'Security Protocols', icon: Lock },
             { label: 'System Prefs', icon: Sliders },
             { label: 'Feedback & Signals', icon: MessageSquare }
           ].map((t, i) => (
             <button key={i} className={`w-full p-8 text-left rounded-[2.5rem] font-black text-sm uppercase tracking-widest transition-all flex items-center space-x-6 ${i === 0 ? 'bg-black text-[#d9ff66]' : 'bg-white/50 text-gray-400 hover:bg-white'}`}>
                <t.icon size={20} />
                <span>{t.label}</span>
             </button>
           ))}
        </div>
        <div className="lg:col-span-8 space-y-12">
           <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 bg-gray-50/50">
              <h4 className="text-2xl font-black mb-10">Node Identity</h4>
              <div className="space-y-8">
                 <div className="flex items-center space-x-10 mb-10">
                    <div className="relative group">
                       <img src={state.auth.user?.avatar} className="w-32 h-32 rounded-[3.5rem] border-8 border-white shadow-xl" />
                       <div className="absolute inset-0 bg-black/40 rounded-[3.5rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <FileUp size={32} className="text-white" />
                       </div>
                    </div>
                    <div>
                       <p className="text-lg font-black mb-1">Update Core Visual</p>
                       <p className="text-xs font-bold text-gray-400">Recommended: 400x400 PNG/JPG</p>
                    </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3"><label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Network Identifier</label><input className="w-full p-6 bg-white rounded-3xl border border-gray-100 font-bold shadow-sm" defaultValue={state.auth.user?.name} /></div>
                    <div className="space-y-3"><label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Signal Key (Email)</label><input className="w-full p-6 bg-white rounded-3xl border border-gray-100 font-bold shadow-sm" defaultValue={state.auth.user?.email} /></div>
                 </div>
                 <button className="px-12 py-6 bg-black text-[#d9ff66] rounded-full text-xs font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all">Update Identity</button>
              </div>
           </div>

           <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 bg-gray-50/50">
              <h4 className="text-2xl font-black mb-10">Feedback Mesh</h4>
              <div className="space-y-8">
                 <div className="space-y-3"><label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Signal Report Type</label>
                    <select className="w-full p-6 bg-white rounded-3xl border border-gray-100 font-bold shadow-sm outline-none">
                       <option>Feature Request</option>
                       <option>Signal Interruption (Bug)</option>
                       <option>General Intel</option>
                    </select>
                 </div>
                 <div className="space-y-3"><label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Message Content</label><textarea rows={4} className="w-full p-6 bg-white rounded-3xl border border-gray-100 font-bold shadow-sm outline-none resize-none" placeholder="Transmit details..."></textarea></div>
                 <button className="px-12 py-6 bg-black text-[#d9ff66] rounded-full text-xs font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all">Transmit Signal</button>
              </div>
           </div>

           {/* Account Management Section */}
           <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 bg-gray-50/50">
              <h4 className="text-2xl font-black mb-10">Account Management</h4>
              <div className="space-y-8">
                 <div className="flex items-center justify-between p-6 bg-white rounded-2xl border border-gray-100">
                    <div>
                       <h5 className="text-lg font-bold text-gray-900 mb-1">Session Status</h5>
                       <p className="text-sm text-gray-500">Currently signed in as {state.auth.user?.name}</p>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                       <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                       <span className="text-sm font-medium">Active</span>
                    </div>
                 </div>
                 
                 <div className="flex items-center justify-between p-6 bg-red-50 rounded-2xl border border-red-100">
                    <div>
                       <h5 className="text-lg font-bold text-red-900 mb-1">Sign Out</h5>
                       <p className="text-sm text-red-600">End your current session and return to login</p>
                    </div>
                    <button 
                       onClick={onLogout}
                       className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
                    >
                       <LogOut size={18} />
                       <span>Logout</span>
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;