
import React, { useState, useCallback } from 'react';
import { AppState, UserRole, User, Batch, QuestionBank, Assignment, AssignmentResult, Activity } from './types';

// Import page components
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Batches from './pages/Batches';
import Assessments from './pages/Assessments';
import Activities from './pages/Activities';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

// Import shared components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginScreen from './components/LoginScreen';
import LoadingScreens from './components/LoadingScreens';

// Import modals
import UserCreateModal from './components/modals/UserCreateModal';
import BatchCreateModal from './components/modals/BatchCreateModal';
import QuestionBankCreateModal from './components/modals/QuestionBankCreateModal';
import AssignmentResultsModal from './components/modals/AssignmentResultsModal';

// --- MOCK DATA ---
const INITIAL_USERS: User[] = [
  { 
    id: '1', 
    name: 'Nishwanth DK', 
    email: 'Nish@meta-arc.io', 
    phone: '+91 98765-43210', 
    role: UserRole.HR_ADMIN, 
    gender: 'Male', 
    dob: '1990-05-15', 
    joinDate: '2023-01-15', 
    avatar: 'https://picsum.photos/seed/arjun/100', 
    status: 'active', 
    timers: [{ type: 'Aether', duration: 25, lastUpdated: '2024-03-20' }],
    location: { country: 'India', region: 'Mumbai', coordinates: { lat: 19.0760, lng: 72.8777 } },
    lastLogin: '2024-03-20T10:30:00Z',
    accountCreated: '2023-01-15T09:00:00Z',
    lastUpdated: '2024-03-20T10:30:00Z'
  },
  { 
    id: '2', 
    name: 'Priya Patel', 
    email: 'priya@meta-arc.io', 
    phone: '+91 87654-32109', 
    role: UserRole.SME, 
    gender: 'Female', 
    dob: '1988-11-22', 
    joinDate: '2023-02-10', 
    avatar: 'https://picsum.photos/seed/priya/100', 
    status: 'active', 
    timers: [],
    location: { country: 'India', region: 'Delhi', coordinates: { lat: 28.7041, lng: 77.1025 } },
    lastLogin: '2024-03-19T15:45:00Z',
    accountCreated: '2023-02-10T14:20:00Z',
    lastUpdated: '2024-03-19T15:45:00Z'
  },
  { 
    id: '3', 
    name: 'Rajesh Kumar', 
    email: 'rajesh@meta-arc.io', 
    phone: '+91 76543-21098', 
    role: UserRole.PARTICIPANT, 
    gender: 'Male', 
    dob: '1995-03-05', 
    joinDate: '2023-03-05', 
    avatar: 'https://picsum.photos/seed/rajesh/100', 
    status: 'active', 
    timers: [],
    location: { country: 'India', region: 'Bangalore', coordinates: { lat: 12.9716, lng: 77.5946 } },
    lastLogin: '2024-03-20T08:15:00Z',
    accountCreated: '2023-03-05T11:30:00Z',
    lastUpdated: '2024-03-20T08:15:00Z'
  },
  { 
    id: '4', 
    name: 'Sneha Reddy', 
    email: 'sneha@meta-arc.io', 
    phone: '+91 65432-10987', 
    role: UserRole.PARTICIPANT, 
    gender: 'Female', 
    dob: '1993-04-12', 
    joinDate: '2023-04-12', 
    avatar: 'https://picsum.photos/seed/sneha/100', 
    status: 'active', 
    timers: [],
    location: { country: 'India', region: 'Chennai', coordinates: { lat: 13.0827, lng: 80.2707 } },
    lastLogin: '2024-03-18T16:20:00Z',
    accountCreated: '2023-04-12T10:45:00Z',
    lastUpdated: '2024-03-18T16:20:00Z'
  },
];

const INITIAL_BATCHES: Batch[] = [
  { 
    id: 'b1', 
    name: 'Engineering Core Alpha', 
    startDate: '2024-01-01', 
    endDate: '2024-03-31',
    totalDays: 90, 
    participantIds: ['3', '4'], 
    smeIds: ['2'], 
    progress: 65, 
    status: 'active',
    description: 'Core engineering principles and practices for new hires'
  },
  { 
    id: 'b2', 
    name: 'Systems Architecture Beta', 
    startDate: '2024-05-15', 
    endDate: '2024-09-15',
    totalDays: 120, 
    participantIds: [], 
    smeIds: [], 
    progress: 0, 
    status: 'upcoming',
    description: 'Advanced systems architecture and design patterns'
  },
];

