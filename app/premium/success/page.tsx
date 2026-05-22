"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { supabase } from "@/libs/supabase";
import { usePremiumStatus } from "@/hooks/usePremiumStatus";

function VerificationHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { refreshPremiumStatus } = usePremiumStatus();
  const [status, setStatus] = useState("Memproses verifikasi pembayaran...");

  useEffect(() => {
    const verifyPayment = async () => {
      const statusCode = searchParams.get("status_code");
      const transactionStatus = searchParams.get("transaction_status");
 
      if (statusCode === "200" || statusCode === "201" || transactionStatus === "settlement" || transactionStatus === "capture") {
         
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) { 
          await supabase
            .from("profiles")
            .upsert({ 
              id: session.user.id, 
              email: session.user.email, 
              is_premium: true 
            });
 
          await refreshPremiumStatus();
          setStatus("Pembayaran Sukses! Fitur Premium Anda Telah Aktif.");
           
          setTimeout(() => {
            router.push("/");
          }, 3000);
        } else {
          setStatus("Sesi user tidak ditemukan. Silahkan login kembali.");
        }
      } else {
        setStatus("Pembayaran belum selesai atau dibatalkan.");
      }
    };

    verifyPayment();
  }, [searchParams, supabase, refreshPremiumStatus, router]);

  return <p className="text-sm text-foreground/70">{status}</p>;
}

export default function PaymentSuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <div className="bg-muted/50 p-8 rounded-2xl border max-w-md w-full space-y-4">
        <h1 className="text-2xl font-black">🎉 Terima Kasih!</h1> 
        <Suspense fallback={<div>Loading status...</div>}>
          <VerificationHandler />
        </Suspense>
      </div>
    </div>
  );
}