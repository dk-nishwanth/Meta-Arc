import React from 'react';
import { 
  UsersIcon, Layers, BookOpen, Activity as ActivityIcon, 
  PieChart as PieChartIcon, Calendar, Download, Printer, BarChart, FileText, TrendingUp
} from 'lucide-react';
import { AppState } from '../types';

interface ReportsProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Reports: React.FC<ReportsProps> = ({ state, setState }) => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 p-12 h-full flex flex-col justify-center">
          <h1 className="text-6xl font-black text-white mb-4 tracking-tight">Reports & Analytics</h1>
          <p className="text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
            Generate comprehensive reports and analyze performance metrics across all learning activities.
          </p>
        </div>
      </div>

      {/* Report Type Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { id: 'user', title: 'User Performance', icon: UsersIcon, color: 'bg-blue-50 text-blue-600', bgColor: 'bg-blue-500', description: 'Individual user progress and activity reports' },
          { id: 'batch', title: 'Batch Progress', icon: Layers, color: 'bg-green-50 text-green-600', bgColor: 'bg-green-500', description: 'Training batch completion and timeline reports' },
          { id: 'assessment', title: 'Assessment Analytics', icon: BookOpen, color: 'bg-purple-50 text-purple-600', bgColor: 'bg-purple-500', description: 'Question bank performance and response analysis' },
          { id: 'activity', title: 'Activity Reports', icon: ActivityIcon, color: 'bg-orange-50 text-orange-600', bgColor: 'bg-orange-500', description: 'Practice session and engagement metrics' }
        ].map(type => (
          <div 
            key={type.id} 
            onClick={() => setState(p => ({ ...p, reports: { ...p.reports, selectedType: type.id } }))}
            className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer ${state.reports.selectedType === type.id ? 'border-teal-500 bg-teal-50' : 'hover:border-gray-300'}`}
          >
             <div className="flex items-center justify-between mb-4">
               <div className={`w-12 h-12 ${type.color} rounded-xl flex items-center justify-center`}>
                 <type.icon size={24} />
               </div>
               <span className={`text-sm font-semibold px-3 py-1 rounded-full ${state.reports.selectedType === type.id ? 'text-teal-600 bg-teal-100' : 'text-gray-600 bg-gray-100'}`}>
                 Report
               </span>
             </div>
             <div>
               <h3 className="text-lg font-bold text-gray-900 mb-2">{type.title}</h3>
               <p className="text-sm font-medium text-gray-500 mb-4">{type.description}</p>
               <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-teal-500 hover:text-white transition-all">
                 Generate Report
               </button>
             </div>
          </div>
        ))}
      </div>

      {/* Report Content Section */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
         {!state.reports.selectedType ? (
           <div className="flex flex-col items-center justify-center text-center space-y-6 py-20">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center">
                <FileText size={40} className="text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Select Report Type</h3>
              <p className="text-gray-500 max-w-md">Choose a report type above to generate detailed analytics and insights for your learning management system.</p>
           </div>
         ) : (
           <div className="w-full h-full flex flex-col">
              <div className="flex justify-between items-center mb-8">
                 <div className="flex items-center space-x-4">
                    <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200 flex items-center space-x-3">
                       <Calendar size={18} className="text-gray-400" />
                       <input type="date" className="bg-transparent border-none outline-none text-sm font-medium" />
                    </div>
                    <select className="bg-gray-50 p-3 rounded-2xl border border-gray-200 text-sm font-medium outline-none">
                       <option>All Batches</option>
                       <option>December Batch</option>
                       <option>KT Batch</option>
                    </select>
                    <select className="bg-gray-50 p-3 rounded-2xl border border-gray-200 text-sm font-medium outline-none">
                       <option>All Users</option>
                       <option>Active Users</option>
                       <option>Inactive Users</option>
                    </select>
                 </div>
                 <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl hover:bg-gray-100 transition-colors">
                      <Download size={18} className="text-gray-600"/>
                      <span className="text-sm font-medium text-gray-700">Export</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl hover:bg-gray-100 transition-colors">
                      <Printer size={18} className="text-gray-600"/>
                      <span className="text-sm font-medium text-gray-700">Print</span>
                    </button>
                 </div>
              </div>
              
              <div className="flex-1 flex flex-col">
                 {/* Report Preview */}
                 <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 mb-6">
                   <div className="flex items-center space-x-3 mb-6">
                     <TrendingUp size={24} className="text-teal-500" />
                     <h4 className="text-xl font-bold text-gray-900">
                       {state.reports.selectedType === 'user' && 'User Performance Report'}
                       {state.reports.selectedType === 'batch' && 'Batch Progress Report'}
                       {state.reports.selectedType === 'assessment' && 'Assessment Analytics Report'}
                       {state.reports.selectedType === 'activity' && 'Activity Summary Report'}
                     </h4>
                   </div>
                   
                   {/* Sample Report Content */}
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                     <div className="bg-blue-50 p-4 rounded-xl text-center">
                       <div className="text-2xl font-bold text-blue-600 mb-1">
                         {state.reports.selectedType === 'user' && '1,250'}
                         {state.reports.selectedType === 'batch' && '2'}
                         {state.reports.selectedType === 'assessment' && '4'}
                         {state.reports.selectedType === 'activity' && '156'}
                       </div>
                       <div className="text-sm text-blue-600">
                         {state.reports.selectedType === 'user' && 'Total Users'}
                         {state.reports.selectedType === 'batch' && 'Active Batches'}
                         {state.reports.selectedType === 'assessment' && 'Assessments'}
                         {state.reports.selectedType === 'activity' && 'Sessions'}
                       </div>
                     </div>
                     <div className="bg-green-50 p-4 rounded-xl text-center">
                       <div className="text-2xl font-bold text-green-600 mb-1">
                         {state.reports.selectedType === 'user' && '87%'}
                         {state.reports.selectedType === 'batch' && '78%'}
                         {state.reports.selectedType === 'assessment' && '92%'}
                         {state.reports.selectedType === 'activity' && '64%'}
                       </div>
                       <div className="text-sm text-green-600">
                         {state.reports.selectedType === 'user' && 'Completion Rate'}
                         {state.reports.selectedType === 'batch' && 'Progress'}
                         {state.reports.selectedType === 'assessment' && 'Success Rate'}
                         {state.reports.selectedType === 'activity' && 'Engagement'}
                       </div>
                     </div>
                     <div className="bg-orange-50 p-4 rounded-xl text-center">
                       <div className="text-2xl font-bold text-orange-600 mb-1">
                         {state.reports.selectedType === 'user' && '+12%'}
                         {state.reports.selectedType === 'batch' && '+8%'}
                         {state.reports.selectedType === 'assessment' && '+15%'}
                         {state.reports.selectedType === 'activity' && '+23%'}
                       </div>
                       <div className="text-sm text-orange-600">Growth</div>
                     </div>
                   </div>
                   
                   {/* Chart Placeholder */}
                   <div className="w-full h-48 bg-white rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200">
                     <div className="text-center">
                       <BarChart size={48} className="text-gray-400 mx-auto mb-3" />
                       <p className="text-gray-500 font-medium">Report visualization will appear here</p>
                       <p className="text-sm text-gray-400">Charts, graphs, and detailed analytics</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="flex justify-center">
                   <button className="px-8 py-3 bg-teal-500 text-white rounded-2xl font-semibold hover:bg-teal-600 transition-colors shadow-lg">
                     Generate Full Report
                   </button>
                 </div>
              </div>
           </div>
         )}
      </div>
    </div>
  );
};

export default Reports;