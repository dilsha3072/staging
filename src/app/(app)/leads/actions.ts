'use server';

import { scoreLead } from '@/ai/flows/lead-scoring';
import type { ScoreLeadOutput } from '@/lib/types';
import { z } from 'zod';
import type { ScoreLeadInput } from '@/ai/flows/lead-scoring';
import { leads, users } from '@/lib/data';
import { revalidatePath } from 'next/cache';

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Phone number seems too short."),
  company: z.string().min(2, "Company name is required."),
  source: z.string().min(2, "Source is required."),
  notes: z.string(),
});

export async function scoreLeadAction(
  prevState: any,
  formData: FormData,
): Promise<{ message: string; data: ScoreLeadOutput | null; errors: any | null }> {
  const validatedFields = formSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Failed to validate lead data.',
      data: null,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const leadData: ScoreLeadInput = validatedFields.data;

  try {
    const result = await scoreLead(leadData);
    
    // This is where you would save to a database.
    // For now, we'll just add it to the in-memory array.
    const newLead = {
      id: `L${String(leads.length + 1).padStart(3, '0')}`,
      full_name: leadData.fullName,
      email: leadData.email,
      phone: leadData.phone,
      company: leadData.company,
      source: leadData.source,
      notes: leadData.notes,
      score: result.score,
      stage: 'new' as const,
      assigned_to: users[1], // Assign to a default user for now
      created_at: new Date(),
      updated_at: new Date(),
    };
    leads.unshift(newLead);
    
    // Revalidate the leads page to show the new lead
    revalidatePath('/leads');

    return { message: 'Lead scored and added successfully.', data: result, errors: null };
  } catch (error) {
    console.error('Error scoring lead:', error);
    return { message: 'An unexpected error occurred.', data: null, errors: null };
  }
}
