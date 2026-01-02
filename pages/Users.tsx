import React from 'react';
import { 
  Search, Edit2, Trash2, Navigation, Phone, User as UserIcon, 
  Calendar, Timer, FileText, RotateCcw, Users as UsersIcon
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
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 p-12 h-full flex flex-col justify-center">
          <h1 className="text-6xl font-black text-white mb-4 tracking-tight">User Management</h1>
          <p className="text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
            Comprehensive user registry with detailed profiles, activity tracking, and batch management capabilities.
          </p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: filteredUsers.length, icon: UsersIcon, color: 'bg-blue-50 text-blue-600' },
          { label: 'Active Users', value: filteredUsers.filter(u => u.role !== 'Inactive').length, icon: UserIcon, color: 'bg-green-50 text-green-600' },
          { label: 'Participants', value: filteredUsers.filter(u => u.role === 'Participant').length, icon: UserIcon, color: 'bg-purple-50 text-purple-600' },
          { label: 'SMEs', value: filteredUsers.filter(u => u.role === 'SME').length, icon: UserIcon, color: 'bg-orange-50 text-orange-600' }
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
        {/* User List - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">User Registry</h3>
              <p className="text-sm text-gray-500">Manage and monitor all system users</p>
            </div>
            <button 
              onClick={clearFilters}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <RotateCcw size={16}/>
              <span className="text-sm font-medium">Clear Filters</span>
            </button>
          </div>
          
          {/* Search and Filters */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent" 
                placeholder="Search users..." 
                value={state.users.filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>
            <select 
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
              value={state.users.filters.role}
              onChange={(e) => handleFilterChange('role', e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="HR Admin">Admin</option>
              <option value="SME">SME</option>
              <option value="Participant">Participant</option>
              <option value="Developer">Developer</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <select 
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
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
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
              value={state.users.filters.joinDate}
              onChange={(e) => handleFilterChange('joinDate', e.target.value)}
            />
          </div>

          {/* User List */}
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {filteredUsers.map(user => (
              <div 
                key={user.id} 
                onClick={() => setState(p => ({ ...p, users: { ...p.users, selectedUser: user } }))}
                className={`p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md ${selected?.id === user.id ? 'border-teal-200 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img src={user.avatar} className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-sm" alt={user.name} />
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">{user.name}</h4>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 bg-gray-100 text-xs font-medium rounded-full">
                      {user.role}
                    </span>
                    <div className="flex space-x-1">
                      <button className="p-2 bg-gray-50 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
                        <Edit2 size={14}/>
                      </button>
                      <button className="p-2 bg-gray-50 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                        <Trash2 size={14}/>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Details Panel */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {selected ? (
            <div className="space-y-6">
              {/* User Header */}
              <div className="text-center pb-6 border-b border-gray-100">
                <img src={selected.avatar} className="w-20 h-20 rounded-2xl mx-auto mb-4 border-4 border-white shadow-lg" alt={selected.name} />
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{selected.name}</h3>
                <p className="text-gray-500 mb-2">{selected.email}</p>
                <span className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">
                  {selected.role}
                </span>
              </div>

              {/* User Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl text-center">
                  <Phone size={18} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-xs font-medium text-gray-500 mb-1">Phone</p>
                  <p className="text-sm font-bold text-gray-900">{selected.phone}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl text-center">
                  <UserIcon size={18} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-xs font-medium text-gray-500 mb-1">Gender</p>
                  <p className="text-sm font-bold text-gray-900">{selected.gender}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl text-center">
                  <Calendar size={18} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-xs font-medium text-gray-500 mb-1">Date of Birth</p>
                  <p className="text-sm font-bold text-gray-900">{selected.dob}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl text-center">
                  <Calendar size={18} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-xs font-medium text-gray-500 mb-1">Join Date</p>
                  <p className="text-sm font-bold text-gray-900">{selected.joinDate}</p>
                </div>
              </div>

              {/* Active Batches */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">Active Batches</h4>
                <div className="space-y-3">
                  {state.batches.list.map(batch => (
                    <div key={batch.id} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex justify-between items-center mb-2">
                        <p className="font-bold text-gray-900">{batch.name}</p>
                        <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-800 rounded-full">
                          {batch.status}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="h-2 bg-teal-500 rounded-full" style={{ width: `${batch.progress}%` }}></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{batch.progress}% Complete</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-4 border-t border-gray-100">
                <div className="flex space-x-3">
                  <button className="flex-1 px-4 py-2 bg-teal-500 text-white rounded-lg font-medium hover:bg-teal-600 transition-colors">
                    Edit Profile
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                    <Timer size={18}/>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-20">
              <Navigation size={60} className="text-gray-300 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Select a User</h3>
              <p className="text-gray-500 max-w-xs">Choose a user from the list to view their detailed profile and activity information.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Users;