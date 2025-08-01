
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

function AddLeadForm({
  formAction,
  onFormSubmission,
}: {
  formAction: any;
  onFormSubmission: (data: any) => void;
}) {
  const [state, action] = useFormState(scoreLeadAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      onFormSubmission(state);
    }
  }, [state, onFormSubmission]);

  return (
    <form
      ref={formRef}
      action={action}
      className="space-y-4 py-4"
    >
        <ScrollArea className="pr-6 -mr-6 h-96">
            <div className="space-y-4">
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
            </div>
        </ScrollArea>
        <DialogFooter>
            <SubmitButton />
        </DialogFooter>
    </form>
  );
}


export function AddLeadDialog() {
  const [formState, setFormState] = useState(initialState);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isScoreDialogOpen, setIsScoreDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleFormSubmission = (state: any) => {
    setFormState(state);
  };
  
  useEffect(() => {
    if (formState.message && !formState.data) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: formState.message,
      });
    }
    if (formState.data) {
      setIsDialogOpen(false);
      setIsScoreDialogOpen(true);
    }
  }, [formState, toast]);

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
          <AddLeadForm formAction={scoreLeadAction} onFormSubmission={handleFormSubmission} />
        </DialogContent>
      </Dialog>
      {formState.data && (
         <LeadScoreDialog
            isOpen={isScoreDialogOpen}
            setIsOpen={setIsScoreDialogOpen}
            scoreData={formState.data as ScoreLeadOutput}
        />
      )}
    </>
  );
}
