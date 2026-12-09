"use client";

import { useState } from "react";
import {
  Search,
  PlusSquare,
  Bell,
  UserRound,
  LogIn,
  UserPlus,
} from "lucide-react";

import { Button } from "@heroui/react";
import Logo from "../shared/Logo";
import AuthModal from "../auth/AuthModal";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
        <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between gap-3 px-3 md:h-[72px] md:px-5 xl:px-8">

          {/* Logo */}
          <div className="shrink-0 text-xl font-bold">
            <Logo />
          </div>

          {/* Guest Actions */}
          {!user && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsAuthOpen(true)}
                className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-[#7656D6]"
              >
                Sign in
                <LogIn size={18} />
              </button>

              <Link href="/sign-up">
                <Button
                  size="sm"
                  className="bg-[#7656D6] font-medium text-white"
                >
                  <UserPlus size={17} />
                  Get Started
                </Button>
              </Link>
            </div>
          )}

          {/* Logged-in User Actions */}
          {user && (
            <>
              {/* Search */}
              <div className="hidden h-10 max-w-[440px] flex-1 items-center gap-2 rounded-full border border-border px-4 md:flex">
                <Search size={18} className="text-muted" />

                <input
                  type="text"
                  placeholder="Search artists, posts..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
                />
              </div>

              <div className="flex items-center gap-2">
                {/* Create */}
                <Link href="/create">
                  <Button
                    size="sm"
                    className="hidden bg-[#7656D6] text-white md:flex"
                  >
                    <PlusSquare size={17} />
                    Create
                  </Button>
                </Link>

                {/* Notifications */}
                <button
                  type="button"
                  aria-label="Notifications"
                  className="rounded-full p-2 transition-colors hover:bg-surface-secondary"
                >
                  <Bell size={20} />
                </button>

                {/* Profile */}
                <button
                  type="button"
                  aria-label="Profile"
                  className="rounded-full p-2 transition-colors hover:bg-surface-secondary"
                >
                  <UserRound size={20} />
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </>
  );
}