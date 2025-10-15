'use client';

import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import {
  createContext,
  ReactNode,
  useContext,
} from 'react';
import { AuthProvider } from './auth/use-user';

export interface FirebaseProviderProps {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
  children?: ReactNode;
}

const FirebaseAppContext = createContext<FirebaseApp | undefined>(undefined);
const FirebaseAuthContext = createContext<Auth | undefined>(undefined);
const FirebaseFirestoreContext = createContext<Firestore | undefined>(
  undefined
);

export function FirebaseProvider({
  app,
  auth,
  firestore,
  children,
}: FirebaseProviderProps) {
  return (
    <FirebaseAppContext.Provider value={app}>
      <FirebaseAuthContext.Provider value={auth}>
        <FirebaseFirestoreContext.Provider value={firestore}>
          <AuthProvider>{children}</AuthProvider>
        </FirebaseFirestoreContext.Provider>
      </FirebaseAuthContext.Provider>
    </FirebaseAppContext.Provider>
  );
}

export function useFirebaseApp() {
  const app = useContext(FirebaseAppContext);
  if (app === undefined) {
    throw new Error('useFirebaseApp must be used within a FirebaseProvider');
  }
  return app;
}

export function useAuth() {
  const auth = useContext(FirebaseAuthContext);
  if (auth === undefined) {
    throw new Error('useAuth must be used within a FirebaseProvider');
  }
  return auth;
}

export function useFirestore() {
  const firestore = useContext(FirebaseFirestoreContext);
  if (firestore === undefined) {
    throw new Error('useFirestore must be used within a FirebaseProvider');
  }
  return firestore;
}
