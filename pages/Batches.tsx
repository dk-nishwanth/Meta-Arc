import React from 'react';
import { 
  Search, Calendar, Users, MoreHorizontal, Edit2, Layers
} from 'lucide-react';
import { AppState } from '../types';

interface BatchesProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Batches: React.FC<BatchesProps> = ({ state, setState }) => {
  const batches = [
    {
      id: 'B1',
      name: 'December batch',
      dateRange: 'Dec 11 - Jan 02',
      participants: 2,
      smes: 4,
      status: 'Active',
      progress: 78,
      duration: '30 days',
      createdBy: 'Prasanth M',
      timeline: {
        startDate: 'Dec 11, 2025',
        endDate: 'Jan 02, 2026'
      },
      subjectMatterExperts: 6
    },
    {
      id: 'KT',
      name: 'KT batch',
      dateRange: 'Dec 04 - Jan 02',
      participants: 4,
      smes: 3,
      status: 'Upcoming',
      progress: 45,
      duration: '29 days',
      createdBy: 'Admin',
      timeline: {
        startDate: 'Dec 04, 2025', 
        endDate: 'Jan 02, 2026'
      },
      subjectMatterExperts: 3
    }
  ];

  const selectedBatch = batches[0]; // Default to first batch

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 p-12 h-full flex flex-col justify-center">
          <h1 className="text-6xl font-black text-white mb-4 tracking-tight">Batches</h1>
          <p className="text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
            Manage training batches, track progress, and monitor participant engagement across all programs.
          </p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Batches', value: batches.length, icon: Layers, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Active Batches', value: batches.filter(b => b.status === 'Active').length, icon: Layers, color: 'bg-green-50 text-green-600' },
          { label: 'Total Participants', value: batches.reduce((sum, b) => sum + b.participants, 0), icon: Users, color: 'bg-blue-50 text-blue-600' },
          { label: 'Total SMEs', value: batches.reduce((sum, b) => sum + b.smes, 0), icon: Users, color: 'bg-purple-50 text-purple-600' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon size={24} />
              </div>
              <span className="text-sm font-semibold px-3 py-1 rounded-full text-green-600 bg-green-50">
                Active
              </span>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Batches List - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Batch Management</h3>
              <p className="text-sm text-gray-500">Monitor and manage all training batches</p>
            </div>
            <button className="bg-teal-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-600 transition-colors">
              Create Batch
            </button>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <select className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option>All Status</option>
              <option>Active</option>
              <option>Upcoming</option>
              <option>Completed</option>
            </select>
            <select className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option>Any Duration</option>
              <option>30 days</option>
              <option>60 days</option>
              <option>90 days</option>
            </select>
            <input
              type="date"
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button className="bg-teal-500 text-white px-4 py-3 rounded-lg font-medium hover:bg-teal-600 transition-colors">
              Clear All
            </button>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search batches by name, description..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          {/* Batches List */}
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {batches.map((batch) => (
              <div key={batch.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="font-bold text-green-600">{batch.id}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-1">{batch.name}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} />
                          <span>{batch.dateRange}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users size={16} />
                          <span>{batch.participants} Participants</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    batch.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {batch.status}
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>{batch.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${batch.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}`}
                      style={{ width: `${batch.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Duration: {batch.duration}</span>
                  <span>Created by: {batch.createdBy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Batch Details Sidebar */}
        <div className="space-y-6">
          {/* Selected Batch Card */}
          <div className="bg-green-500 text-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-bold">{selectedBatch.id}</h4>
              <span className="bg-white/20 text-white px-3 py-1 rounded-lg text-sm font-medium">
                {selectedBatch.status}
              </span>
            </div>
            <h5 className="text-lg font-semibold mb-4">{selectedBatch.name}</h5>
            
            {/* Batch Progress */}
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex justify-between text-sm mb-2">
                <span>Batch Progress</span>
                <span>{selectedBatch.progress}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: `${selectedBatch.progress}%` }}></div>
              </div>
            </div>
          </div>

          {/* Key Information */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h4 className="font-bold text-gray-900 mb-4">Batch Overview</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{selectedBatch.participants}</div>
                <div className="text-sm text-blue-600">Participants</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">{selectedBatch.smes}</div>
                <div className="text-sm text-orange-600">SMEs</div>
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-center">
                <div className="text-lg font-bold text-green-600 mb-1">{selectedBatch.duration}</div>
                <div className="text-sm text-green-600">Duration</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl text-center">
                <div className="text-sm font-bold text-purple-600 mb-1">{selectedBatch.createdBy}</div>
                <div className="text-sm text-purple-600">Created By</div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h4 className="font-bold text-gray-900 mb-4">Timeline</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-gray-900">Start Date</div>
                  <div className="text-sm text-gray-500">{selectedBatch.timeline.startDate}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-gray-900">End Date</div>
                  <div className="text-sm text-gray-500">{selectedBatch.timeline.endDate}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Subject Matter Experts */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-gray-900">Subject Matter Experts</h4>
              <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-sm font-medium">
                {selectedBatch.subjectMatterExperts}
              </span>
            </div>
            <p className="text-sm text-gray-500">Expert instructors assigned to this batch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Batches;