import React from 'react';
import { 
  UsersIcon, Layers, ShieldCheck, Activity as ActivityIcon, 
  PieChart as PieChartIcon, Calendar, Download, Printer, BarChart
} from 'lucide-react';
import { AppState } from '../types';

interface ReportsProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Reports: React.FC<ReportsProps> = ({ state, setState }) => {
  return (
    <div className="bg-white rounded-2xl p-8 min-h-[800px] shadow-sm border border-gray-100 animate-in slide-in-from-right-12 duration-700 flex flex-col">
      <div className="mb-12">
         <h2 className="text-6xl font-black tracking-tighter mb-4">Flux Analysis.</h2>
         <p className="text-gray-400 font-bold text-lg">Integrated system telemetry and node performance visuals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        {[
          { id: 'user', title: 'Node Performance', icon: UsersIcon, color: 'bg-black text-white' },
          { id: 'batch', title: 'Cluster Progress', icon: Layers, color: 'bg-[#d9ff66] text-black' },
          { id: 'assessment', title: 'Vault Analytics', icon: ShieldCheck, color: 'bg-white text-black' },
          { id: 'activity', title: 'Mesh Engagement', icon: ActivityIcon, color: 'bg-white text-black' }
        ].map(type => (
          <div 
            key={type.id} 
            onClick={() => setState(p => ({ ...p, reports: { ...p.reports, selectedType: type.id } }))}
            className={`bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center group cursor-pointer hover:shadow-2xl transition-all border-4 ${state.reports.selectedType === type.id ? 'border-[#d9ff66]' : 'border-gray-100'}`}
          >
             <div className={`w-20 h-20 ${type.color} rounded-[2.5rem] flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-all`}><type.icon size={36}/></div>
             <h4 className="text-xl font-black tracking-tighter mb-4">{type.title}</h4>
             <button className="px-6 py-2 bg-gray-100 rounded-full text-[10px] font-black uppercase tracking-widest group-hover:bg-black group-hover:text-white transition-all">Engage</button>
          </div>
        ))}
      </div>

      <div className="flex-1 bg-white p-12 rounded-3xl shadow-sm border border-gray-100 bg-gray-50/50 flex flex-col items-center justify-center">
         {!state.reports.selectedType ? (
           <div className="text-center space-y-6">
              <PieChartIcon size={64} className="mx-auto text-gray-200" />
              <h3 className="text-2xl font-black">Awaiting Flux Selection</h3>
              <p className="text-gray-400 font-bold max-w-sm">Choose a telemetry report type above to initialize the data stream.</p>
           </div>
         ) : (
           <div className="w-full h-full flex flex-col animate-in fade-in duration-700">
              <div className="flex justify-between items-center mb-10">
                 <div className="flex items-center space-x-6">
                    <div className="bg-white p-4 rounded-3xl border border-white shadow-sm flex items-center space-x-4">
                       <Calendar size={16} className="text-gray-400" />
                       <input type="date" className="bg-transparent border-none outline-none text-xs font-bold" />
                    </div>
                    <select className="bg-white p-4 rounded-3xl border border-white shadow-sm text-xs font-black uppercase outline-none">
                       <option>Select Entity</option>
                       <option>Engineering Alpha</option>
                       <option>Systems Beta</option>
                    </select>
                 </div>
                 <div className="flex space-x-4">
                    <button className="p-5 bg-white rounded-3xl shadow-sm hover:bg-black hover:text-white transition-all"><Download size={20}/></button>
                    <button className="p-5 bg-white rounded-3xl shadow-sm hover:bg-black hover:text-white transition-all"><Printer size={20}/></button>
                 </div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center">
                 <div className="w-full h-64 bg-white/50 rounded-[3rem] flex items-center justify-center mb-8 border border-white">
                    <BarChart size={48} className="text-[#d9ff66]" />
                    <span className="ml-6 text-xl font-black">Visualizing {state.reports.selectedType} Flux...</span>
                 </div>
                 <button className="px-16 py-6 bg-black text-[#d9ff66] rounded-full font-black text-sm uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">Generate Live Trace</button>
              </div>
           </div>
         )}
      </div>
    </div>
  );
};

export default Reports;