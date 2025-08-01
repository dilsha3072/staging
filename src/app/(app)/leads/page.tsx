import { leads } from '@/lib/data';
import { LeadsClient } from '@/components/leads/leads-client';

export default async function LeadsPage() {
  // In a real app, you'd fetch this data from Firestore
  const leadsData = leads;

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
      </div>
      <LeadsClient leads={leadsData} />
    </div>
  );
}
