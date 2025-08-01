import { StatCard } from '@/components/dashboard/stat-card';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { deals, leads } from '@/lib/data';
import { Users, Handshake, Target, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const totalLeads = leads.length;
  const dealsInProgress = deals.filter(d => d.stage !== 'Won' && d.stage !== 'Lost').length;
  const closedDeals = deals.filter(d => d.stage === 'Won').length;

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Leads" value={totalLeads} icon={Users} />
        <StatCard title="Deals in Progress" value={dealsInProgress} icon={Handshake} />
        <StatCard title="Closed-Won Deals" value={closedDeals} icon={CheckCircle} />
        <StatCard title="Conversion Rate" value="45.2%" icon={Target} />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <RecentActivity />
        </div>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="flex items-center justify-center h-full text-muted-foreground">
                More dashboard widgets are on their way!
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
