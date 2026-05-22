"use client"
import { supabase } from "@/libs/supabase";
import { useEffect, useState, useCallback } from "react";


export function usePremiumStatus() {
  const [isPremium, setIsPremium] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { 
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) { 
        const { data, error } = await supabase
          .from("profiles")
          .select("is_premium")
          .eq("id", user.id)
          .single();

        if (data) {
          console.log(data.is_premium)
          setIsPremium(data.is_premium);
        }
      }
      setLoading(false);
    };

    checkUser();
 
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      checkUser();
    });

    return () => subscription.unsubscribe();
  }, []);
 
  const buyPremiumMock = async () => {
    if (!user) return alert("Please login first!");
    
    const { error } = await supabase
      .from("profiles")
      .update({ is_premium: true })
      .eq("id", user.id);

    if (!error) {
      setIsPremium(true);
      alert("Pembayaran Berhasil! Premium Unlocked.");
    }
  };
  const refreshPremiumStatus = useCallback(async () => {
    try { 
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session?.user) {
        setUser(null);
        setIsPremium(false);
        setLoading(false);
        return;
      }

      setUser(session.user);
 
      const { data: profile, error } = await supabase
        .from("profiles")
        .select("is_premium")
        .eq("id", session.user.id)
        .single();

      if (error) { 
        if (error.code === "PGRST116") {
          setIsPremium(false);
        } else {
          console.error("Error fetching premium status:", error.message);
        }
      } else if (profile) {
        setIsPremium(profile.is_premium || false);
      }
    } catch (err) {
      console.error("Unexpected error in usePremiumStatus:", err);
    } finally {
      setLoading(false);
    }
  }, [supabase]);
 
  useEffect(() => {
    refreshPremiumStatus();
 
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      refreshPremiumStatus();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [refreshPremiumStatus, supabase]);

  return { isPremium, user, loading, buyPremiumMock, refreshPremiumStatus };
}