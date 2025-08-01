'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { PlusCircle, Loader2 } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { scoreLeadAction } from '@/app/(app)/leads/actions';
import type { ScoreLeadOutput } from '@/lib/types';
import { LeadScoreDialog } from './lead-score-dialog';
import { ScrollArea } from '../ui/scroll-area';

const initialState = {
  message: '',
  data: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Score Lead
    </Button>
  );
}

export function AddLeadDialog() {
  const [state, formAction] = useFormState(scoreLeadAction, initialState);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isScoreDialogOpen, setIsScoreDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.data) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
    if (state.data) {
      setIsDialogOpen(false);
      setIsScoreDialogOpen(true);
    }
  }, [state, toast]);

  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Lead
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Add & Score Lead</DialogTitle>
            <DialogDescription>
              Enter the lead's details to get an AI-powered conversion score.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="pr-6 -mr-6">
            <form action={formAction} className="space-y-4 py-4">
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" name="fullName" required />
              </div>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required />
              </div>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" required />
              </div>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" name="company" required />
              </div>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="source">Source</Label>
                <Input id="source" name="source" required />
              </div>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" name="notes" />
              </div>
              <DialogFooter>
                <SubmitButton />
              </DialogFooter>
            </form>
          </ScrollArea>
        </DialogContent>
      </Dialog>
      {state.data && (
         <LeadScoreDialog
            isOpen={isScoreDialogOpen}
            setIsOpen={setIsScoreDialogOpen}
            scoreData={state.data as ScoreLeadOutput}
        />
      )}
    </>
  );
}
