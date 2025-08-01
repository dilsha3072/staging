'use server';

import { scoreLead } from '@/ai/flows/lead-scoring';
import type { ScoreLeadOutput } from '@/lib/types';
import { z } from 'zod';
import type { ScoreLeadInput } from '@/ai/flows/lead-scoring';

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
    return { message: 'Lead scored successfully.', data: result, errors: null };
  } catch (error) {
    console.error('Error scoring lead:', error);
    return { message: 'An unexpected error occurred.', data: null, errors: null };
  }
}
