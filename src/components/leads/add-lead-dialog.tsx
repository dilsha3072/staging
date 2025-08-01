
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
import { useToast } from '@/hooks/use-toast';
import { addLeadAction } from '@/app/(app)/leads/actions';
import { ScrollArea } from '../ui/scroll-area';

const initialState = {
  message: '',
  errors: null,
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Add Lead
    </Button>
  );
}

export function AddLeadDialog() {
  const [state, action] = useFormState(addLeadAction, initialState);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        setIsDialogOpen(false);
        formRef.current?.reset();
        toast({
          title: 'Success',
          description: state.message,
        });
      } else if (!state.errors) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: state.message || 'An unexpected error occurred.',
        });
      }
    }
  }, [state, toast]);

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
          action={action}
          className="space-y-4"
        >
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
            </div>
            <DialogFooter>
                <SubmitButton />
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
