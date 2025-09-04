'use server';

import { z } from 'zod';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { revalidatePath } from 'next/cache';
import { users } from '@/lib/data';

const leadSchema = z.object({
  full_name: z.string().min(1, 'Full name is required.'),
  email: z.string().email('Invalid email address.'),
  company: z.string().optional(),
});

export async function addLeadAction(prevState: any, formData: FormData) {
  const validatedFields = leadSchema.safeParse({
    full_name: formData.get('fullName'),
    email: formData.get('email'),
    company: formData.get('company'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    // Assign to the first user by default to ensure a valid assignment
    const assigned_to = users[0];

    const leadData = {
      ...validatedFields.data,
      assigned_to_uid: assigned_to.uid,
      source: 'manual',
      stage: 'new',
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
      notes: '',
    };
    
    console.log('Attempting to add lead with data:', leadData);

    await addDoc(collection(db, 'leads'), leadData);

    revalidatePath('/leads');
    return { message: 'Lead added successfully.', errors: null };
  } catch (error) {
    console.error('Error adding lead:', error);
    return { message: 'Something went wrong. Please try again.', errors: null };
  }
}
