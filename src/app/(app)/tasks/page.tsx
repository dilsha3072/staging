import { tasks } from '@/lib/data';
import { TasksTable } from '@/components/tasks/tasks-table';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default async function TasksPage() {
  const tasksData = tasks;

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
        <Button disabled>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Task
        </Button>
      </div>
      <TasksTable tasks={tasksData} />
    </div>
  );
}
