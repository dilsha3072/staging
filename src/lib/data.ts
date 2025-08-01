import type { User, Lead, Deal, Task, Activity } from './types';

export const users: User[] = [
  { uid: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', team: 'Core', avatarUrl: `https://i.pravatar.cc/150?u=alice` },
  { uid: '2', name: 'Bob Williams', email: 'bob@example.com', role: 'sales', team: 'East', avatarUrl: `https://i.pravatar.cc/150?u=bob` },
  { uid: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'sales', team: 'West', avatarUrl: `https://i.pravatar.cc/150?u=charlie` },
  { uid: '4', name: 'Diana Prince', email: 'diana@example.com', role: 'support', team: 'Support', avatarUrl: `https://i.pravatar.cc/150?u=diana` },
];

export const leads: Lead[] = [
  { id: 'L001', full_name: 'John Smith', email: 'john.smith@acme.com', phone: '123-456-7890', source: 'Web', stage: 'new', company: 'Acme Inc.', assigned_to: users[1], created_at: new Date('2023-10-01'), updated_at: new Date('2023-10-01'), notes: 'Initial inquiry about pricing.', score: 0.75 },
  { id: 'L002', full_name: 'Maria Garcia', email: 'maria.g@globex.com', phone: '234-567-8901', source: 'Referral', stage: 'contacted', company: 'Globex Corp.', assigned_to: users[2], created_at: new Date('2023-10-02'), updated_at: new Date('2023-10-03'), notes: 'Followed up via email.' },
  { id: 'L003', full_name: 'David Lee', email: 'david.lee@stark.net', phone: '345-678-9012', source: 'Web', stage: 'qualified', company: 'Stark Industries', assigned_to: users[1], created_at: new Date('2023-09-28'), updated_at: new Date('2023-10-04'), notes: 'Scheduled a demo for next week.', score: 0.9 },
  { id: 'L004', full_name: 'Sarah Chen', email: 'sarah.c@wayne.ent', phone: '456-789-0123', source: 'Trade Show', stage: 'lost', company: 'Wayne Enterprises', assigned_to: users[2], created_at: new Date('2023-09-15'), updated_at: new Date('2023-09-20'), notes: 'Went with a competitor.' },
  { id: 'L005', full_name: 'Peter Parker', email: 'p.parker@dailybugle.com', phone: '567-890-1234', source: 'Web', stage: 'won', company: 'Daily Bugle', assigned_to: users[1], created_at: new Date('2023-08-20'), updated_at: new Date('2023-09-10'), notes: 'Closed deal.' },
];

export const deals: Deal[] = [
  { id: 'D001', title: 'Acme Inc. - Website Redesign', amount: 50000, lead: leads[0], stage: 'New', assigned_to: users[1], created_at: new Date('2023-10-05'), updated_at: new Date('2023-10-05') },
  { id: 'D002', title: 'Globex Corp. - Cloud Migration', amount: 120000, lead: leads[1], stage: 'Demo', assigned_to: users[2], created_at: new Date('2023-10-06'), updated_at: new Date('2023-10-07') },
  { id: 'D003', title: 'Stark Industries - AI Integration', amount: 250000, lead: leads[2], stage: 'Proposal', assigned_to: users[1], created_at: new Date('2023-10-08'), updated_at: new Date('2023-10-09') },
  { id: 'D004', title: 'Daily Bugle - Subscription Platform', amount: 75000, lead: leads[4], stage: 'Won', assigned_to: users[1], created_at: new Date('2023-08-25'), updated_at: new Date('2023-09-10') },
  { id: 'D005', title: 'Wayne Enterprises - Security Audit', amount: 30000, lead: leads[3], stage: 'Lost', assigned_to: users[2], created_at: new Date('2023-09-18'), updated_at: new Date('2023-09-20') },
  { id: 'D006', title: 'New Deal on the block', amount: 10000, lead: leads[0], stage: 'New', assigned_to: users[2], created_at: new Date('2023-10-10'), updated_at: new Date('2023-10-10') },
];

export const tasks: Task[] = [
  { id: 'T001', title: 'Follow up with John Smith', due_date: new Date('2023-10-10'), status: 'pending', assigned_to: users[1], related_to: { type: 'lead', id: 'L001', title: 'John Smith' }, created_at: new Date('2023-10-05') },
  { id: 'T002', title: 'Prepare demo for Globex Corp.', due_date: new Date('2023-10-12'), status: 'pending', assigned_to: users[2], related_to: { type: 'deal', id: 'D002', title: 'Globex Corp. - Cloud Migration' }, created_at: new Date('2023-10-07') },
  { id: 'T003', title: 'Send proposal to Stark Industries', due_date: new Date('2023-10-09'), status: 'done', assigned_to: users[1], related_to: { type: 'deal', id: 'D003', title: 'Stark Industries - AI Integration' }, created_at: new Date('2023-10-08') },
];

export const activities: Activity[] = [
  { id: 'A001', user: users[1], action: 'created a new deal', target_type: 'deal', target_name: 'Stark Industries - AI Integration', timestamp: new Date('2023-10-08T10:00:00Z') },
  { id: 'A002', user: users[2], action: 'updated stage to "Contacted"', target_type: 'lead', target_name: 'Maria Garcia', timestamp: new Date('2023-10-07T14:30:00Z') },
  { id: 'A003', user: users[1], action: 'logged a call for', target_type: 'lead', target_name: 'John Smith', timestamp: new Date('2023-10-06T11:00:00Z') },
  { id: 'A004', user: users[0], action: 'created a new task', target_type: 'task', target_name: 'Prepare Q4 report', timestamp: new Date('2023-10-05T09:00:00Z') },
];
