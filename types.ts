export enum UserRole {
  HR_ADMIN = 'HR Admin',
  SCHEDULER = 'Scheduler',
  SME = 'SME',
  DEVELOPER = 'Developer',
  PARTICIPANT = 'Participant'
}

export type TimerType = 'Aether' | 'Air' | 'Earth';

export interface PracticeTimer {
  type: TimerType;
  duration: number;
  lastUpdated: string;
}

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  action: string;
  timestamp: string;
  type: 'login' | 'assessment' | 'batch' | 'user_management' | 'system';
  details?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  joinDate: string;
  avatar: string;
  status: 'active' | 'inactive';
  timers: PracticeTimer[];
  location?: {
    country: string;
    region: string;
    coordinates: { lat: number; lng: number };
  };
  lastLogin?: string;
  accountCreated: string;
  lastUpdated: string;
}

export interface Batch {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  participantIds: string[];
  smeIds: string[];
  progress: number;
  status: 'upcoming' | 'active' | 'completed' | 'cancelled';
  description?: string;
}

export interface QuestionBank {
  id: string;
  name: string;
  phase: string;
  subCategory: string;
  type: 'MCQ' | 'Logic Flow' | 'Essay' | 'Practical';
  deadline: string;
  totalQuestions: number;
  status: 'draft' | 'processed' | 'active' | 'archived';
  batchId?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  passingScore?: number;
  timeLimit?: number;
  createdBy: string;
  createdDate: string;
}

export interface Assignment {
  id: string;
  questionBankId: string;
  batchId: string;
  startDate: string;
  endDate: string;
  status: 'assigned' | 'in_progress' | 'submitted' | 'evaluated' | 'expired';
  completionRate: number;
  maxAttempts: number;
  instructions?: string;
}

export interface AssignmentResult {
  participantId: string;
  participantName: string;
  score: number;
  status: 'Submitted' | 'In Progress' | 'Not Started' | 'Retake Requested';
  submissionDate?: string;
  attempts: number;
  timeSpent?: number;
  answers?: any[];
}

export interface Report {
  id: string;
  type: 'user_performance' | 'batch_progress' | 'assessment_analytics' | 'activity_report';
  title: string;
  generatedDate: string;
  filters: any;
  data: any;
}

export interface UserFilters {
  role: string;
  search: string;
  gender: string;
  joinDate: string;
  status: string;
  location: string;
}

export interface BatchFilters {
  status: string;
  search: string;
  dateRange: string;
  sme: string;
}

export interface AssessmentFilters {
  phase: string;
  type: string;
  status: string;
  search: string;
  batch: string;
}

export interface AppState {
  auth: {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
  };
  dashboard: {
    stats: {
      totalUsers: { count: number; change: number };
      activeBatches: { count: number; change: number };
      totalQuestionBanks: { count: number; change: number };
      totalSMEs: { count: number; change: number };
      activities: { count: number; change: number };
    };
    activityTrend: { day: string; count: number }[];
    recentActivities: Activity[];
    userLocations: Array<{ country: string; region: string; count: number; coordinates: { lat: number; lng: number } }>;
    roleDistribution: Array<{ name: string; value: number; color: string }>;
    batchStatusDistribution: Array<{ name: string; value: number; color: string }>;
  };
  users: {
    list: User[];
    selectedUser: User | null;
    filters: UserFilters;
    sortBy: 'name' | 'joinDate' | 'role';
    sortOrder: 'asc' | 'desc';
  };
  batches: {
    list: Batch[];
    selectedBatch: Batch | null;
    filters: BatchFilters;
  };
  assessments: {
    questionBanks: QuestionBank[];
    assignments: Assignment[];
    results: Record<string, AssignmentResult[]>;
    filters: AssessmentFilters;
    activeTab: 'banks' | 'assignments';
  };
  reports: {
    selectedType: string | null;
    generatedReports: Report[];
    filters: {
      dateRange: string;
      userId: string;
      batchId: string;
      qbId: string;
    };
  };
  settings: {
    profile: {
      notifications: boolean;
      theme: 'light' | 'dark' | 'auto';
      language: string;
    };
    system: {
      autoSave: boolean;
      sessionTimeout: number;
    };
  };
  ui: {
    activeTab: 'dashboard' | 'users' | 'batches' | 'assessments' | 'activities' | 'reports' | 'settings';
    notifications: { id: string; type: 'success' | 'error' | 'info'; message: string }[];
    modal: {
      isOpen: boolean;
      type: 'user_create' | 'user_edit' | 'user_detail' | 'batch_create' | 'batch_edit' | 'qb_create' | 'qb_edit' | 'assignment_create' | 'assignment_results' | 'change_password' | 'profile_settings' | null;
      data: any;
    };
    loading: {
      users: boolean;
      batches: boolean;
      assessments: boolean;
      reports: boolean;
    };
  };
}