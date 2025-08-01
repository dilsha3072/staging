import type { Lead } from '@/lib/types';
import { leads as staticLeads } from '@/lib/data';

export async function getLeads(): Promise<Lead[]> {
    // In a real implementation, this would fetch from a database.
    // For now, it returns a sorted copy of the static data.
    const sortedLeads = [...staticLeads].sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
    return Promise.resolve(sortedLeads);
}
