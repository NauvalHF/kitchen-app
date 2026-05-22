"use client";
import { usePremiumStatus } from "@/hooks/usePremiumStatus";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "../../libs/supabase";

export default function PremiumHubPage() {
  const { isPremium, user, loading,refreshPremiumStatus } = usePremiumStatus();
  const router = useRouter();
  const [paymentLoading, setPaymentLoading] = useState(false);

  if (loading) {
    return (
      <div className="text-center py-20 text-sm text-foreground/50">
        Memuat halaman...
      </div>
    );
  }

  // STATE A: Already Paid / Premium User
  if (user && isPremium) {
    return (
      <main className="max-w-xl mx-auto mt-16 p-8 bg-background border border-emerald-500/30 rounded-3xl text-center shadow-lg">
        <div className="text-5xl mb-4">👑</div>
        <h2 className="text-2xl font-bold text-emerald-600">
          Selamat Datang di Premium Club!
        </h2>
        <p className="text-sm text-foreground/60 mt-2 max-w-sm mx-auto">
          Akun Anda ({user.email}) aktif dengan akses seumur hidup. Semua resep
          rahasia kini terbuka untuk Anda.
        </p>

        <div className="mt-8 p-4 bg-emerald-50 rounded-2xl text-left border border-emerald-100">
          <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
            Benefit Aktif:
          </h4>
          <ul className="text-xs text-emerald-900 space-y-1.5 list-disc pl-4 font-medium">
            <li>Akses penuh ke menu utama & premium</li>
            <li>Panduan takaran bahan presisi & rahasia dapur</li>
            <li>Bebas iklan selamanya</li>
          </ul>
        </div>

        <button
          onClick={() => router.push("/")}
          className="mt-8 w-full bg-emerald-600 text-white p-3 rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-md"
        >
          Mulai Jelajahi Resep Premium
        </button>
      </main>
    );
  }

  // STATE B: Guest or Regular User -> Execute Real Midtrans Popup
  const handlePaymentAction = async () => {
    if (!user) {
      router.push("/login?redirectTo=/premium");
      return;
    }

    setPaymentLoading(true);

    try {
      // 1. Fetch transaction token from our secure server route
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: `PREMIUM-${user.id.slice(0, 8)}-${Date.now()}`,
          grossAmount: 49000,
          customerEmail: user.email,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memproses pembayaran");

      // 2. Trigger the Midtrans Snap UI overlay modal
      // @ts-ignore
      window.snap.pay(data.token, {
        onSuccess: async function (result: any) {
          console.log("Midtrans payment success data:", result);

          const { error } = await supabase.from("profiles").upsert({
            id: user.id,
            email: user.email,
            is_premium: true,
          });

          if (error) {
            console.error("Supabase Error:", error);
            alert(`Gagal update database: ${error.message}`);
            return;
          }

          // 2. CRITICAL FIX: Tell your custom hook state to pull the new data right now
          await refreshPremiumStatus();

          // 3. Clear Next.js server cache layout
          router.refresh();

          alert("Pembayaran Sukses! Fitur premium aktif.");

          // 2. Clear router data layout cache and force refresh
          router.refresh();
        },
        onPending: function () {
          alert("Menunggu penyelesaian pembayaran Anda.");
        },
        onError: function () {
          alert("Pembayaran gagal. Silahkan coba kembali.");
        },
        onClose: function () {
          alert("Anda menutup halaman pembayaran.");
        },
      });
    } catch (error: any) {
      alert(error.message);
    } finally {
      setPaymentLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto mt-12 px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      {/* Left Pitch Column */}
      <div className="space-y-6 p-2">
        <div>
          <span className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            Upgrade Akses
          </span>
          <h1 className="text-3xl font-black tracking-tight mt-3">
            Buka Rahasia Dapur Kuliner Komersial
          </h1>
          <p className="text-sm text-foreground/60 mt-2">
            Dapatkan takaran resep rahasia anti-gagal yang digunakan oleh koki
            restoran ternama untuk usaha kuliner Anda.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3 items-start">
            <span className="text-xl">✨</span>
            <div>
              <h4 className="text-sm font-bold">Rasio Bahan Akurat</h4>
              <p className="text-xs text-foreground/50">
                Takaran gramasi presisi untuk porsi jualan skala besar.
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-xl">💡</span>
            <div>
              <h4 className="text-sm font-bold">Tips Tahan Lama</h4>
              <p className="text-xs text-foreground/50">
                Cara memproses bumbu biar awet berminggu-minggu tanpa pengawet.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Invoice Column */}
      <div className="bg-background border border-foreground/10 rounded-3xl p-6 shadow-sm sticky top-6">
        <h3 className="text-lg font-bold mb-4">Detail Pembayaran</h3>

        <div className="bg-muted/50 rounded-2xl p-4 mb-6 space-y-3 text-xs">
          <div className="flex justify-between">
            <span className="text-foreground/50">Item</span>
            <span className="font-semibold">Lifetime Premium Pass</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/50">Status Akun</span>
            <span
              className={`font-bold ${user ? "text-amber-600" : "text-foreground/40"}`}
            >
              {user ? `Terhubung (${user.email})` : "Belum Masuk Akun"}
            </span>
          </div>
          <hr className="border-foreground/5" />
          <div className="flex justify-between text-sm font-bold pt-1">
            <span>Total Bayar</span>
            <span className="text-secondary text-base">Rp 49.000</span>
          </div>
        </div>

        <button
          onClick={handlePaymentAction}
          disabled={paymentLoading}
          className="w-full bg-primary text-foreground p-3.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          {paymentLoading ? (
            "Memproses Sesi Aman..."
          ) : !user ? (
            "Login Untuk Membeli"
          ) : (
            <>
              <span>💳</span> Bayar Sekarang
            </>
          )}
        </button>

        <p className="text-[10px] text-center text-foreground/40 mt-4 leading-relaxed">
          Sistem menggunakan Midtrans Payment Gateway. Pembayaran instan via
          QRIS, BCA, Mandiri, & Gopay.
        </p>
      </div>
    </main>
  );
}