const INITIAL_QUESTION_BANKS: QuestionBank[] = [
  { 
    id: 'q1', 
    name: 'System Logic V1', 
    phase: 'Core', 
    subCategory: 'Internal', 
    type: 'MCQ', 
    deadline: '2024-06-01', 
    totalQuestions: 45, 
    status: 'processed', 
    batchId: 'b1',
    difficulty: 'Medium',
    passingScore: 70,
    timeLimit: 60,
    createdBy: '2',
    createdDate: '2024-01-15T10:00:00Z'
  },
];

const RECENT_ACTIVITIES: Activity[] = [
  { 
    id: 'a1', 
    userId: '1', 
    userName: 'Arjun Sharma', 
    action: 'Created Batch: Architecture Beta', 
    timestamp: '2 hours ago',
    type: 'batch',
    details: 'New batch created for Q2 training program'
  },
  { 
    id: 'a2', 
    userId: '3', 
    userName: 'Rajesh Kumar', 
    action: 'Submitted Assessment: Logic V1', 
    timestamp: '4 hours ago',
    type: 'assessment',
    details: 'Scored 88% on first attempt'
  },
  { 
    id: 'a3', 
    userId: '2', 
    userName: 'Priya Patel', 
    action: 'Uploaded Question Bank: Core Phase 2', 
    timestamp: '5 hours ago',
    type: 'assessment',
    details: 'Added 50 new questions to the system'
  },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoadingScreens, setShowLoadingScreens] = useState(false);
  
  const [state, setState] = useState<AppState>({
    auth: { user: null, token: null, isAuthenticated: false, loading: false },
    dashboard: {
      stats: { 
        totalUsers: { count: 1250, change: 12 },
        activeBatches: { count: 45, change: 8 },
        totalQuestionBanks: { count: 120, change: -2 },
        totalSMEs: { count: 25, change: 5 },
        activities: { count: 8500, change: 18 }
      },
      activityTrend: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => ({ day, count: Math.floor(Math.random() * 200) + 100 })),
      recentActivities: RECENT_ACTIVITIES,
      userLocations: [
        { country: 'India', region: 'Mumbai', count: 125, coordinates: { lat: 19.0760, lng: 72.8777 } },
        { country: 'India', region: 'Delhi', count: 98, coordinates: { lat: 28.7041, lng: 77.1025 } },
        { country: 'India', region: 'Bangalore', count: 87, coordinates: { lat: 12.9716, lng: 77.5946 } },
        { country: 'India', region: 'Chennai', count: 65, coordinates: { lat: 13.0827, lng: 80.2707 } },
        { country: 'India', region: 'Hyderabad', count: 54, coordinates: { lat: 17.3850, lng: 78.4867 } },
        { country: 'India', region: 'Pune', count: 43, coordinates: { lat: 18.5204, lng: 73.8567 } }
      ],
      roleDistribution: [
        { name: 'Admin', value: 4, color: '#000' },
        { name: 'SME', value: 12, color: '#555' },
        { name: 'Participant', value: 34, color: '#d9ff66' },
      ],
      batchStatusDistribution: [
        { name: 'Active', value: 15, color: '#d9ff66' },
        { name: 'Completed', value: 20, color: '#000' },
        { name: 'Upcoming', value: 10, color: '#ccc' },
      ]
    },
    users: { 
      list: INITIAL_USERS, 
      selectedUser: INITIAL_USERS[0], 
      filters: { role: 'all', search: '', gender: 'all', joinDate: '', status: 'all', location: 'all' },
      sortBy: 'name',
      sortOrder: 'asc'
    },
    batches: { 
      list: INITIAL_BATCHES, 
      selectedBatch: null,
      filters: { status: 'all', search: '', dateRange: '', sme: 'all' }
    },
    assessments: { 
      questionBanks: INITIAL_QUESTION_BANKS, 
      assignments: [{ 
        id: 'as1', 
        questionBankId: 'q1', 
        batchId: 'b1', 
        startDate: '2024-01-10', 
        endDate: '2024-02-10', 
        status: 'in_progress', 
        completionRate: 45,
        maxAttempts: 3,
        instructions: 'Complete all questions within the time limit. You have 3 attempts.'
      }],
      results: {
        'as1': [
          { participantId: '3', participantName: 'Mike Johnson', score: 88, status: 'Submitted', submissionDate: '2024-01-25T14:30:00Z', attempts: 1, timeSpent: 45 },
          { participantId: '4', participantName: 'Elena Rodriguez', score: 0, status: 'In Progress', attempts: 0, timeSpent: 0 }
        ]
      },
      filters: { phase: 'all', type: 'all', status: 'all', search: '', batch: 'all' },
      activeTab: 'banks'
    },
    reports: {
      selectedType: null,
      generatedReports: [],
      filters: { dateRange: '', userId: '', batchId: '', qbId: '' }
    },
    settings: {
      profile: {
        notifications: true,
        theme: 'light',
        language: 'en'
      },
      system: {
        autoSave: true,
        sessionTimeout: 30
      }
    },
    ui: { 
      activeTab: 'dashboard', 
      notifications: [], 
      modal: { isOpen: false, type: null, data: null },
      loading: { users: false, batches: false, assessments: false, reports: false }
    }
  });

  const addNotification = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setState(prev => ({
      ...prev,
      ui: { ...prev.ui, notifications: [...prev.ui.notifications, { id, message, type }] }
    }));
    setTimeout(() => {
      setState(prev => ({ ...prev, ui: { ...prev.ui, notifications: prev.ui.notifications.filter(n => n.id !== id) } }));
    }, 4000);
  }, []);

  const handleLogin = (email: string, password: string) => {
    // Simple demo authentication
    if (email === 'demo@meta-arc.io' && password === 'demo123') {
      setIsAuthenticated(true);
      setShowLoadingScreens(true);
      
      // Update auth state
      setState(prev => ({
        ...prev,
        auth: {
          user: INITIAL_USERS[0],
          token: 'mock-token',
          isAuthenticated: true,
          loading: false
        }
      }));
    } else {
      addNotification('Invalid credentials. Use demo@meta-arc.io / demo123', 'error');
    }
  };

  const handleLoadingComplete = () => {
    setShowLoadingScreens(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowLoadingScreens(false);
    setState(prev => ({
      ...prev,
      auth: {
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false
      },
      ui: {
        ...prev.ui,
        activeTab: 'dashboard'
      }
    }));
  };

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Show loading screens after login
  if (showLoadingScreens) {
    return <LoadingScreens onComplete={handleLoadingComplete} />;
  }

  // Main application
  return (
    <div className="relative h-screen flex p-6 lg:p-8">
      {/* Floating Sidebar */}
      <Sidebar state={state} setState={setState} />

      {/* Main Container Wrapper */}
      <div className="flex-1 flex flex-col space-y-6 relative overflow-hidden">
        {/* Floating Top Navigation Header */}
        <Header state={state} setState={setState} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar">
             {state.ui.activeTab === 'dashboard' && <Dashboard state={state} />}
             {state.ui.activeTab === 'users' && <Users state={state} setState={setState} />}
             {state.ui.activeTab === 'batches' && <Batches state={state} setState={setState} />}
             {state.ui.activeTab === 'assessments' && <Assessments state={state} setState={setState} />}
             {state.ui.activeTab === 'activities' && <Activities state={state} setState={setState} />}
             {state.ui.activeTab === 'reports' && <Reports state={state} setState={setState} />}
             {state.ui.activeTab === 'settings' && <Settings state={state} onLogout={handleLogout} />}
        </main>
      </div>

      {/* MODALS */}
      <UserCreateModal 
        isOpen={state.ui.modal.isOpen && state.ui.modal.type === 'user_create'} 
        onClose={() => setState(p => ({ ...p, ui: { ...p.ui, modal: { ...p.ui.modal, isOpen: false }}}))} 
        onSubmit={() => addNotification('Node enrolled successfully.', 'success')}
      />

      <BatchCreateModal 
        isOpen={state.ui.modal.isOpen && state.ui.modal.type === 'batch_create'} 
        onClose={() => setState(p => ({ ...p, ui: { ...p.ui, modal: { ...p.ui.modal, isOpen: false }}}))} 
        onSubmit={() => addNotification('Cluster flow created.', 'success')}
        users={INITIAL_USERS}
      />

      <QuestionBankCreateModal 
        isOpen={state.ui.modal.isOpen && state.ui.modal.type === 'qb_create'} 
        onClose={() => setState(p => ({ ...p, ui: { ...p.ui, modal: { ...p.ui.modal, isOpen: false }}}))} 
        onSubmit={() => addNotification('Vault repository initialized.', 'success')}
      />

      <AssignmentResultsModal 
        isOpen={state.ui.modal.isOpen && state.ui.modal.type === 'assignment_results'} 
        onClose={() => setState(p => ({ ...p, ui: { ...p.ui, modal: { ...p.ui.modal, isOpen: false }}}))} 
        assignment={state.ui.modal.data as Assignment}
        results={state.assessments.results['as1'] || []}
      />
    </div>
  );
};

export default App;
