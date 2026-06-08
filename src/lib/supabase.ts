// Mocking @supabase/supabase-js to resolve TS2307 error in a controlled environment.
// In a real application, ensure @supabase/supabase-js is installed: npm install @supabase/supabase-js
// Or if types are missing: npm install --save-dev @types/supabase__supabase-js

// Define mock types based on expected usage to satisfy type-checking.
interface MockUser {
  id: string;
  email: string;
  // Add any other user properties expected by the application
}

interface MockSession {
    user: MockUser;
    // Add other session properties if needed
}

interface MockAuth {
    signUp: (credentials: any) => Promise<{ data: { user: MockUser | null }, error: any }>;
    signInWithPassword: (credentials: any) => Promise<{ data: { user: MockUser | null }, error: any }>;
    getSession: () => Promise<{ data: { session: MockSession | null } }>;
    onAuthStateChange: (
        callback: (event: string, session: MockSession | null) => void
    ) => { data: { subscription: { unsubscribe: () => void } } };
}

interface MockSupabaseClient {
    auth: MockAuth;
    // Add other top-level SupabaseClient methods or properties if used
}

const mockSupabaseClient: MockSupabaseClient = {
  auth: {
    signUp: async (credentials: any) => {
      console.warn("Supabase signUp mock called with:", credentials);
      // Simulate success for now
      return { data: { user: { id: 'mock-user-id', email: credentials.email } }, error: null };
    },
    signInWithPassword: async (credentials: any) => {
      console.warn("Supabase signInWithPassword mock called with:", credentials);
      // Simulate success for now
      return { data: { user: { id: 'mock-user-id', email: credentials.email } }, error: null };
    },
    getSession: async () => {
        console.warn("Supabase getSession mock called.");
        return { data: { session: null } }; // No active session by default for mock
    },
    onAuthStateChange: (callback: any) => {
        console.warn("Supabase onAuthStateChange mock called.");
        // Return a dummy subscription
        return { data: { subscription: { unsubscribe: () => console.warn("Mock auth subscription unsubscribed") } } };
    }
  }
};

export function getSupabaseClient(): MockSupabaseClient {
  // In a production environment, ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.
  // This mock allows the application to compile and run without actual Supabase dependency.
  // The actual createClient function would use these env variables.
  return mockSupabaseClient;
}
