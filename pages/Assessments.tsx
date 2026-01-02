import React from 'react';
import { 
  BookOpen, FileUp, ChevronRight, Activity as ActivityIcon
} from 'lucide-react';
import { AppState } from '../types';

interface AssessmentsProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Assessments: React.FC<AssessmentsProps> = ({ state, setState }) => {
  return (
    <div className="bg-white rounded-2xl p-8 min-h-[800px] shadow-sm border border-gray-100 animate-in slide-in-from-right-12 duration-700 flex flex-col">
      <div className="flex space-x-12 px-6 border-b border-gray-100 pb-2 mb-10">
        <button 
          onClick={() => setState(p => ({ ...p, assessments: { ...p.assessments, activeTab: 'banks' }}))} 
          className={`pb-4 text-xs font-black uppercase tracking-[0.2em] transition-all border-b-2 ${state.assessments.activeTab === 'banks' ? 'border-black text-black' : 'border-transparent text-gray-300'}`}
        >
          Vault Repositories
        </button>
        <button 
          onClick={() => setState(p => ({ ...p, assessments: { ...p.assessments, activeTab: 'assignments' }}))} 
          className={`pb-4 text-xs font-black uppercase tracking-[0.2em] transition-all border-b-2 ${state.assessments.activeTab === 'assignments' ? 'border-black text-black' : 'border-transparent text-gray-300'}`}
        >
          Active Assignments
        </button>
      </div>

      {state.assessments.activeTab === 'banks' ? (
        <div className="space-y-8 flex-1 flex flex-col">
          <div className="flex justify-between items-center">
             <div>
                <h2 className="text-4xl font-black tracking-tighter">Vault Engine.</h2>
                <p className="text-gray-400 font-bold">Encrypted knowledge matrices for node validation.</p>
             </div>
             <button onClick={() => setState(p => ({ ...p, ui: { ...p.ui, modal: { isOpen: true, type: 'qb_create', data: null }}}))} className="bg-[#d9ff66] text-black px-10 py-5 rounded-[2.5rem] font-black text-xs uppercase shadow-xl hover:scale-105 transition-all">+ Initialize Repo</button>
          </div>
          <div className="grid grid-cols-1 gap-6 overflow-y-auto no-scrollbar">
            {state.assessments.questionBanks.map(qb => (
              <div key={qb.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-xl transition-all group">
                 <div className="flex items-center space-x-10">
                    <div className="w-24 h-24 bg-gray-50 rounded-[2.5rem] flex items-center justify-center group-hover:bg-black group-hover:text-[#d9ff66] transition-all duration-700 shadow-sm"><BookOpen size={40} /></div>
                    <div>
                       <h4 className="text-3xl font-black mb-2">{qb.name}</h4>
                       <div className="flex space-x-4">
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-3 py-1 rounded-full">{qb.phase} Phase</span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-3 py-1 rounded-full">{qb.type} Engine</span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-3 py-1 rounded-full">{qb.totalQuestions} Bits</span>
                       </div>
                    </div>
                 </div>
                 <div className="flex items-center space-x-12">
                    <div className="text-right">
                       <p className="text-[10px] font-black uppercase text-gray-300 mb-1">Status</p>
                       <span className="text-base font-black uppercase text-green-500">{qb.status}</span>
                    </div>
                    <div className="flex space-x-4">
                       <button className="p-5 bg-gray-50 hover:bg-black hover:text-white rounded-3xl transition-all"><FileUp size={24}/></button>
                       <button className="p-5 bg-black text-white rounded-3xl shadow-xl hover:scale-110 transition-all"><ChevronRight size={24}/></button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8 flex-1 flex flex-col">
          <div className="flex justify-between items-center">
             <div>
                <h2 className="text-4xl font-black tracking-tighter">Live Missions.</h2>
                <p className="text-gray-400 font-bold">Active validation sequences in the grid.</p>
             </div>
             <button className="bg-black text-white px-10 py-5 rounded-[2.5rem] font-black text-xs uppercase shadow-xl hover:scale-105 transition-all">+ New Assignment</button>
          </div>
          <div className="grid grid-cols-1 gap-6 overflow-y-auto no-scrollbar">
            {state.assessments.assignments.map(ass => (
              <div key={ass.id} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-xl transition-all">
                 <div className="flex items-center space-x-10">
                    <div className="w-20 h-20 bg-gray-50 rounded-[2.5rem] flex items-center justify-center shadow-inner"><ActivityIcon size={32} /></div>
                    <div>
                       <h4 className="text-2xl font-black mb-1">Logic Flow V1</h4>
                       <p className="text-xs font-bold text-gray-400">Target Cluster: Engineering Alpha</p>
                    </div>
                 </div>
                 <div className="flex items-center space-x-20">
                    <div className="w-48 space-y-2">
                       <div className="flex justify-between items-end mb-1">
                          <span className="text-[10px] font-black uppercase text-gray-300 tracking-widest">Completion</span>
                          <span className="text-lg font-black">{ass.completionRate}%</span>
                       </div>
                       <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-black" style={{ width: `${ass.completionRate}%` }}></div>
                       </div>
                    </div>
                    <div className="flex items-center space-x-4">
                       <button onClick={() => setState(p => ({ ...p, ui: { ...p.ui, modal: { isOpen: true, type: 'assignment_results', data: ass }}}))} className="px-10 py-4 border-2 border-black rounded-full text-xs font-black uppercase tracking-widest hover:bg-black hover:text-[#d9ff66] transition-all">Check Scores</button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Assessments;