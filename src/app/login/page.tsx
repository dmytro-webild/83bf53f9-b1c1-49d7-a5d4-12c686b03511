"use client";

import { useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import Input from "@/components/form/Input";
import ButtonBounceEffect from "@/components/button/ButtonBounceEffect/ButtonBounceEffect";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLogin, setIsLogin] = useState(true); // true for login, false for signup
  const router = useRouter();
  const supabase = createClientComponentClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = isLogin
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${location.origin}/auth/callback`, // Assuming you have a callback route for email confirmation
          },
        });

    if (error) {
      setError(error.message);
    } else {
      // Redirect to home or dashboard after successful login/signup
      router.push("/");
      router.refresh(); // Refresh session
    }
    setLoading(false);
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
      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8 bg-background">
        <div className="w-full max-w-md p-8 space-y-6 rounded-lg shadow-xl bg-card">
          <h2 className="text-2xl font-bold text-center text-foreground">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-center text-muted-foreground">
            {isLogin ? "Sign in to your account" : "Sign up to get started"}
          </p>
          <form onSubmit={handleAuth} className="space-y-4">
            <Input
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="Email"
              required
              ariaLabel="Email address"
            />
            <Input
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="Password"
              required
              ariaLabel="Password"
            />
            <ButtonBounceEffect
              type="submit"
              text={isLogin ? "Sign In" : "Sign Up"}
              disabled={loading}
              className="w-full"
            />
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </form>
          <div className="text-center text-sm">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null); // Clear errors when toggling form
              }}
              className="font-medium text-primary-cta hover:underline"
            >
              {isLogin
                ? "Don't have an account? Sign Up"
                : "Already have an account? Sign In"}
            </button>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
