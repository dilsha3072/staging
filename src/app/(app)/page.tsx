import { StatCard } from '@/components/dashboard/stat-card';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { deals, leads } from '@/lib/data';
import { Users, Handshake, Target, CheckCircle } from 'lucide-react';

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

// Dummy card for layout
const Card = ({ className, children }: { className?: string, children: React.ReactNode }) => (
    <div className={`bg-card rounded-lg border shadow-sm ${className}`}>
        {children}
    </div>
)
const CardHeader = ({ children }: { children: React.ReactNode }) => <div className="p-6 border-b">{children}</div>
const CardTitle = ({ children }: { children: React.ReactNode }) => <h3 className="font-semibold tracking-tight text-lg">{children}</h3>
const CardContent = ({ children }: { children: React.ReactNode }) => <div className="p-6">{children}</div>
