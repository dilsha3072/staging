import { KanbanBoard } from '@/components/deals/kanban-board';
import { getDeals } from '@/services/deals-service';


export default async function DealsPage() {
  const dealsData = await getDeals();
  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Deals Pipeline</h1>
      </div>
      <div className="flex-1 py-4 overflow-hidden">
        <KanbanBoard deals={dealsData} />
      </div>
    </div>
  );
}
