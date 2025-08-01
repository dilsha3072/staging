
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import type { Task } from '@/lib/types';
import { users } from '@/lib/data';

type NewTask = Omit<Task, 'id' | 'created_at'>;

// This is a placeholder for a more robust user fetching mechanism
const findUserByUid = (uid: string) => users.find(u => u.uid === uid);

export async function getTasks(): Promise<Task[]> {
    try {
        const tasksCol = collection(db, 'tasks');
        const taskSnapshot = await getDocs(tasksCol);
        const taskList = taskSnapshot.docs.map(doc => {
            const data = doc.data();
            const assignedToData = findUserByUid(data.assigned_to_uid) || users[0];
            
            return {
                id: doc.id,
                title: data.title,
                status: data.status,
                due_date: data.due_date.toDate(),
                assigned_to: assignedToData,
                related_to: {
                    type: data.related_to_type,
                    id: data.related_to_id,
                    title: data.related_to_title,
                },
                created_at: data.created_at.toDate(),
            } as Task;
        });
        return taskList.sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return [];
    }
}

export async function addTask(taskData: NewTask): Promise<any> {
    try {
        const tasksCol = collection(db, 'tasks');
        
        const { assigned_to, related_to, ...restOfTaskData } = taskData;

        const dataToSave = {
            ...restOfTaskData,
            assigned_to_uid: assigned_to.uid,
            related_to_type: related_to.type,
            related_to_id: related_to.id,
            related_to_title: related_to.title,
            created_at: serverTimestamp(),
            due_date: taskData.due_date,
        };

        const docRef = await addDoc(tasksCol, dataToSave);
        return docRef;

    } catch (error) {
        console.error("Error adding task:", error);
        throw new Error("Could not add task to Firestore.");
    }
}
