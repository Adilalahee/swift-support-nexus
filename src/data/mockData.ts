import { Issue, User, Comment } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'John Admin', role: 'management', email: 'admin@company.com' },
  { id: '2', name: 'Adil Engineer', role: 'service_engineer', email: 'sarah@company.com' },
  { id: '3', name: 'Mike Developer', role: 'developer', email: 'mike@company.com' },
  { id: '4', name: 'Client ABC', role: 'client', email: 'client@abc.com' },
  { id: '5', name: 'Lisa Analyst', role: 'business_analyst', email: 'lisa@company.com' },
  { id: '6', name: 'Tom PM', role: 'project_manager', email: 'tom@company.com' },
  { id: '7', name: 'Anna QA', role: 'sqa', email: 'anna@company.com' },
];

const sampleComments: Comment[] = [
  {
    id: '1',
    author: 'Sarah Engineer',
    role: 'Service Engineer',
    message: 'Initial assessment completed. Issue confirmed and ready for analysis.',
    timestamp: '2025-01-20 10:30 AM',
    phase: 'Service Inquiry'
  },
  {
    id: '2',
    author: 'Lisa Analyst',
    role: 'Business Analyst',
    message: 'Requirements analyzed. This requires database schema modification.',
    timestamp: '2025-01-20 2:15 PM',
    phase: 'Business Analysis'
  }
];

export const mockIssues: Issue[] = [
  {
    id: '1',
    key: 'CSM-001',
    issueName: 'Login Authentication Issue',
    clientName: 'ABC Corporation',
    productName: 'CBS',
    moduleName: 'Accounts',
    priority: 'high',
    deadline: '2025-01-25',
    description: 'Users unable to login with correct credentials. Getting authentication error.',
    status: 'In Progress',
    currentPhase: 'Development',
    assignedTo: 'Mike Developer',
    createdDate: '2025-01-15',
    lastUpdated: '2025-01-20',
    comments: sampleComments,
    approvalStatus: 'pending'
  },
  {
    id: '2',
    key: 'CSM-002',
    issueName: 'Report Generation Slowness',
    clientName: 'XYZ Ltd',
    productName: 'ERP',
    moduleName: 'Sales',
    priority: 'medium',
    deadline: '2025-01-30',
    description: 'Sales reports taking too long to generate, affecting daily operations.',
    status: 'New',
    currentPhase: 'Service Inquiry',
    assignedTo: 'Sarah Engineer',
    createdDate: '2025-01-18',
    lastUpdated: '2025-01-18',
    comments: [],
    approvalStatus: 'pending'
  },
  {
    id: '3',
    key: 'CSM-003',
    issueName: 'Data Export Feature Request',
    clientName: 'DEF Industries',
    productName: 'HR&Payroll',
    moduleName: 'HR',
    priority: 'low',
    deadline: '2025-02-15',
    description: 'Need ability to export employee data to Excel format.',
    status: 'Resolved',
    currentPhase: 'Resolved',
    assignedTo: '',
    createdDate: '2025-01-10',
    lastUpdated: '2025-01-19',
    comments: [],
    approvalStatus: 'approved'
  }
];

export const mockClients = [
  'ABC Corporation',
  'XYZ Ltd',
  'DEF Industries',
  'GHI Solutions',
  'JKL Enterprises'
];