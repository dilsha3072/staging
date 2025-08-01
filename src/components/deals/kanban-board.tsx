'use client';
import type { Deal, User } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface KanbanBoardProps {
  deals: Deal[];
}

const columns: Deal['stage'][] = ['New', 'Demo', 'Proposal', 'Won', 'Lost'];

const columnTitles = {
  New: "New",
  Demo: "Demo Scheduled",
  Proposal: "Proposal Sent",
  Won: "Closed Won",
  Lost: "Closed Lost",
}

function DealCard({ deal }: { deal: Deal }) {
  return (
    <Card className="mb-4 shadow-sm hover:shadow-lg transition-shadow duration-200 cursor-pointer bg-card">
      <CardHeader className="p-4">
        <CardTitle className="text-base font-semibold">{deal.title}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="text-lg font-bold text-primary mb-2">
          ${deal.amount.toLocaleString()}
        </p>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{deal.lead.company}</span>
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={deal.assigned_to.avatarUrl} alt={deal.assigned_to.name} />
              <AvatarFallback>{deal.assigned_to.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


export function KanbanBoard({ deals }: KanbanBoardProps) {
  const dealsByColumn = columns.reduce((acc, stage) => {
    acc[stage] = deals.filter((deal) => deal.stage === stage);
    return acc;
  }, {} as Record<Deal['stage'], Deal[]>);

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {columns.map((stage) => (
        <div key={stage} className="w-80 flex-shrink-0">
          <div className="flex items-center justify-between p-2 mb-2 rounded-lg bg-muted">
            <h2 className="font-semibold text-lg">{columnTitles[stage]}</h2>
            <Badge variant="secondary">{dealsByColumn[stage].length}</Badge>
          </div>
          <div className="h-full rounded-lg">
            {dealsByColumn[stage].map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
            {dealsByColumn[stage].length === 0 && (
                <div className="flex items-center justify-center h-24 text-sm text-muted-foreground border-2 border-dashed rounded-lg">
                    No deals in this stage
                </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
