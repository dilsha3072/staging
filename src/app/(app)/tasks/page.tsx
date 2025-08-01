
import { getTasks } from '@/services/tasks-service';
import { TasksTable } from '@/components/tasks/tasks-table';
import { AddTaskDialog } from '@/components/tasks/add-task-dialog';

export default async function TasksPage() {
  const tasksData = await getTasks();

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
        <AddTaskDialog />
      </div>
      <TasksTable tasks={tasksData} />
    </div>
  );
}
