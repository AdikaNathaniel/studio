
import { db } from '@/lib/firebase';
import type { User } from '@/lib/types';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

/**
 * Fetches a user's profile from the 'users' collection in Firestore.
 * @param uid The user's unique ID.
 * @returns The user's profile data, or null if not found.
 */
export async function getUserProfile(uid: string): Promise<User | null> {
    const userDocRef = doc(db, 'users', uid);
    const userDocSnap = await getDoc(userDocRef);

    if (userDocSnap.exists()) {
        const firestoreData = userDocSnap.data();
        return {
            uid: uid,
            name: firestoreData.name,
            email: firestoreData.email,
            phone: firestoreData.phone,
            farmInfo: firestoreData.farmInfo,
            role: firestoreData.role,
        };
    } else {
        return null;
    }
}

/**
 * Creates or updates a user's profile in Firestore.
 * This should be called on signup to create the initial document.
 * @param user The user object containing uid, name, and email.
 */
export async function createUserProfile(user: { uid: string, name: string | null, email: string | null }) {
    const userDocRef = doc(db, 'users', user.uid);
    // Set a default profile on creation
    await setDoc(userDocRef, {
        uid: user.uid,
        name: user.name,
        email: user.email,
        phone: '',
        farmInfo: {
            name: 'My Farm',
            size: '100 Hectares',
            latitude: '34.0522',
            longitude: '-118.2437',
        },
        role: 'admin',
    }, { merge: true });
}

/**
 * Updates a user's profile information in Firestore.
 * Can be used for partial updates.
 * @param uid The user's unique ID.
 * @param data The partial user data to update.
 */
export async function updateUserProfile(uid: string, data: Partial<User>) {
    const userDocRef = doc(db, 'users', uid);
    await updateDoc(userDocRef, data);
}
