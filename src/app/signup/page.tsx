"use client";

import React, { useState } from 'react';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import Input from '@/components/form/Input';
import ButtonTextShift from '@/components/button/ButtonTextShift/ButtonTextShift';
import ReactLenis from 'lenis/react';

// Placeholder for Supabase client. In a real application, this would be configured securely
// with environment variables and potentially a dedicated utility file.
const supabase = {
  auth: {
    signUp: async ({ email, password }: { email: string, password: string }) => {
      console.log('Simulating Supabase sign-up:', { email, password });
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (email === 'test@example.com' && password === 'password123') {
        return { data: { user: { email } }, error: null };
      } else if (password.length < 6) {
        return { data: null, error: { message: 'Password too short' } };
      } else {
        return { data: { user: { email } }, error: null };
      }
    },
    signInWithPassword: async ({ email, password }: { email: string, password: string }) => {
      console.log('Simulating Supabase sign-in:', { email, password });
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (email === 'test@example.com' && password === 'password123') {
        return { data: { user: { email } }, error: null };
      } else {
        return { data: null, error: { message: 'Invalid credentials' } };
      }
    },
  },
};

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const validateEmail = (email: string) => {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2}))$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({ email, password });
    setLoading(false);

    if (error) {
      setError(error.message);
    } else if (data.user) {
      setMessage('Sign-up successful! Please check your email for confirmation.');
      setEmail('');
      setPassword('');
    } else {
      setError('An unexpected error occurred during sign-up.');
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      setError(error.message);
    } else if (data.user) {
      setMessage('Signed in successfully!');
      // Redirect or update UI for authenticated user
    } else {
      setError('An unexpected error occurred during sign-in.');
    }
  };

  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="aurora"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingInline
            brandName="AirPro HVAC"
            navItems={[
              { name: "Services", id: "services" },
              { name: "About", id: "about" },
              { name: "Testimonials", id: "testimonials" },
              { name: "Contact", id: "contact" },
              { name: "Sign Up", id: "/signup" }
            ]}
            button={{ text: "Get a Quote", href: "#contact" }}
            animateOnLoad={false}
          />
        </div>

        <div className="flex min-h-[calc(100vh-80px)] items-center justify-center p-4">
          <div className="w-full max-w-md rounded-lg p-8 shadow-lg backdrop-blur-sm bg-card/70 border border-border/20 text-foreground">
            <h2 className="text-center text-3xl font-bold mb-6">Create Your Account</h2>
            <p className="text-center text-muted-foreground mb-8">Sign up or log in to manage your HVAC services.</p>

            {error && <p className="text-red-500 text-center mb-4">{error}</p>}
            {message && <p className="text-green-500 text-center mb-4">{message}</p>}

            <form className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={setEmail}
                  required
                  className="w-full"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={setPassword}
                  required
                  className="w-full"
                />
              </div>
              <ButtonTextShift
                text={loading ? 'Loading...' : 'Sign Up'}
                onClick={handleSignUp}
                disabled={loading}
                className="w-full bg-primary-cta text-primary-foreground hover:bg-primary-cta/90 transition-colors"
                type="submit"
              />
              <ButtonTextShift
                text={loading ? 'Loading...' : 'Sign In'}
                onClick={handleSignIn}
                disabled={loading}
                className="w-full bg-secondary-cta text-secondary-foreground hover:bg-secondary-cta/90 transition-colors"
                type="submit"
              />
            </form>
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
