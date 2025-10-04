export interface Issue {
  id: string;
  key: string;
  issueName: string;
  clientName: string;
  productName: string;
  moduleName: string;
  priority: 'high' | 'medium' | 'low';
  deadline: string;
  description: string;
  screenshot?: string;
  status: string;
  currentPhase: string;
  assignedTo?: string;
  createdDate: string;
  lastUpdated: string;
  comments: Comment[];
  approvalStatus?: 'pending' | 'approved' | 'rejected';
}

export interface Comment {
  id: string;
  author: string;
  role: string;
  message: string;
  timestamp: string;
  phase: string;
}

export interface User {
  id: string;
  name: string;
  role: 'client' | 'service_engineer' | 'business_analyst' | 'project_manager' | 'developer' | 'sqa' | 'uat_tester' | 'implementer' | 'management';
  email: string;
}

export const WORKFLOW_PHASES = [
  'Service Inquiry',
  'Business Analysis',
  'Project Management',
  'Development',
  'SQA Testing',
  'UAT Testing',
  'Implementation',
  'Change Request',
  'Resolved'
];

export const PRODUCTS = ['CBS', 'NBFI', 'ERP', 'HR&Payroll'];
export const MODULES = ['Accounts', 'HR', 'Purchase', 'Sales', 'Material Management'];