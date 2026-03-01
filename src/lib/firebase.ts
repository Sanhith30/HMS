import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyD38Q6JDDbBP0pKiKkBE4OQiXFhwBwlHjg",
  authDomain: "hmss-a053a.firebaseapp.com",
  databaseURL: "https://hmss-a053a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "hmss-a053a",
  storageBucket: "hmss-a053a.firebasestorage.app",
  messagingSenderId: "136213843509",
  appId: "1:136213843509:web:3b1ceed35c9558479a2b7c",
  measurementId: "G-7R0TVR0J65",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
