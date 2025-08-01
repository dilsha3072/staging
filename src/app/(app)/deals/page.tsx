import { KanbanBoard } from '@/components/deals/kanban-board';
import { deals } from '@/lib/data';

export default async function DealsPage() {
  const dealsData = deals;
  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="p-4 md:p-8 pt-6">
        <h1 className="text-3xl font-bold tracking-tight">Deals Pipeline</h1>
      </div>
      <div className="flex-1 px-4 md:px-8 pb-4 overflow-hidden">
        <KanbanBoard deals={dealsData} />
      </div>
    </div>
  );
}
