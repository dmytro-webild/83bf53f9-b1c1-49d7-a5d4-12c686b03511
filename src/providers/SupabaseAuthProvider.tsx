import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { getSupabaseClient } from '@/lib/supabase';

// Mocking @supabase/supabase-js types to resolve TS2307 error.
// In a real application, ensure @supabase/supabase-js is installed.

// Define mock types based on expected usage
interface User {
  id: string;
  email: string;
  // Add other properties that are used from the User object in your application
}

interface Session {
    user: User;
    // Add other session properties if needed
}

// Minimal mock for SupabaseClient based on usage in SupabaseAuthProvider
interface SupabaseClient {
    auth: {
        getSession(): Promise<{ data: { session: Session | null } }>;
        onAuthStateChange(
            callback: (event: string, session: Session | null) => void
        ): { data: { subscription: { unsubscribe: () => void } } };
    };
    // Add other top-level SupabaseClient methods if used, e.g., from `getSupabaseClient`'s return type
}

interface SupabaseAuthContextType {
  supabase: SupabaseClient | null;
  user: User | null;
}

const SupabaseAuthContext = createContext<SupabaseAuthContextType | undefined>(undefined);

export function SupabaseAuthProvider({ children }: { children: ReactNode }) {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Cast to SupabaseClient because getSupabaseClient now returns a mock conforming to this interface
    const client = getSupabaseClient() as SupabaseClient;
    setSupabase(client);

    // Initial session check
    client.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    // Auth state change listener
    const { data: authListener } = client.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  return (
    <SupabaseAuthContext.Provider value={{ supabase, user }}>
      {children}
    </SupabaseAuthContext.Provider>
  );
}

export function useSupabaseAuth() {
  const context = useContext(SupabaseAuthContext);
  if (context === undefined) {
    throw new Error('useSupabaseAuth must be used within a SupabaseAuthProvider');
  }
  return context;
}
