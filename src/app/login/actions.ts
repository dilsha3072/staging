
'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

const loginSchema = z.object({
  email: z.string().email('Invalid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

const signupSchema = z.object({
    email: z.string().email('Invalid email address.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
  });

export async function loginAction(prevState: any, formData: FormData) {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  try {
    await signInWithEmailAndPassword(auth, validatedFields.data.email, validatedFields.data.password);
  } catch (error: any) {
    if (error.code === 'auth/invalid-credential') {
        return { message: 'Invalid email or password.', errors: null };
    }
    return { message: 'Something went wrong. Please try again.', errors: null };
  }
  
  redirect('/dashboard');
}


export async function signupAction(prevState: any, formData: FormData) {
    const validatedFields = signupSchema.safeParse(
      Object.fromEntries(formData.entries())
    );
  
    if (!validatedFields.success) {
      return {
        message: 'Invalid form data.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
    
    try {
      await createUserWithEmailAndPassword(auth, validatedFields.data.email, validatedFields.data.password);
    } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
            return { message: 'This email is already registered.', errors: null };
        }
      return { message: 'Something went wrong. Please try again.', errors: null };
    }
    
    redirect('/dashboard');
  }
