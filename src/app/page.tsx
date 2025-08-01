
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useState, useEffect } from 'react';
import Image from 'next/image';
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
import { Loader2, BotMessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
  }, [state, toast]);

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="hidden bg-muted lg:flex lg:items-center lg:justify-center p-8">
        <div className="relative w-full h-full max-w-md">
           <Image
              src="https://placehold.co/600x400.png"
              alt="Placeholder"
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
              data-ai-hint="abstract geometric"
            />
        </div>
      </div>
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-sm border-none shadow-none">
          <CardHeader className="text-center">
            <div className="mb-4 inline-block">
                <BotMessageSquare className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl font-bold">SalesFlow</CardTitle>
            <CardDescription>
              {isLogin ? 'Welcome back! Sign in to continue.' : 'Create an account to get started.'}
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
                {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
                <Button variant="link" type="button" onClick={() => setIsLogin(!isLogin)} className="p-0 h-auto">
                  {isLogin ? 'Sign up' : 'Sign in'}
                </Button>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
