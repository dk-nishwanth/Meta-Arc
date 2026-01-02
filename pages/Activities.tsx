import React from 'react';
import { 
  Search, Filter, Calendar, Clock, MapPin, User, Play, MoreHorizontal
} from 'lucide-react';
import { AppState } from '../types';

interface ActivitiesProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Activities: React.FC<ActivitiesProps> = ({ state, setState }) => {
  const activities = [
    {
      id: 1,
      type: 'Practice Session',
      title: 'Started practice session',
      user: 'Unknown, Unknown',
      email: 'moreshkumar@gmail.in',
      description: 'Unknown - 2m 36s - 25 minute practice',
      date: 'Dec 24, 2025',
      time: '13:16',
      status: 'Practice Session',
      location: 'Unknown, Unknown',
      duration: '2m 36s'
    },
    {
      id: 2,
      type: 'Practice Session', 
      title: 'Started practice session',
      user: 'Karanpreet, India',
      email: 'prasanth@gmail.in',
      description: 'Meditation - 8m 36s - 25 minute practice',
      date: 'Dec 23, 2025',
      time: '14:22',
      status: 'Practice Session',
      location: 'Karanpreet, India',
      duration: '8m 36s'
    },
    {
      id: 3,
      type: 'Practice Session',
      title: 'Started practice session', 
      user: 'Whiteley, Manitoba',
      email: 'moreshkumar@gmail.in',
      description: 'Unknown - 9m 7s - 25 minute practice',
      date: 'Dec 20, 2025',
      time: '11:45',
      status: 'Practice Session',
      location: 'Whiteley, Manitoba',
      duration: '9m 7s'
    },
    {
      id: 4,
      type: 'Practice Session',
      title: 'Started practice session',
      user: 'Wayanad, India', 
      email: 'prasanth@gmail.in',
      description: 'Breathe - 6m 6s - 25 minute practice',
      date: 'Dec 19, 2025',
      time: '09:30',
      status: 'Practice Session',
      location: 'Wayanad, India',
      duration: '6m 6s'
    },
    {
      id: 5,
      type: 'Practice Session',
      title: 'Started practice session',
      user: 'Wayanad, India',
      email: 'prasanth@gmail.in', 
      description: 'Breathe - 7m 12s - 25 minute practice',
      date: 'Dec 18, 2025',
      time: '16:45',
      status: 'Practice Session',
      location: 'Wayanad, India',
      duration: '7m 12s'
    }
  ];

  const activityOverview = {
    duration: '2m 36s',
    recordings: '0/0',
    sessionType: '25 minute',
    date: 'Dec 24, 2025'
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-br from-green-400 via-green-500 to-green-600 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 p-12 h-full flex flex-col justify-center">
          <h1 className="text-6xl font-black text-white mb-4 tracking-tight">Activities</h1>
          <p className="text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
            Track all practice sessions, user activities, and engagement metrics across the platform.
          </p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Sessions', value: activities.length, icon: Play, color: 'bg-green-50 text-green-600' },
          { label: 'Active Users', value: new Set(activities.map(a => a.email)).size, icon: User, color: 'bg-blue-50 text-blue-600' },
          { label: 'Avg Duration', value: activityOverview.duration, icon: Clock, color: 'bg-purple-50 text-purple-600' },
          { label: 'Locations', value: new Set(activities.map(a => a.location)).size, icon: MapPin, color: 'bg-orange-50 text-orange-600' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon size={24} />
              </div>
              <span className="text-sm font-semibold px-3 py-1 rounded-full text-green-600 bg-green-50">
                Live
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
        {/* Activities List - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Recent Activities</h3>
              <p className="text-sm text-gray-500">Latest practice sessions and user activities</p>
            </div>
            <button className="bg-teal-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-600 transition-colors">
              Clear All
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by user, description, location..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
              <Calendar size={20} className="text-gray-500" />
              <span className="text-gray-700 font-medium">Filter Date</span>
            </button>
          </div>

          {/* Activities List */}
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {activities.map((activity) => (
              <div key={activity.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Play size={20} className="text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{activity.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{activity.user}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                        <User size={16} />
                        <span>{activity.email}</span>
                      </div>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2 text-sm text-gray-500 mb-1">
                      <Calendar size={16} />
                      <span>{activity.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                      <Clock size={16} />
                      <span>{activity.time}</span>
                    </div>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                      {activity.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Overview Sidebar */}
        <div className="space-y-6">
          {/* Current Session Card */}
          <div className="bg-green-500 text-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-bold">Latest Session</h4>
              <span className="bg-white/20 text-white px-3 py-1 rounded-lg text-sm font-medium">
                Live
              </span>
            </div>
            <p className="text-green-100 mb-2">moreshkumar@gmail.in</p>
            <p className="text-green-100 text-sm mb-4">Dec 24, 2025 • 13:16</p>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-sm font-medium">Duration: {activityOverview.duration}</p>
            </div>
          </div>

          {/* Activity Overview */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h4 className="font-bold text-gray-900 mb-4">Activity Overview</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{activityOverview.duration}</div>
                <div className="text-sm text-blue-600">Duration</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">{activityOverview.recordings}</div>
                <div className="text-sm text-purple-600">Recordings</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-xl text-center">
                <div className="text-lg font-bold text-yellow-600 mb-1">{activityOverview.sessionType}</div>
                <div className="text-sm text-yellow-600">Session Type</div>
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-center">
                <div className="text-sm font-bold text-green-600 mb-1">{activityOverview.date}</div>
                <div className="text-sm text-green-600">Date</div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h4 className="font-bold text-gray-900 mb-4">Location Tracking</h4>
            <div className="bg-red-50 p-4 rounded-xl">
              <div className="flex items-center space-x-2 mb-2">
                <MapPin size={16} className="text-red-500" />
                <span className="font-medium text-red-700">Unknown, Unknown</span>
              </div>
              <p className="text-sm text-red-600">Location data unavailable</p>
              <p className="text-xs text-red-500 mt-1">Coordinates: 0.0000, 0.0000</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activities;