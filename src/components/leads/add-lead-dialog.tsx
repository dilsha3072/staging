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

interface AddLeadDialogProps {
    onAddLead: (lead: {fullName: string, email: string}) => void;
}

export function AddLeadDialog({ onAddLead }: AddLeadDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Please fill out all fields.',
        });
        return;
    }
    onAddLead({ fullName, email });
    setIsDialogOpen(false);
    setFullName('');
    setEmail('');
    toast({
        title: 'Success',
        description: 'Lead added successfully.',
    });
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Lead
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add a New Lead</DialogTitle>
          <DialogDescription>
            Enter the lead's details below.
          </DialogDescription>
        </DialogHeader>
         <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
            <div className="space-y-4 py-4">
                <div className="grid w-full items-center gap-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" name="fullName" required value={fullName} onChange={e => setFullName(e.target.value)} />
                </div>
                <div className="grid w-full items-center gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} />
                </div>
            </div>
            <DialogFooter>
                <Button type="submit">Add Lead</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
