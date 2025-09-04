import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import type { Lead } from '@/lib/types';
import { users } from '@/lib/data';

const findUserByUid = (uid: string) => users.find(u => u.uid === uid);

export async function getLeads(): Promise<Lead[]> {
    try {
        const leadsCol = collection(db, 'leads');
        const q = query(leadsCol, orderBy('created_at', 'desc'));
        const leadSnapshot = await getDocs(q);
        
        const leadList = leadSnapshot.docs.map(doc => {
            const data = doc.data();
            const assignedToData = findUserByUid(data.assigned_to_uid) || users[0];

            return {
                id: doc.id,
                full_name: data.full_name,
                email: data.email,
                company: data.company || '',
                phone: data.phone || '',
                source: data.source,
                stage: data.stage,
                assigned_to: assignedToData,
                created_at: data.created_at?.toDate(),
                updated_at: data.updated_at?.toDate(),
                notes: data.notes || '',
            } as Lead;
        });

        return leadList;
    } catch (error) {
        console.error("Server Error fetching leads:", error);
        // Return an empty array to prevent the page from crashing.
        return [];
    }
}
