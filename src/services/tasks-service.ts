
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import type { Task } from '@/lib/types';
import { users, tasks as staticTasks } from '@/lib/data'; // For mock user relations

type NewTask = Omit<Task, 'id' | 'created_at'>;

export async function getTasks(): Promise<Task[]> {
    // For now, we return static tasks, sorted by creation date descending.
    // This will be replaced with a Firestore call in the future.
    return [...staticTasks].sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
}

export async function addTask(taskData: NewTask): Promise<void> {
    // This is a temporary solution to demonstrate functionality without a full DB implementation.
    // In a real scenario, this would write to Firestore and the getTasks would read from it.
    
    const newTask: Task = {
        id: `T${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`, // Temporary ID
        ...taskData,
        created_at: new Date(),
    };

    staticTasks.push(newTask);
    
    // The code below is what would be used for a full Firestore implementation.
    /*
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
    */
}
