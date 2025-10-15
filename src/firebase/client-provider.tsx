'use client';

import { ReactNode } from 'react';

import { initializeFirebase } from '.';
import { FirebaseProvider, FirebaseProviderProps } from './provider';

let firebaseApp: FirebaseProviderProps | undefined = undefined;

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  if (!firebaseApp) {
    firebaseApp = initializeFirebase();
  }

  return <FirebaseProvider {...firebaseApp}>{children}</FirebaseProvider>;
}
