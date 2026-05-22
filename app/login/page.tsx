"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "../../libs/supabase";

export default function AuthPage() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const router = useRouter();
  const searchParams = useSearchParams();

  // If they came from clicking "Buy", send them back to checkout. Otherwise, send to homepage "/"
  const redirectTo = searchParams.get("redirectTo") || "/";

  // Clear messages when switching between Login and Register
  useEffect(() => {
    setMessage({ type: "", text: "" });
  }, [isRegistering]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    // Sanitize values to prevent hidden string/object casting issues
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password;

    if (!cleanEmail || !cleanPassword) {
      setMessage({
        type: "error",
        text: "Email dan password tidak boleh kosong.",
      });
      setLoading(false);
      return;
    }

    if (isRegistering) {
      // --- REGISTRATION LOGIC ---
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: cleanPassword,
        options: {
          emailRedirectTo:
            typeof window !== "undefined" ? window.location.origin : undefined,
        },
      });

      if (error) {
        setMessage({ type: "error", text: error.message });
        setLoading(false);
        return;
      }

      if (data?.session) {
        setMessage({
          type: "success",
          text: "Akun berhasil dibuat! Mengalihkan...",
        });
        setTimeout(() => {
          router.push(redirectTo);
          router.refresh();
        }, 1500);
      } else {
        setMessage({
          type: "success",
          text: "Registrasi sukses! Silahkan cek email Anda untuk konfirmasi akun.",
        });
        setLoading(false);
      }
    } else {
      // --- LOGIN LOGIC ---
      const { error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPassword,
      });

      if (error) {
        setMessage({ type: "error", text: error.message });
        setLoading(false);
        return;
      }

      setMessage({ type: "success", text: "Login berhasil! Mengalihkan..." });

      setTimeout(() => {
        router.push(redirectTo);
        router.refresh();
      }, 1000);
    }
  };

  return (
    <main className="max-w-md mx-auto mt-16 p-6 bg-background border border-foreground/10 rounded-2xl shadow-sm">
      {/* Tab Switcher Headers */}
      <div className="flex border-b border-foreground/5 mb-6 text-sm">
        <button
          onClick={() => setIsRegistering(false)}
          className={`flex-1 pb-3 font-bold transition-all ${
            !isRegistering
              ? "border-b-2 border-primary text-foreground"
              : "text-foreground/40"
          }`}
        >
          Masuk (Login)
        </button>
        <button
          onClick={() => setIsRegistering(true)}
          className={`flex-1 pb-3 font-bold transition-all ${
            isRegistering
              ? "border-b-2 border-primary text-foreground"
              : "text-foreground/40"
          }`}
        >
          Daftar Akun Baru
        </button>
      </div>

      {/* Dynamic Title Context */}
      <div className="mb-6">
        <h2 className="text-xl font-bold">
          {isRegistering ? "Buat akun kuliner Anda" : "Selamat datang kembali"}
        </h2>
        <p className="text-xs text-foreground/50 mt-1">
          {redirectTo.includes("checkout")
            ? "Silahkan masuk terlebih dahulu untuk melanjutkan pembayaran premium."
            : "Akses menu dan kelola profil resep Anda."}
        </p>
      </div>

      {/* Alert Messaging Status */}
      {message.text && (
        <div
          className={`p-3 rounded-xl text-xs font-medium mb-4 ${
            message.type === "error"
              ? "bg-red-50 text-red-600 border border-red-100"
              : "bg-emerald-50 text-emerald-700 border border-emerald-100"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Form Action */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-foreground/60 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl border border-foreground/10 text-sm focus:outline-none focus:border-primary bg-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-foreground/60 mb-1.5">
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl border border-foreground/10 text-sm focus:outline-none focus:border-primary bg-transparent"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-background p-3 rounded-xl font-bold text-sm hover:opacity-90 transition-all disabled:opacity-50 mt-2"
        >
          {loading
            ? "Memproses..."
            : isRegistering
              ? "Daftar Sekarang"
              : "Masuk Sistem"}
        </button>
      </form>
    </main>
  );
}
