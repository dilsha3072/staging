
'use client';

import { useEffect, useState, useRef } from 'react';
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
  const [state, action] = useFormState(scoreLeadAction, initialState);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isScoreDialogOpen, setIsScoreDialogOpen] = useState(false);
  const [scoreData, setScoreData] = useState<ScoreLeadOutput | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.data) {
        // Success
        setIsDialogOpen(false); // Close the add lead form
        setScoreData(state.data); // Set the score data
        setIsScoreDialogOpen(true); // Open the score dialog
        formRef.current?.reset(); // Reset the form
      } else if (state.errors) {
        // Validation errors - handled inline
      } else {
        // Other errors
        toast({
          variant: 'destructive',
          title: 'Error',
          description: state.message || 'An unexpected error occurred.',
        });
      }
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
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add & Score Lead</DialogTitle>
            <DialogDescription>
              Enter the lead's details to get an AI-powered conversion score.
            </DialogDescription>
          </DialogHeader>
           <form
            ref={formRef}
            action={action}
            className="space-y-4"
          >
              <ScrollArea className="pr-6 -mr-6 h-[50vh] max-h-96">
                  <div className="space-y-4 py-4">
                      <div className="grid w-full items-center gap-2">
                          <Label htmlFor="fullName">Full Name</Label>
                          <Input id="fullName" name="fullName" required />
                          {state.errors?.fullName && <p className="text-xs font-medium text-destructive">{state.errors.fullName[0]}</p>}
                      </div>
                      <div className="grid w-full items-center gap-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" name="email" type="email" required />
                          {state.errors?.email && <p className="text-xs font-medium text-destructive">{state.errors.email[0]}</p>}
                      </div>
                      <div className="grid w-full items-center gap-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input id="phone" name="phone" required />
                          {state.errors?.phone && <p className="text-xs font-medium text-destructive">{state.errors.phone[0]}</p>}
                      </div>
                      <div className="grid w-full items-center gap-2">
                          <Label htmlFor="company">Company</Label>
                          <Input id="company" name="company" required />
                          {state.errors?.company && <p className="text-xs font-medium text-destructive">{state.errors.company[0]}</p>}
                      </div>
                      <div className="grid w-full items-center gap-2">
                          <Label htmlFor="source">Source</Label>
                          <Input id="source" name="source" required />
                          {state.errors?.source && <p className="text-xs font-medium text-destructive">{state.errors.source[0]}</p>}
                      </div>
                      <div className="grid w-full items-center gap-2">
                          <Label htmlFor="notes">Notes</Label>
                          <Textarea id="notes" name="notes" />
                          {state.errors?.notes && <p className="text-xs font-medium text-destructive">{state.errors.notes[0]}</p>}
                      </div>
                  </div>
              </ScrollArea>
              <DialogFooter>
                  <SubmitButton />
              </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      {scoreData && (
         <LeadScoreDialog
            isOpen={isScoreDialogOpen}
            setIsOpen={setIsScoreDialogOpen}
            scoreData={scoreData}
        />
      )}
    </>
  );
}
