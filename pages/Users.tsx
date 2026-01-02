import React from 'react';
import { 
  Search, Edit2, Trash2, Navigation, Phone, User as UserIcon, 
  Calendar, Timer, FileText, RotateCcw
} from 'lucide-react';
import { AppState, User } from '../types';

interface UsersProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Users: React.FC<UsersProps> = ({ state, setState }) => {
  const selected = state.users.selectedUser;

  const handleFilterChange = (key: keyof typeof state.users.filters, value: string) => {
    setState(prev => ({
      ...prev,
      users: {
        ...prev.users,
        filters: { ...prev.users.filters, [key]: value }
      }
    }));
  };

  const clearFilters = () => {
    setState(prev => ({
      ...prev,
      users: {
        ...prev.users,
        filters: { role: 'all', search: '', gender: 'all', joinDate: '', status: 'all', location: 'all' }
      }
    }));
  };

  const filteredUsers = state.users.list.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(state.users.filters.search.toLowerCase()) ||
                         user.email.toLowerCase().includes(state.users.filters.search.toLowerCase()) ||
                         user.phone.includes(state.users.filters.search);
    const matchesRole = state.users.filters.role === 'all' || user.role === state.users.filters.role;
    const matchesGender = state.users.filters.gender === 'all' || user.gender === state.users.filters.gender;
    
