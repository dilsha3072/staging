import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import type { Deal } from '@/lib/types';
import { leads as staticLeads, users } from '@/lib/data'; // For mock relations

// This is a placeholder for a more robust user fetching mechanism
const findUserByUid = (uid: string) => users.find(u => u.uid === uid);
const findLeadById = (id: string) => staticLeads.find(l => l.id === id);

export async function getDeals(): Promise<Deal[]> {
  try {
    const dealsCol = collection(db, 'deals');
    const dealSnapshot = await getDocs(dealsCol);
    const dealList = dealSnapshot.docs.map(doc => {
        const data = doc.data();
        
        // This is a simplified version. In a real app, you might want to fetch related data
        // from Firestore as well, or store denormalized data.
        const leadData = findLeadById(data.lead_id) || staticLeads[0];
        const assignedToData = findUserByUid(data.assigned_to_uid) || users[0];

        return {
            id: doc.id,
            title: data.title,
            amount: data.amount,
            stage: data.stage,
            lead: leadData,
            assigned_to: assignedToData,
            created_at: data.created_at.toDate(),
            updated_at: data.updated_at.toDate(),
        } as Deal
    });
    
    return dealList;
  } catch (error) {
    console.error("Error fetching deals:", error);
    return [];
  }
}
