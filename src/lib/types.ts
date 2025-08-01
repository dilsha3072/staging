export type User = {
  uid: string;
  name: string;
  email: string;
  role: 'admin' | 'sales' | 'support';
  team: string;
  avatarUrl: string;
};

export type Lead = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  source: string;
  stage: 'new' | 'contacted' | 'qualified' | 'lost' | 'won';
  company: string;
  assigned_to: User;
  created_at: Date;
  updated_at: Date;
  notes: string;
  score?: number;
};

export type Deal = {
  id: string;
  title: string;
  amount: number;
  lead: Lead;
  stage: 'New' | 'Demo' | 'Proposal' | 'Won' | 'Lost';
  assigned_to: User;
  created_at: Date;
  updated_at: Date;
};

export type Task = {
  id: string;
  title: string;
  due_date: Date;
  status: 'pending' | 'done';
  assigned_to: User;
  related_to: {
    type: 'lead' | 'deal';
    id: string;
    title: string;
  };
  created_at: Date;
};

export type Activity = {
  id: string;
  user: User;
  action: string;
  target_type: 'lead' | 'deal' | 'contact' | 'task';
  target_name: string;
  timestamp: Date;
};

export type ScoreLeadInput = {
  fullName: string;
  email: string;
  phone: string;
  source: string;
  company: string;
  notes: string;
};

export type ScoreLeadOutput = {
  score: number;
  reason: string;
};
