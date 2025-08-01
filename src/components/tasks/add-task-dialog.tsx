'use client';

import { useState, useRef } from 'react';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';


interface AddTaskDialogProps {
    onAddTask: (task: {title: string, dueDate: string}) => void;
}

export function AddTaskDialog({ onAddTask }: AddTaskDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !dueDate) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Please fill out all fields.',
        });
        return;
    }
    onAddTask({ title, dueDate });
    setIsDialogOpen(false);
    setTitle('');
    setDueDate('');
    toast({
        title: 'Success',
        description: 'Task added successfully (statically).',
    });
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add a New Task</DialogTitle>
          <DialogDescription>
            Enter the task details below.
          </DialogDescription>
        </DialogHeader>
         <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
            <div className="space-y-4 py-4">
                <div className="grid w-full items-center gap-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" name="title" required value={title} onChange={e => setTitle(e.target.value)} />
                </div>
                <div className="grid w-full items-center gap-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input id="dueDate" name="dueDate" type="date" required value={dueDate} onChange={e => setDueDate(e.target.value)} />
                </div>
            </div>
            <DialogFooter>
                <Button type="submit">Add Task</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
