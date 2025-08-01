'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addTask } from '@/services/tasks-service';
import { users } from '@/lib/data';

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  dueDate: z.string().min(1, "Due date is required."),
});

export async function addTaskAction(
  prevState: any,
  formData: FormData,
): Promise<{ message: string; errors: any | null; success: boolean }> {
  const validatedFields = formSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Failed to validate task data.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const taskData = validatedFields.data;

  try {
    // In a real app, you'd get the logged-in user.
    const assignedToUser = users[0]; 
    const newDate = new Date(taskData.dueDate);

    await addTask({
        title: taskData.title,
        due_date: newDate,
        assigned_to: assignedToUser,
        status: 'pending',
        // For simplicity, we'll hardcode the related_to field for now
        related_to: {
            type: 'lead',
            id: 'L001',
            title: 'John Smith'
        }
    });
    
    revalidatePath('/tasks');

    return { message: 'Task added successfully.', errors: null, success: true };
  } catch (error) {
    console.error('Error in addTaskAction:', error);
    return { message: 'An unexpected error occurred while saving the task.', errors: null, success: false };
  }
}
