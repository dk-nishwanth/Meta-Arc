import React from 'react';
import { 
  User as UserIcon, Lock, Sliders, MessageSquare, FileUp, LogOut
} from 'lucide-react';
import { AppState } from '../types';

interface SettingsProps {
  state: AppState;
  onLogout: () => void;
}

const Settings: React.FC<SettingsProps> = ({ state, onLogout }) => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 p-12 h-full flex flex-col justify-center">
          <h1 className="text-6xl font-black text-white mb-4 tracking-tight">Settings</h1>
          <p className="text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
            Manage your profile, security preferences, and system configurations for optimal performance.
          </p>
        </div>
      </div>

      {/* Settings Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Profile Settings', icon: UserIcon, color: 'bg-blue-50 text-blue-600', active: true },
          { label: 'Security', icon: Lock, color: 'bg-red-50 text-red-600', active: false },
          { label: 'Preferences', icon: Sliders, color: 'bg-green-50 text-green-600', active: false },
          { label: 'Feedback', icon: MessageSquare, color: 'bg-purple-50 text-purple-600', active: false }
        ].map((setting, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${setting.color} rounded-xl flex items-center justify-center`}>
                <setting.icon size={24} />
              </div>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${setting.active ? 'text-teal-600 bg-teal-50' : 'text-gray-600 bg-gray-50'}`}>
                {setting.active ? 'Active' : 'Available'}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{setting.label}</h3>
              <p className="text-sm font-medium text-gray-500">Configure settings</p>
            </div>
          </div>
        ))}
      </div>
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Navigation - Takes 1 column */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Settings Menu</h3>
          <div className="space-y-3">
            {[
              { label: 'Profile Configuration', icon: UserIcon, active: true },
              { label: 'Security Protocols', icon: Lock, active: false },
              { label: 'System Preferences', icon: Sliders, active: false },
              { label: 'Feedback & Support', icon: MessageSquare, active: false }
            ].map((item, i) => (
              <button key={i} className={`w-full p-4 text-left rounded-xl font-medium text-sm transition-all flex items-center space-x-3 ${item.active ? 'bg-teal-500 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Profile Configuration</h4>
            <div className="space-y-6">
              <div className="flex items-center space-x-6 pb-6 border-b border-gray-100">
                <div className="relative group">
                  <img src={state.auth.user?.avatar} className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg" alt="Profile" />
                  <div className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <FileUp size={24} className="text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 mb-1">Update Profile Picture</p>
                  <p className="text-sm text-gray-500">Recommended: 400x400 PNG/JPG</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Full Name</label>
                  <input className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-teal-500" defaultValue={state.auth.user?.name} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <input className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-teal-500" defaultValue={state.auth.user?.email} />
                </div>
              </div>
              
              <button className="px-6 py-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition-colors shadow-lg">
                Update Profile
              </button>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Send Feedback</h4>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Feedback Type</label>
                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-teal-500">
                  <option>Feature Request</option>
                  <option>Bug Report</option>
                  <option>General Feedback</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea rows={4} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-teal-500 resize-none" placeholder="Share your thoughts..."></textarea>
              </div>
              <button className="px-6 py-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition-colors shadow-lg">
                Send Feedback
              </button>
            </div>
          </div>

          {/* Account Management */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Account Management</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <h5 className="text-lg font-bold text-gray-900 mb-1">Session Status</h5>
                  <p className="text-sm text-gray-500">Currently signed in as {state.auth.user?.name}</p>
                </div>
                <div className="flex items-center space-x-2 text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">Active</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-100">
                <div>
                  <h5 className="text-lg font-bold text-red-900 mb-1">Sign Out</h5>
                  <p className="text-sm text-red-600">End your current session and return to login</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-all shadow-lg"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;