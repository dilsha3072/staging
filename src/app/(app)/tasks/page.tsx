'use client';

import { useState, useEffect } from 'react';
import { getTasks } from '@/services/tasks-service';
import { TasksTable } from '@/components/tasks/tasks-table';
import { AddTaskDialog } from '@/components/tasks/add-task-dialog';
import type { Task } from '@/lib/types';
import { users } from '@/lib/data';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    // Fetch initial tasks when the component mounts
    getTasks().then(initialTasks => {
      setTasks(initialTasks);
    });
  }, []);

  const handleAddTask = (taskData: { title: string; dueDate: string }) => {
    const newTask: Task = {
      id: `T${Date.now()}`, // Use timestamp for a unique enough key for this static version
      title: taskData.title,
      due_date: new Date(taskData.dueDate),
      status: 'pending',
      assigned_to: users[0], // Placeholder user
      related_to: { // Placeholder relation
        type: 'lead',
        id: 'L-new',
        title: 'New Lead'
      },
      created_at: new Date(),
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
        <AddTaskDialog onAddTask={handleAddTask} />
      </div>
      <TasksTable tasks={tasks} />
    </div>
  );
}
