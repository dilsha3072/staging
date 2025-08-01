
import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import type { Task } from '@/lib/types';
import { users, tasks as staticTasks } from '@/lib/data'; // For mock user relations

type NewTask = Omit<Task, 'id' | 'created_at'>;

export async function getTasks(): Promise<Task[]> {
    // For now, we return static tasks. 
    // This will be replaced with a Firestore call in the future.
    return staticTasks;
}

export async function addTask(taskData: NewTask) {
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
