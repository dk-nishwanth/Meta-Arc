import React from 'react';
import { 
  Search, Plus, Calendar, UsersIcon, Edit2, Trash2
} from 'lucide-react';
import { AppState } from '../types';

interface BatchesProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Batches: React.FC<BatchesProps> = ({ state, setState }) => {
  return (
    <div className="bg-white rounded-2xl p-8 min-h-[800px] shadow-sm border border-gray-100 animate-in slide-in-from-right-12 duration-700 flex flex-col">
      <div className="flex justify-between items-end mb-12">
        <div>
           <h2 className="text-6xl font-black tracking-tighter mb-4">Clusters.</h2>
           <p className="text-gray-400 font-bold text-lg">Managing high-frequency operational sequences.</p>
        </div>
        <div className="flex items-center space-x-4">
           <div className="bg-gray-50 px-8 py-4 rounded-full border border-white flex items-center space-x-4">
              <Search size={16} className="text-gray-400" />
              <input className="bg-transparent border-none outline-none text-xs font-bold" placeholder="Query clusters..." />
           </div>
           <select className="bg-gray-50 px-8 py-4 rounded-full border border-white text-xs font-black uppercase outline-none">
              <option>All Status</option>
              <option>Active</option>
              <option>Upcoming</option>
              <option>Completed</option>
           </select>
           <button onClick={() => setState(p => ({ ...p, ui: { ...p.ui, modal: { isOpen: true, type: 'batch_create', data: null }}}))} className="bg-black text-white px-8 py-4 rounded-full font-black text-xs uppercase flex items-center space-x-3 shadow-xl hover:scale-105 transition-all">
             <Plus size={18} />
             <span>Engage Cluster</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 overflow-y-auto no-scrollbar">
        {state.batches.list.map(batch => (
          <div key={batch.id} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-[450px] relative overflow-hidden group hover:shadow-2xl transition-all">
             <div>
                <div className="flex justify-between items-start mb-8">
                   <h3 className="text-3xl font-black tracking-tighter max-w-[70%] leading-none">{batch.name}</h3>
                   <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${batch.status === 'active' ? 'bg-[#d9ff66] text-black' : 'bg-gray-100 text-gray-500'}`}>
                      {batch.status}
                   </span>
                </div>
                <div className="space-y-4 mb-10">
                   <div className="flex items-center space-x-4">
                      <Calendar size={16} className="text-gray-400" />
                      <span className="text-xs font-bold">{batch.startDate} • {batch.totalDays} Days</span>
                   </div>
                   <div className="flex items-center space-x-4">
                      <UsersIcon size={16} className="text-gray-400" />
                      <span className="text-xs font-bold">{batch.participantIds.length} Nodes Synchronized</span>
                   </div>
                </div>
             </div>
             
             <div className="space-y-6">
                <div>
                   <div className="flex justify-between items-end mb-3">
                      <span className="text-[10px] font-black uppercase text-gray-400">Flow Progression</span>
                      <span className="text-2xl font-black">{batch.progress}%</span>
                   </div>
                   <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-black transition-all duration-1000" style={{ width: `${batch.progress}%` }}></div>
                   </div>
                </div>
                <div className="flex justify-between items-center pt-4">
                   <div className="flex -space-x-3">
                      {[1,2,3].map(i => <img key={i} src={`https://picsum.photos/seed/face${i+10}/100`} className="w-10 h-10 rounded-xl border-2 border-white shadow-sm" />)}
                      <div className="w-10 h-10 bg-white shadow-sm rounded-xl flex items-center justify-center text-[10px] font-bold">+SME</div>
                   </div>
                   <div className="flex space-x-2">
                      <button className="p-4 bg-gray-50 hover:bg-black hover:text-white rounded-2xl transition-all shadow-sm"><Edit2 size={18}/></button>
                      <button className="p-4 bg-gray-50 hover:bg-red-500 hover:text-white rounded-2xl transition-all shadow-sm"><Trash2 size={18}/></button>
                   </div>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Batches;