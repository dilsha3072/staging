import { getLeads } from '@/services/leads-service';
import { LeadsClient } from '@/components/leads/leads-client';
import { users } from '@/lib/data';

export default async function LeadsPage() {
  const initialLeads = await getLeads();
  const salesReps = users.filter(u => u.role === 'sales');
  
  return <LeadsClient initialLeads={initialLeads} salesReps={salesReps} />;
}
