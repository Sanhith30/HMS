'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export type UserRole = 'patient' | 'doctor' | 'admin' | 'nurse' | 'receptionist';

export interface AppUser {
    uid: string;
    email: string;
    name: string;
    role: UserRole;
    photoURL?: string;
    createdAt?: Date;
}

interface AuthContextType {
    user: AppUser | null;
    firebaseUser: FirebaseUser | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, name: string, role?: UserRole) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AppUser | null>(null);
    const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
            if (fbUser) {
                setFirebaseUser(fbUser);
                const docRef = doc(db, 'users', fbUser.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setUser({ uid: fbUser.uid, ...docSnap.data() } as AppUser);
                } else {
                    // Firebase user exists but no Firestore doc — create a minimal profile
                    setUser({ uid: fbUser.uid, email: fbUser.email ?? '', name: fbUser.displayName ?? 'User', role: 'patient' });
                }
            } else {
                // ── DEMO MODE: check localStorage for a demo session ──
                const demoRole = typeof window !== 'undefined' ? localStorage.getItem('demoRole') : null;
                const demoEmail = typeof window !== 'undefined' ? localStorage.getItem('demoEmail') : null;
                const demoName = typeof window !== 'undefined' ? localStorage.getItem('demoName') : null;
                if (demoRole && demoEmail) {
                    setUser({
                        uid: 'demo-' + demoRole,
                        email: demoEmail,
                        name: demoName ?? `Demo ${demoRole}`,
                        role: demoRole as UserRole,
                    });
                } else {
                    setFirebaseUser(null);
                    setUser(null);
                }
            }
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const login = async (email: string, password: string) => {
        await signInWithEmailAndPassword(auth, email, password);
    };

    const register = async (email: string, password: string, name: string, role: UserRole = 'patient') => {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        const userData: Omit<AppUser, 'uid'> = {
            email,
            name,
            role,
            createdAt: new Date(),
        };
        await setDoc(doc(db, 'users', credential.user.uid), {
            ...userData,
            createdAt: serverTimestamp(),
        });

        // Also create role-specific document
        if (role === 'patient') {
            await setDoc(doc(db, 'patients', credential.user.uid), {
                name,
                email,
                age: null,
                gender: null,
                phone: null,
                address: null,
                bloodGroup: null,
                medicalHistory: [],
                insuranceId: null,
                doctorAssigned: null,
                createdAt: serverTimestamp(),
            });
        }
    };

    const logout = async () => {
        // Clear demo session
        localStorage.removeItem('demoRole');
        localStorage.removeItem('demoEmail');
        localStorage.removeItem('demoName');
        await signOut(auth);
    };

    return (
        <AuthContext.Provider value={{ user, firebaseUser, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
}
