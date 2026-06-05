"use client";

import React, { useState } from "react";
import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import Input from "@/components/form/Input";
import ButtonShiftHover from "@/components/button/ButtonShiftHover/ButtonShiftHover";
import FooterMedia from "@/components/sections/footer/FooterMedia";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const validate = () => {
    const newErrors: {
      email?: string;
      password?: string;
      confirmPassword?: string;
    } = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!confirmPassword) newErrors.confirmPassword = "Confirm password is required";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log("Signup data:", { email, password });
      // Here you would typically send data to an API
      alert("Signup successful! (Simulated)");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setErrors({});
    } else {
      alert("Please correct the errors in the form.");
    }
  };

  const navItems = [
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Contact", id: "contact" },
    { name: "Login", id: "/login" },
    { name: "Sign Up", id: "/signup" }
  ];

  const footerColumns = [
    {
      title: "Services",      items: [
        { label: "AC Installation", href: "#services" },
        { label: "Heating Systems", href: "#services" },
        { label: "Maintenance Plans", href: "#services" },
        { label: "Emergency Repairs", href: "#services" },
      ],
    },
    {
      title: "Company",      items: [
        { label: "About Us", href: "#about" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Contact",      items: [
        { label: "(555) 987-6543", href: "tel:5559876543" },
        { label: "info@airprohvac.com", href: "mailto:info@airprohvac.com" },
        { label: "Austin, TX" },
      ],
    },
  ];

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
            navItems={navItems}
            button={{ text: "Get a Quote", href: "#contact" }}
            animateOnLoad={false}
          />
        </div>

        <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8 bg-background text-foreground">
          <div className="w-full max-w-md p-8 space-y-6 rounded-lg shadow-md bg-card border border-border">
            <h1 className="text-3xl font-bold text-center">Sign Up</h1>
            <p className="text-center text-sm text-muted-foreground">
              Create your account to get started.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={setEmail}
                  required
                  ariaLabel="Email address"
                  className="w-full"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={setPassword}
                  required
                  ariaLabel="Password"
                  className="w-full"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  required
                  ariaLabel="Confirm password"
                  className="w-full"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
              <ButtonShiftHover
                type="submit"
                text="Sign Up"
                className="w-full justify-center"
              />
            </form>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <a href="/login" className="text-primary-cta hover:underline">
                Login
              </a>
            </p>
          </div>
        </main>

        <div id="footer" data-section="footer">
          <FooterMedia
            logoText="AirPro HVAC"
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/hvac/img-10.jpg"
            imageAlt="HVAC technician inspecting equipment"
            columns={footerColumns}
            copyrightText="© 2026 | AirPro HVAC"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
