
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useFirestore } from '@/firebase';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';

const formSchema = z.object({
  email: z.string().email({ message: 'Érvénytelen e-mail cím.' }),
  password: z.string().min(6, { message: 'A jelszónak legalább 6 karakter hosszúnak kell lennie.' }),
});

type FormValues = z.infer<typeof formSchema>;

export function EmailPasswordForm() {
  const [isLoginView, setIsLoginView] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);
  const router = useRouter();
  const firestore = useFirestore();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setFirebaseError(null);
    const auth = getAuth();
    const { email, password } = values;

    try {
      if (isLoginView) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        const userRef = doc(firestore, 'users', user.uid);
        await setDoc(userRef, {
          name: email.split('@')[0], // Use part of email as initial name
          email: user.email,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
        }, { merge: true });
      }
      // onAuthStateChanged in useUser will handle redirect
      router.replace('/dashboard');
    } catch (error: any) {
      switch (error.code) {
        case 'auth/user-not-found':
          setFirebaseError('Nincs ilyen e-mail címmel regisztrált felhasználó.');
          break;
        case 'auth/wrong-password':
          setFirebaseError('Helytelen jelszó.');
          break;
        case 'auth/email-already-in-use':
          setFirebaseError('Ez az e-mail cím már foglalt.');
          break;
        case 'auth/weak-password':
            setFirebaseError('A jelszó túl gyenge. Legalább 6 karakter szükséges.');
            break;
        default:
          setFirebaseError('Hiba történt a bejelentkezés/regisztráció során. Kérlek, próbáld újra.');
          break;
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>E-mail cím</FormLabel>
                <FormControl>
                  <Input placeholder="pelda@email.com" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jelszó</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {firebaseError && (
             <Alert variant="destructive" className="bg-red-500/10 border-red-500/50 text-red-700">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Hiba</AlertTitle>
                <AlertDescription>
                    {firebaseError}
                </AlertDescription>
            </Alert>
          )}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoginView ? 'Bejelentkezés' : 'Regisztráció'}
          </Button>
        </form>
      </Form>
      <p className="text-center text-sm text-muted-foreground">
        {isLoginView ? 'Nincs még fiókod?' : 'Már van fiókod?'}
        <Button variant="link" onClick={() => setIsLoginView(!isLoginView)} className="px-1">
          {isLoginView ? 'Regisztráció' : 'Bejelentkezés'}
        </Button>
      </p>
    </div>
  );
}
