import { StatCard } from '@/components/dashboard/stat-card';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { Handshake, Target, CheckCircle, Users } from 'lucide-react';
import { SalesPipelineChart } from '@/components/dashboard/sales-pipeline-chart';
import { getDeals } from '@/services/deals-service';
import { getLeads } from '@/services/leads-service';

export default async function DashboardPage() {
  const deals = await getDeals();
  const leads = await getLeads();

  const totalLeads = leads.length;
  const dealsInProgress = deals.filter(d => d.stage !== 'Won' && d.stage !== 'Lost').length;
  const closedDeals = deals.filter(d => d.stage === 'Won').length;

  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
       <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <StatCard title="Total Leads" value={totalLeads} icon={Users} />
        <StatCard title="Deals in Progress" value={dealsInProgress} icon={Handshake} />
        <StatCard title="Closed-Won Deals" value={closedDeals} icon={CheckCircle} />
        <StatCard title="Conversion Rate" value="45.2%" icon={Target} />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
            <SalesPipelineChart deals={deals} />
        </div>
        <RecentActivity />
      </div>
    </div>
  );
}
