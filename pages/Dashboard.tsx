import React, { useEffect } from 'react';
import { 
  UsersIcon, Layers, BookOpen, UserCheck, Activity as ActivityIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart as ReBarChart, Bar, XAxis, YAxis, Tooltip, Cell, 
  PieChart as RePieChart, Pie
} from 'recharts';
import { AppState } from '../types';

interface DashboardProps {
  state: AppState;
}

const Dashboard: React.FC<DashboardProps> = ({ state }) => {
  useEffect(() => {
    // Initialize Leaflet map
    const initMap = () => {
      // Check if Leaflet is loaded
      if (typeof window !== 'undefined' && (window as any).L) {
        const L = (window as any).L;
        
        // Remove existing map if it exists
        const existingMap = document.getElementById('india-map');
        if (existingMap) {
          existingMap.innerHTML = '';
        }
        
        // Create map centered on India
        const map = L.map('india-map', {
          zoomControl: false,
          scrollWheelZoom: false,
          doubleClickZoom: false,
          dragging: false,
          touchZoom: false,
          boxZoom: false,
          keyboard: false
        }).setView([20.5937, 78.9629], 5);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        // Add markers for each location
        state.dashboard.userLocations.forEach(location => {
          const marker = L.marker([location.coordinates.lat, location.coordinates.lng])
            .addTo(map)
            .bindPopup(`<b>${location.region}</b><br/>${location.count} users`);
          
          // Custom marker style
          marker.getElement()?.classList.add('custom-marker');
        });
      }
    };
    
    // Initialize map after a short delay to ensure DOM is ready
    const timer = setTimeout(initMap, 100);
    
    return () => {
      clearTimeout(timer);
    };
  }, [state.dashboard.userLocations]);
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-br from-teal-400 via-teal-500 to-teal-600 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 p-12 h-full flex flex-col justify-center">
          <h1 className="text-6xl font-black text-white mb-4 tracking-tight">Meta Arc</h1>
          <p className="text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
            Advanced learning management platform with comprehensive analytics, 
            user management, and assessment tracking capabilities.
          </p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', key: 'totalUsers', icon: UsersIcon, color: 'bg-blue-50 text-blue-600', bgColor: 'bg-blue-500' },
          { label: 'Active Batches', key: 'activeBatches', icon: Layers, color: 'bg-green-50 text-green-600', bgColor: 'bg-green-500' },
          { label: 'Question Banks', key: 'totalQuestionBanks', icon: BookOpen, color: 'bg-purple-50 text-purple-600', bgColor: 'bg-purple-500' },
          { label: 'Total SMEs', key: 'totalSMEs', icon: UserCheck, color: 'bg-orange-50 text-orange-600', bgColor: 'bg-orange-500' }
        ].map(stat => {
          const s = (state.dashboard.stats as any)[stat.key];
          return (
            <div key={stat.key} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon size={24} />
                </div>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${s.change >= 0 ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                  {s.change >= 0 ? '+' : ''}{s.change}%
                </span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{s.count.toLocaleString()}</h3>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Activity Overview</h3>
              <p className="text-sm text-gray-500">Weekly activity trends</p>
            </div>
            <select className="text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={state.dashboard.activityTrend} barCategoryGap="20%">
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fontWeight: 500, fill: '#6B7280' }} 
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    backgroundColor: 'white'
                  }} 
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {state.dashboard.activityTrend.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? '#10B981' : '#E5E7EB'} />
                  ))}
                </Bar>
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats Card */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="text-center">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-yellow-600">28</span>
            </div>
            <p className="text-sm text-gray-500 mb-2">Active sessions</p>
            <div className="flex justify-center space-x-1 mb-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full ${i < 7 ? 'bg-green-400' : 'bg-gray-200'}`}></div>
              ))}
            </div>
            <p className="text-lg font-bold text-gray-900">1,581 - 3,462</p>
            <p className="text-xs text-gray-500">One week trip</p>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Roles & Batch Status */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Distribution Analytics</h3>
          <div className="grid grid-cols-2 gap-8">
            {/* User Roles */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-4">User Roles</h4>
              <div className="space-y-3">
                {state.dashboard.roleDistribution.map(d => (
                  <div key={d.name} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3`} style={{ backgroundColor: d.color }}></div>
                      <span className="text-sm font-medium text-gray-600">{d.name}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Batch Status */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-4">Batch Status</h4>
              <div className="space-y-3">
                {state.dashboard.batchStatusDistribution.map(d => (
                  <div key={d.name} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3`} style={{ backgroundColor: d.color }}></div>
                      <span className="text-sm font-medium text-gray-600">{d.name}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Global Reach with Real Map */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Global Reach</h3>
              <p className="text-sm text-gray-500">User distribution across India</p>
            </div>
            <span className="text-sm font-medium text-gray-600 bg-gray-50 px-3 py-1 rounded-lg">
              {state.dashboard.userLocations.length} cities
            </span>
          </div>
          
          {/* Real Interactive Map */}
          <div className="relative h-64 bg-gray-50 rounded-xl overflow-hidden mb-4 border border-gray-200">
            <div id="india-map" className="w-full h-full">
              {/* Loading placeholder */}
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto mb-2"></div>
                  <p className="text-sm">Loading map...</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {state.dashboard.userLocations.slice(0, 4).map(location => (
              <div key={location.country + location.region} className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-600">{location.region}</span>
                <span className="font-bold text-gray-900">{location.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Recent Activity</h3>
            <p className="text-sm text-gray-500">Latest system activities and updates</p>
          </div>
          <button className="text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors">
            View all
          </button>
        </div>
        <div className="space-y-4">
          {state.dashboard.recentActivities.map(act => (
            <div key={act.id} className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                {act.userName[0]}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{act.userName}</p>
                <p className="text-sm text-gray-600">{act.action}</p>
              </div>
              <span className="text-xs text-gray-400 font-medium">{act.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;