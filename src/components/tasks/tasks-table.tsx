'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Task } from '@/lib/types';
import { Users, Handshake } from 'lucide-react';

interface TasksTableProps {
  tasks: Task[];
}

export function TasksTable({ tasks }: TasksTableProps) {
  const getStatusBadgeClass = (status: Task['status']) => {
    return status === 'done' 
      ? 'border-transparent bg-green-500 text-primary-foreground hover:bg-green-600' 
      : 'border-transparent bg-amber-500 text-primary-foreground hover:bg-amber-600';
  };
  
  const isOverdue = (dueDate: Date, status: Task['status']) => {
    return status === 'pending' && new Date(dueDate) < new Date();
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">Status</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Related To</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Assigned To</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id}>
              <TableCell className="text-center">
                <Checkbox checked={task.status === 'done'} aria-label="Mark task as done" />
              </TableCell>
              <TableCell className="font-medium">{task.title}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {task.related_to.type === 'lead' ? <Users className="h-4 w-4 text-muted-foreground" /> : <Handshake className="h-4 w-4 text-muted-foreground" />}
                  <span className="text-sm text-muted-foreground">{task.related_to.title}</span>
                </div>
              </TableCell>
              <TableCell>
                 <Badge variant={isOverdue(task.due_date, task.status) ? 'destructive' : 'outline'}>
                   {format(task.due_date, 'PP')}
                 </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={task.assigned_to.avatarUrl} alt={task.assigned_to.name} />
                    <AvatarFallback>{task.assigned_to.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm">{task.assigned_to.name}</span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
