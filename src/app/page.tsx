
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { loginAction, signupAction } from './login/actions';
import { Loader2 } from 'lucide-react';
import { BotMessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

const initialState = {
  message: '',
  errors: null,
};

function SubmitButton({ isLogin }: { isLogin: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button className="w-full" type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {isLogin ? 'Sign In' : 'Create Account'}
    </Button>
  );
}

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loginState, loginFormAction] = useFormState(loginAction, initialState);
  const [signupState, signupFormAction] = useFormState(signupAction, initialState);
  const { toast } = useToast();

  const state = isLogin ? loginState : signupState;

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [loginState, signupState, toast]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center">
            <BotMessageSquare className="h-8 w-8 text-primary" />
            <CardTitle className="text-2xl">SalesFlow</CardTitle>
            <CardDescription>
                {isLogin ? 'Enter your credentials to access your account.' : 'Create a new account to get started.'}
            </CardDescription>
        </CardHeader>
        <form action={isLogin ? loginFormAction : signupFormAction}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="m@example.com"
                required
              />
               {state?.errors?.email && <p className="text-xs font-medium text-destructive">{state.errors.email}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" name="password" required />
               {state?.errors?.password && <p className="text-xs font-medium text-destructive">{state.errors.password}</p>}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <SubmitButton isLogin={isLogin} />
            <div className="text-center text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
              <Button variant="link" type="button" onClick={() => setIsLogin(!isLogin)} className="p-0 h-auto">
                {isLogin ? 'Sign up' : 'Sign in'}
              </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
