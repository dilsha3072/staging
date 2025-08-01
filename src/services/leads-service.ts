import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import type { Lead, NewLead } from '@/lib/types';
import { users } from '@/lib/data'; // For mock user relations

// This is a placeholder for a more robust user fetching mechanism
const findUserByUid = (uid: string) => users.find(u => u.uid === uid);

export async function getLeads(): Promise<Lead[]> {
  try {
    const leadsCol = collection(db, 'leads');
    const leadSnapshot = await getDocs(leadsCol);
    const leadList = leadSnapshot.docs.map(doc => {
      const data = doc.data();
      const assignedToData = findUserByUid(data.assigned_to_uid) || users[0];
      
      return {
        id: doc.id,
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        source: data.source,
        stage: data.stage,
        company: data.company,
        assigned_to: assignedToData,
        created_at: data.created_at.toDate(),
        updated_at: data.updated_at.toDate(),
        notes: data.notes,
        score: data.score,
      } as Lead;
    });
    return leadList.sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
  } catch (error) {
    console.error("Error fetching leads:", error);
    return [];
  }
}

export async function addLead(leadData: NewLead) {
    try {
        const leadsCol = collection(db, 'leads');
        
        // Destructure to separate user object from the rest of the data
        const { assigned_to, ...restOfLeadData } = leadData;

        // Prepare data for Firestore, storing only the UID for the user
        const dataToSave = {
            ...restOfLeadData,
            assigned_to_uid: assigned_to.uid,
            created_at: serverTimestamp(),
            updated_at: serverTimestamp(),
        };

        await addDoc(leadsCol, dataToSave);
    } catch (error) {
        console.error("Error adding lead:", error);
        throw new Error("Could not add lead to Firestore.");
    }
}
