import { LeadsClient } from '@/components/leads/leads-client';
import { getLeads } from '@/services/leads-service';

export default async function LeadsPage() {
  const leadsData = await getLeads();

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
      </div>
      <LeadsClient leads={leadsData} />
    </div>
  );
}
