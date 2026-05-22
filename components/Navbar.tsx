"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../libs/supabase";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // 1. Get the current logged-in user on mount
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };

    fetchUser();

    // 2. Listen for auth changes (Login, Logout, Sign Up)
    // This keeps the Navbar in sync instantly across pages
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/auth");
    router.refresh();
  };
  return (
    <nav className="w-full bg-secondary border-b border-foreground/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-foreground">
          My Kitchen
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            href="#home"
            className="text-sm font-medium text-foreground/80 hover:text-muted transition-colors"
          >
            Home
          </Link>
          <Link
            href="#recipes"
            className="text-sm font-medium text-foreground/80 hover:text-muted transition-colors"
          >
            Menu
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-foreground/80 hover:text-muted transition-colors"
          >
            Contact
          </Link>
          <div className="flex items-center border-l border-foreground/10 ml-4 pl-4 gap-4">
            <ThemeToggle />
          </div>
          <div className="flex items-center gap-4 text-sm">
            {loading ? (
              <span className="text-foreground/40 text-xs">Memuat...</span>
            ) : user ? (
              <>
                {/* Show user email (or metadata name if available) */}
                <span className="font-medium text-foreground/80">
                  | Halo,{" "}
                  <strong className="text-foreground">
                    {user.email.split("@")[0]}
                  </strong>
                </span>

                <button
                  onClick={handleLogout}
                  className="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-xl hover:bg-red-100 transition-all"
                >
                  Keluar
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="bg-primary text-background px-4 py-2 rounded-xl font-bold hover:opacity-90 transition-all"
              >
                Masuk
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
