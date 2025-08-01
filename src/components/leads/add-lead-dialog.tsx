'use client';

import { useState } from 'react';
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
import type { Lead, User } from '@/lib/types';

type NewLeadData = Pick<Lead, 'full_name' | 'email' | 'company' | 'phone' | 'source' | 'assigned_to'> & { assigned_to_uid: string };

interface AddLeadDialogProps {
    salesReps: User[];
    onAddLead: (lead: Omit<Lead, 'id' | 'created_at' | 'updated_at' | 'stage'>) => void;
}

export function AddLeadDialog({ salesReps, onAddLead }: AddLeadDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please enter a name and email.',
      });
      return;
    }

    const newLead = {
        full_name: fullName,
        email,
        company,
        phone: '', 
        source: 'manual',
        assigned_to: salesReps[0],
        notes: '',
    };

    onAddLead(newLead);
    
    setIsOpen(false);
    setFullName('');
    setEmail('');
    setCompany('');

    toast({
        title: 'Lead Added',
        description: `${fullName} has been added to the leads list.`,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
            Enter the details for the new lead below.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="company">Company</Label>
            <Input id="company" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
          <DialogFooter>
            <Button type="submit">Add Lead</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
