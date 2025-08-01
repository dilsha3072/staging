
'use server';

import type { Task } from '@/lib/types';
import { tasks as staticTasks } from '@/lib/data';

// This service now only fetches the initial static data.
// Adding tasks is handled on the client side for this static implementation.

export async function getTasks(): Promise<Task[]> {
    try {
        // In a real implementation, this would fetch from a database.
        // For now, it returns a sorted copy of the static data.
        const sortedTasks = [...staticTasks].sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
        return Promise.resolve(sortedTasks);
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return Promise.resolve([]);
    }
}
