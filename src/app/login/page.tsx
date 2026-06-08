"use client";

import React, { useState } from "react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ButtonHoverMagnetic from "@/components/button/ButtonHoverMagnetic/ButtonHoverMagnetic";
import { Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (email: string) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2}$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Simulate database integration / authentication call
    console.log("Attempting login with:", { email, password });
    // In a real application, you would send this to your backend API
    try {
      // const response = await fetch('/api/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password }),
      // });
      // const data = await response.json();

      // if (response.ok) {
      //   console.log('Login successful:', data);
      //   // Redirect to dashboard or home page
      //   window.location.href = '/'; 
      // } else {
      //   setError(data.message || 'Login failed. Please check your credentials.');
      // }
      
      // For demonstration:
      if (email === "test@example.com" && password === "password") {
        console.log("Login successful!");
        alert("Login successful!");
        window.location.href = '/'; // Redirect on success
      } else {
        setError("Invalid email or password.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error(err);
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
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="AirPro HVAC"
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" },
            { name: "Login", id: "/login" }
          ]}
          button={{ text: "Get a Quote", href: "#contact" }}
          animateOnLoad={false}
        />
      </div>
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center p-4">
        <div className="w-full max-w-md rounded-lg p-8 shadow-lg backdrop-blur-md bg-card/70 border border-primary-cta/20">
          <h2 className="mb-6 text-center text-3xl font-bold text-foreground">Login</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-accent" size={18} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full rounded-md border border-primary-cta/30 bg-background-accent py-2 pl-10 pr-4 text-foreground focus:border-primary-cta focus:ring-primary-cta outline-none"
                  placeholder="your@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-label="Email Address"
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-accent" size={18} />
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="w-full rounded-md border border-primary-cta/30 bg-background-accent py-2 pl-10 pr-4 text-foreground focus:border-primary-cta focus:ring-primary-cta outline-none"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  aria-label="Password"
                />
              </div>
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <ButtonHoverMagnetic
              text="Login"
              type="submit"
              className="w-full !py-3 !text-lg !font-semibold"
              textClassName="!text-foreground"
              ariaLabel="Login button"
            />
          </form>
        </div>
      </div>
    </ThemeProvider>
  );
}