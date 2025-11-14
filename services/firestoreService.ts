import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, onSnapshot, query, where } from 'firebase/firestore';
import { db, auth } from '../firebase/firebaseConfig';

export interface Item {
  id?: string;
  name: string;
  description: string;
  category: 'grocery' | 'cleaning';
  expiryDate: Date;
  quantity: number;
  notes: string;
}

const itemsCollection = collection(db, 'items');

export const createItem = async (item: Omit<Item, 'id'>): Promise<string> => {
  try {
    const userId = auth.currentUser?.uid;
    if (!userId) throw new Error('User not authenticated');
    const docRef = await addDoc(itemsCollection, {
      ...item,
      userId,
      expiryDate: item.expiryDate.toISOString(),
    });
    return docRef.id;
  } catch (error) {
    throw error;
  }
};

export const readItems = (callback: (items: Item[]) => void): (() => void) => {
  const userId = auth.currentUser?.uid;
  if (!userId) return () => {};

  const q = query(itemsCollection, where('userId', '==', userId));
  return onSnapshot(q, (querySnapshot) => {
    const items: Item[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      items.push({
        id: doc.id,
        ...data,
        expiryDate: new Date(data.expiryDate),
      } as Item);
    });
    callback(items);
  });
};

export const updateItem = async (id: string, item: Partial<Omit<Item, 'id'>>): Promise<void> => {
  try {
    const itemRef = doc(db, 'items', id);
    const updateData = {
      ...item,
      ...(item.expiryDate && { expiryDate: item.expiryDate.toISOString() }),
    };
    await updateDoc(itemRef, updateData);
  } catch (error) {
    throw error;
  }
};

export const deleteItem = async (id: string): Promise<void> => {
  try {
    const itemRef = doc(db, 'items', id);
    await deleteDoc(itemRef);
  } catch (error) {
    throw error;
  }
};
