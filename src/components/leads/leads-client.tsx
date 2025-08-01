'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Lead } from '@/lib/types';
import { format } from 'date-fns';
import { AddLeadDialog } from './add-lead-dialog';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';
import { users } from '@/lib/data';

interface LeadsClientProps {
  leads: Lead[];
}

export function LeadsClient({ leads: initialLeads }: LeadsClientProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddLead = (leadData: { fullName: string; email: string }) => {
    const newLead: Lead = {
      id: `L${Date.now()}`,
      full_name: leadData.fullName,
      email: leadData.email,
      phone: '',
      company: 'N/A',
      source: 'Manual',
      stage: 'new',
      assigned_to: users[0], // Placeholder user
      created_at: new Date(),
      updated_at: new Date(),
      notes: '',
    };
    setLeads(prevLeads => [newLead, ...prevLeads]);
  };

  const filteredLeads = leads.filter(
    (lead) =>
      lead.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStageBadgeClass = (stage: Lead['stage']) => {
    switch (stage) {
      case 'new': return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800';
      case 'contacted': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800';
      case 'qualified': return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/50 dark:text-purple-300 dark:border-purple-800';
      case 'won': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800';
      case 'lost': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800';
      default: return '';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name, email, or company..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <AddLeadDialog onAddLead={handleAddLead} />
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Lead</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Date Added</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeads.map((lead) => (
              <TableRow key={lead.id} className="hover:bg-muted/50 cursor-pointer">
                <TableCell>
                  <div className="font-medium">{lead.full_name}</div>
                  <div className="text-sm text-muted-foreground">{lead.email}</div>
                </TableCell>
                <TableCell>{lead.company}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("capitalize", getStageBadgeClass(lead.stage))}>
                    {lead.stage}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={lead.assigned_to.avatarUrl} />
                      <AvatarFallback>{lead.assigned_to.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{lead.assigned_to.name}</span>
                  </div>
                </TableCell>
                <TableCell>{format(lead.created_at, 'PP')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
