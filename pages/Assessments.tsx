import React from 'react';
import { 
  Search, Filter, Calendar, BookOpen, Users, FileText, MoreHorizontal, ArrowLeft
} from 'lucide-react';
import { AppState } from '../types';

interface AssessmentsProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Assessments: React.FC<AssessmentsProps> = ({ state, setState }) => {
  const assessments = [
    {
      id: 'Professional_QB4',
      phase: 'XV',
      category: 'CV',
      type: 'V',
      deadline: 'January 27, 2025 at 12:00 AM',
      status: 'Ready',
      assignmentProgress: 100,
      totalQuestions: 3,
      assignees: 1,
      responses: 1,
      processingStatus: 'PROCESSED',
      dateCreated: 'Jan 07, 2025',
      createdBy: 'Questions'
    },
    {
      id: 'Professional_QB3',
      phase: 'Multiple Choice',
      category: 'CV',
      type: 'V',
      deadline: 'January 27, 2025',
      status: 'Ready',
      assignmentProgress: 100,
      totalQuestions: 1,
      assignees: 1,
      responses: 3,
      processingStatus: 'PROCESSED',
      dateCreated: 'Jan 07, 2025',
      createdBy: 'Questions'
    },
    {
      id: 'Professional_QB2',
      phase: 'Multiple Choice',
      category: 'CV',
      type: 'V',
      deadline: 'January 27, 2025',
      status: 'Ready',
      assignmentProgress: 100,
      totalQuestions: 1,
      assignees: 1,
      responses: 3,
      processingStatus: 'PROCESSED',
      dateCreated: 'Jan 07, 2025',
      createdBy: 'Questions'
    },
    {
      id: 'Professional_QB',
      phase: 'Multiple Choice',
      category: 'CV',
      type: 'V',
      deadline: 'January 27, 2025',
      status: 'Ready',
      assignmentProgress: 100,
      totalQuestions: 1,
      assignees: 1,
      responses: 3,
      processingStatus: 'PROCESSED',
      dateCreated: 'Jan 07, 2025',
      createdBy: 'Questions'
    }
  ];

  const selectedAssessment = assessments[0]; // Default to first assessment

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-br from-indigo-400 via-indigo-500 to-indigo-600 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 p-12 h-full flex flex-col justify-center">
          <h1 className="text-6xl font-black text-white mb-4 tracking-tight">Assessments</h1>
          <p className="text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
            Manage assessments, track responses, and analyze performance across all question banks and batches.
          </p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Assessments', value: assessments.length, icon: BookOpen, color: 'bg-indigo-50 text-indigo-600' },
          { label: 'Ready Status', value: assessments.filter(a => a.status === 'Ready').length, icon: FileText, color: 'bg-green-50 text-green-600' },
          { label: 'Total Questions', value: assessments.reduce((sum, a) => sum + a.totalQuestions, 0), icon: FileText, color: 'bg-purple-50 text-purple-600' },
          { label: 'Total Responses', value: assessments.reduce((sum, a) => sum + a.responses, 0), icon: Users, color: 'bg-orange-50 text-orange-600' }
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
        {/* Assessments List - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Assessment Management</h3>
              <p className="text-sm text-gray-500">Manage and monitor all assessments</p>
            </div>
            <button className="bg-teal-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-600 transition-colors">
              Create Assessment
            </button>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <select className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option>All Phases</option>
              <option>XV</option>
              <option>Multiple Choice</option>
            </select>
            <select className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option>All Batches</option>
              <option>B1</option>
              <option>KT</option>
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
              placeholder="Search by name, phase, category..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          {/* Assessments List */}
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {assessments.map((assessment) => (
              <div key={assessment.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <BookOpen size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-1">{assessment.id}</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                        <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">{assessment.phase}</span>
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">{assessment.category}</span>
                        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">{assessment.type}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} />
                          <span>{assessment.dateCreated}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FileText size={16} />
                          <span>{assessment.totalQuestions} Questions</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users size={16} />
                          <span>{assessment.assignees} Assignees</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {assessment.status}
                  </span>
                </div>
                
                {/* Assignment Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Assignment Progress</span>
                    <span>{assessment.assignmentProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${assessment.assignmentProgress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Deadline: {assessment.deadline}</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                    {assessment.processingStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment Details Sidebar */}
        <div className="space-y-6">
          {/* Selected Assessment Card */}
          <div className="bg-blue-500 text-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <button className="text-white hover:text-blue-200 transition-colors">
                <ArrowLeft size={20} />
              </button>
              <h4 className="text-lg font-bold">{selectedAssessment.id}</h4>
            </div>
            
            {/* Assessment Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">{selectedAssessment.totalQuestions}</div>
                <div className="text-xs text-blue-200">Questions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">{selectedAssessment.assignees}</div>
                <div className="text-xs text-blue-200">Assignees</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">{selectedAssessment.responses}</div>
                <div className="text-xs text-blue-200">Responses</div>
              </div>
            </div>
            
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>{selectedAssessment.assignmentProgress}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: `${selectedAssessment.assignmentProgress}%` }}></div>
              </div>
            </div>
          </div>

          {/* Key Information */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h4 className="font-bold text-gray-900 mb-4">Assessment Details</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Phase</span>
                <span className="bg-gray-100 px-2 py-1 rounded text-sm font-medium">{selectedAssessment.phase}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Category</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">{selectedAssessment.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Type</span>
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-sm font-medium">{selectedAssessment.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                  {selectedAssessment.processingStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h4 className="font-bold text-gray-900 mb-4">Timeline</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-gray-900">Created</div>
                  <div className="text-sm text-gray-500">{selectedAssessment.dateCreated}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-gray-900">Deadline</div>
                  <div className="text-sm text-gray-500">{selectedAssessment.deadline}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assessments;