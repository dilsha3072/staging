
'use server';

import type { NewLead } from '@/lib/types';
import { z } from 'zod';
import { users } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { addLead } from '@/services/leads-service';

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
});

export async function addLeadAction(
  prevState: any,
  formData: FormData,
): Promise<{ message: string; errors: any | null; success: boolean }> {
  const validatedFields = formSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Failed to validate lead data.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const leadData = validatedFields.data;

  try {
    const newLeadData: NewLead = {
      full_name: leadData.fullName,
      email: leadData.email,
      phone: '',
      company: '',
      source: '',
      notes: '',
      stage: 'new',
      assigned_to: users[1], // Using placeholder user Bob Williams
    };
    
    await addLead(newLeadData);
    
    revalidatePath('/leads');

    return { message: 'Lead added successfully.', errors: null, success: true };
  } catch (error) {
    console.error('Error in addLeadAction:', error);
    return { message: 'An unexpected error occurred while saving the lead.', errors: null, success: false };
  }
}
