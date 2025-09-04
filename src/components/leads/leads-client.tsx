'use client';

import { useState } from 'react';
import type { Lead, User } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { LeadsTable } from '@/components/leads/leads-table';
import { AddLeadDialog } from '@/components/leads/add-lead-dialog';
import { collection, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface LeadsClientProps {
  initialLeads: Lead[];
  salesReps: User[];
}

export function LeadsClient({ initialLeads, salesReps }: LeadsClientProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [searchTerm, setSearchTerm] = useState('');

  const handleRemoveLead = async (leadId: string) => {
    try {
        await deleteDoc(doc(db, "leads", leadId));
        setLeads(prevLeads => prevLeads.filter(lead => lead.id !== leadId));
    } catch (error) {
        console.error("Error removing lead: ", error);
    }
  };
  
  const filteredLeads = leads.filter(lead =>
    (lead.full_name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (lead.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (lead.company?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
          <p className="text-muted-foreground">
            A list of all potential customers.
          </p>
        </div>
        <AddLeadDialog salesReps={salesReps} />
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
