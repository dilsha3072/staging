import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import type { Deal } from '@/lib/types';
import { users } from '@/lib/data';

const findUserByUid = (uid: string) => users.find(u => u.uid === uid);

export async function getDeals(): Promise<Deal[]> {
  try {
    const dealsCol = collection(db, 'deals');
    const dealSnapshot = await getDocs(dealsCol);
    const dealList = dealSnapshot.docs.map(doc => {
        const data = doc.data();
        
        const assignedToData = findUserByUid(data.assigned_to_uid) || users[0];

        return {
            id: doc.id,
            title: data.title,
            amount: data.amount,
            stage: data.stage,
            lead_company: data.lead_company,
            assigned_to: assignedToData,
            created_at: data.created_at.toDate(),
            updated_at: data.updated_at.toDate(),
        } as Deal
    });
    
    return dealList;
  } catch (error) {
    console.error("Error fetching deals:", error);
    // Return an empty array to prevent the page from crashing.
    return [];
  }
}
