'use server';

import { scoreLead } from '@/ai/flows/lead-scoring';
import type { NewLead, ScoreLeadOutput } from '@/lib/types';
import { z } from 'zod';
import type { ScoreLeadInput } from '@/ai/flows/lead-scoring';
import { users } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { addLead } from '@/services/leads-service';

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
    const scoreResult = await scoreLead(leadData);

    // Create a new lead object with a placeholder user.
    // In a real app, this would come from the authenticated user session.
    const newLeadData: NewLead = {
      full_name: leadData.fullName,
      email: leadData.email,
      phone: leadData.phone,
      company: leadData.company,
      source: leadData.source,
      notes: leadData.notes,
      score: scoreResult.score,
      stage: 'new',
      assigned_to: users[1], // Using placeholder user Bob Williams
    };
    
    await addLead(newLeadData);
    
    revalidatePath('/leads');

    return { message: 'Lead scored and added successfully.', data: scoreResult, errors: null };
  } catch (error) {
    console.error('Error in scoreLeadAction:', error);
    return { message: 'An unexpected error occurred while saving the lead.', data: null, errors: null };
  }
}