    return matchesSearch && matchesRole && matchesGender;
  });

  return (
    <div className="flex h-full gap-6 animate-in slide-in-from-right-8 duration-700">
      {/* Left Side - User List */}
      <div className="w-1/2 flex flex-col space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">User Registry</h2>
          
          {/* Search and Primary Filters */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/50 px-6 py-4 rounded-full flex items-center space-x-4 border border-white">
              <Search size={18} className="text-gray-400" />
              <input 
                className="bg-transparent border-none outline-none text-sm font-bold w-full" 
                placeholder="Search nodes..." 
                value={state.users.filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>
            <div className="flex space-x-2">
              <select 
                className="flex-1 bg-white/50 px-6 py-4 rounded-full border border-white text-xs font-black uppercase outline-none"
                value={state.users.filters.role}
                onChange={(e) => handleFilterChange('role', e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="HR Admin">Admin</option>
                <option value="SME">SME</option>
                <option value="Participant">Participant</option>
                <option value="Developer">Developer</option>
              </select>
              <button 
                onClick={clearFilters}
                className="p-4 bg-black text-white rounded-full hover:bg-gray-800 transition-colors"
              >
                <RotateCcw size={16}/>
              </button>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="grid grid-cols-2 gap-4">
            <select 
              className="bg-white/50 px-6 py-4 rounded-full border border-white text-xs font-black uppercase outline-none"
              value={state.users.filters.gender}
              onChange={(e) => handleFilterChange('gender', e.target.value)}
            >
              <option value="all">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input 
              type="date" 
              className="bg-white/50 px-6 py-4 rounded-full border border-white text-xs font-black uppercase outline-none"
              value={state.users.filters.joinDate}
              onChange={(e) => handleFilterChange('joinDate', e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar pr-2">
          {filteredUsers.map(user => (
            <div 
              key={user.id} 
              onClick={() => setState(p => ({ ...p, users: { ...p.users, selectedUser: user } }))}
              className={`bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between transition-all cursor-pointer group hover:shadow-md ${selected?.id === user.id ? 'border-teal-200 bg-teal-50' : 'border-gray-100 hover:border-gray-200'}`}
            >
              <div className="flex items-center space-x-5">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md group-hover:rotate-3 transition-transform">
                  <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
                </div>
                <div>
                  <h4 className="text-lg font-black leading-none mb-1">{user.name}</h4>
                  <p className="text-xs font-bold text-gray-400">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="px-4 py-1.5 bg-gray-100 text-[9px] font-black uppercase rounded-full tracking-widest">
                  {user.role}
                </span>
                <button className="p-2.5 bg-gray-50 rounded-xl hover:bg-black hover:text-white transition-all">
                  <Edit2 size={14}/>
                </button>
                <button className="p-2.5 bg-gray-50 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                  <Trash2 size={14}/>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side - Details Panel */}
      <div className="w-1/2 flex flex-col">
        {selected ? (
          <div className="bg-white flex-1 rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col animate-in fade-in zoom-in-95">
            <div className="h-64 relative overflow-hidden bg-black flex items-center justify-center">
               <div className="absolute inset-0 bg-gradient-to-br from-[#d9ff66]/40 to-transparent"></div>
               <div className="relative z-10 flex flex-col items-center">
                  <img src={selected.avatar} className="w-28 h-28 rounded-[3rem] border-8 border-white/10 shadow-2xl mb-4" alt={selected.name} />
                  <h3 className="text-3xl font-black text-white">{selected.name}</h3>
                  <p className="text-white/60 text-sm font-bold">{selected.email}</p>
               </div>
               <button className="absolute top-8 right-8 bg-white/20 hover:bg-white/30 p-4 rounded-2xl text-white transition-all">
                 <FileText size={20} />
               </button>
            </div>

            <div className="flex-1 p-10 space-y-10 overflow-y-auto no-scrollbar">
               <div className="grid grid-cols-3 gap-6">
                  <div className="bg-gray-50 p-6 rounded-3xl border border-white shadow-sm flex flex-col items-center text-center">
                     <Phone size={18} className="text-gray-400 mb-2" />
                     <p className="text-[10px] font-black uppercase text-gray-300 mb-1">Mobile</p>
                     <p className="text-xs font-black">{selected.phone}</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-3xl border border-white shadow-sm flex flex-col items-center text-center">
                     <UserIcon size={18} className="text-gray-400 mb-2" />
                     <p className="text-[10px] font-black uppercase text-gray-300 mb-1">Gender</p>
                     <p className="text-xs font-black">{selected.gender}</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-3xl border border-white shadow-sm flex flex-col items-center text-center">
                     <Calendar size={18} className="text-gray-400 mb-2" />
                     <p className="text-[10px] font-black uppercase text-gray-300 mb-1">DOB</p>
                     <p className="text-xs font-black">{selected.dob}</p>
                  </div>
               </div>

               <div className="space-y-6">
                  <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-300">Account Lifecycle</h4>
                  <div className="space-y-4">
                     <div className="flex items-center space-x-6">
                        <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                        <div className="flex-1 flex justify-between border-b border-gray-100 pb-2">
                           <span className="text-xs font-bold text-gray-400">Node Joined</span>
                           <span className="text-xs font-black">{selected.joinDate}</span>
                        </div>
                     </div>
                     <div className="flex items-center space-x-6">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-200"></div>
                        <div className="flex-1 flex justify-between border-b border-gray-100 pb-2">
                           <span className="text-xs font-bold text-gray-400">Last System Sync</span>
                           <span className="text-xs font-black">2 days ago</span>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="space-y-6">
                  <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-300">Active Clusters</h4>
                  <div className="space-y-3">
                     {state.batches.list.map(b => (
                       <div key={b.id} className="p-5 bg-gray-50 rounded-3xl border border-white flex flex-col space-y-3">
                          <div className="flex justify-between items-center">
                             <p className="text-sm font-black">{b.name}</p>
                             <span className="text-[9px] font-black uppercase text-[#d9ff66] bg-black px-3 py-1 rounded-full">{b.status}</span>
                          </div>
                          <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                             <div className="h-full bg-black" style={{ width: `${b.progress}%` }}></div>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="space-y-6">
                  <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-300">Pulse Engine (Timers)</h4>
                  <div className="flex items-center space-x-4">
                     <select className="flex-1 bg-gray-100 p-5 rounded-3xl border-none outline-none font-black text-sm">
                        <option>Aether Sync (20m)</option>
                        <option>Aether Sync (25m)</option>
                        <option>Aether Sync (30m)</option>
                        <option>Aether Sync (40m)</option>
                     </select>
                     <button className="p-5 bg-black text-[#d9ff66] rounded-3xl shadow-lg hover:scale-110 transition-all">
                       <Timer size={20}/>
                     </button>
                  </div>
                  <p className="text-[10px] font-bold text-gray-400 text-center">Engine last optimized: Mar 20, 2024</p>
               </div>
            </div>
          </div>
        ) : (
          <div className="bg-white flex-1 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center p-20">
             <Navigation size={80} className="text-gray-100 mb-8" />
             <h3 className="text-2xl font-black mb-4">Node Analysis Pending</h3>
             <p className="text-gray-400 font-bold max-w-xs">Select a network node from the registry to engage telemetry analysis.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;