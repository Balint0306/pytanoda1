'use client';
import {
  User,
  getAuth,
  onAuthStateChanged,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { useRouter } from 'next/navigation';
import {
  useState,
  useEffect,
  createContext,
  useContext,
  ReactNode,
} from 'react';

import { useFirebaseApp } from '../provider';

interface AuthContextType {
  user: User | null;
  initialising: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const app = useFirebaseApp();
  const auth = getAuth(app);
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [initialising, setInitialising] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setInitialising(false);
    });
    return unsubscribe;
  }, [auth]);

  const signOut = async () => {
    await firebaseSignOut(auth);
    // You might want to redirect the user after sign-out
    router.push('/');
  };

  const value = {
    user,
    initialising,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useUser = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useUser must be used within an AuthProvider');
  }
  return context;
};
