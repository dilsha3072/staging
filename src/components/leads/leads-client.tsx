'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Lead, User } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { LeadsTable } from '@/components/leads/leads-table';
import { AddLeadDialog } from '@/components/leads/add-lead-dialog';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface LeadsClientProps {
  initialLeads: Lead[];
  salesReps: User[];
}

export function LeadsClient({ initialLeads, salesReps }: LeadsClientProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const handleAddLead = (newLeadData: Omit<Lead, 'id' | 'created_at' | 'updated_at' | 'stage'>) => {
    const newLead: Lead = {
      ...newLeadData,
      id: `L${Date.now()}`,
      created_at: new Date(),
      updated_at: new Date(),
      stage: 'new',
    };
    setLeads(prevLeads => [newLead, ...prevLeads]);
  };

  const handleRemoveLead = (leadId: string) => {
    setLeads(prevLeads => prevLeads.filter(lead => lead.id !== leadId));
  };
  
  const filteredLeads = leads.filter(lead =>
    lead.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
           <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
            <p className="text-muted-foreground">
              A list of all potential customers.
            </p>
          </div>
        </div>
        <AddLeadDialog salesReps={salesReps} onAddLead={handleAddLead} />
      </div>
      <div className="flex items-center">
        <Input
          placeholder="Search leads..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>
      <LeadsTable leads={filteredLeads} onRemoveLead={handleRemoveLead} />
    </div>
  );
}
