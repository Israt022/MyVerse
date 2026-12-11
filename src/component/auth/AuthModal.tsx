"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";

type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
};
import { Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { authClient, signIn } from "@/lib/auth-client";
import { toast } from "react-toastify";

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      // Better Auth handles the OAuth redirect automatically.
      // After Google auth, the user is redirected back to callbackURL.
      await signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch {
      // setErrors({ general: "Google sign-in failed. Please try again." });
      setIsGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    console.log({ email, password });

    const result = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/",
    });

    if (result?.error) {
      toast.error(result.error.message || "Login failed!");
      return;
    }

    toast.success("Login successful!");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/50 backdrop-blur-sm"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
        >
          <X size={20} />
        </button>

        <div className="mb-6 text-center">
          <h2
            id="auth-modal-title"
            className="text-2xl font-semibold"
          >
            Welcome to MyVerse
          </h2>

          <p className="mt-2 text-sm text-muted">
            Sign in to connect with creative minds.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-2">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[#7656D6]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <div className="relative">

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
                className="w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[#7656D6]"
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-3.5 text-slate-400"
              >
                {
                  showPassword
                    ?
                    <EyeOff size={20} />
                    :
                    <Eye size={20} />
                }
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#7656D6] py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Sign In
          </button>
        </form>
        {/* Google sign-in */}
        <button
          id="signup-google"
          type="button"
          className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-background font-medium transition-colors hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-60"
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading}
        >
          {isGoogleLoading ? (
            <>
              <span
                className="spinner"
                style={{
                  borderTopColor: "var(--color-brand-500)",
                  borderColor: "var(--color-border)",
                }}
              />
              Redirecting to Google…
            </>
          ) : (
            <>
              <Icon icon="devicon:google" width="19" />
              Continue with Google
            </>
          )}
        </button>

        <p className="mt-5 text-center text-sm text-muted">
          Don't have an account?{" "}
          <Link
            href={'/sign-up'}
          >
            <button
              type="button"
              className="font-semibold text-[#7656D6] hover:underline"
            >
              Sign Up
            </button>
          </Link>
        </p>
      </div>
    </div>
  );
}