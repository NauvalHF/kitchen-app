"use client";
import { useMemo, useState } from "react";
import { usePremiumStatus } from "@/hooks/usePremiumStatus";
import RecipeCard from "./RecipeCard";
import { ALL_RECIPES } from "@/data/recipes";

export default function RecipeSection() {
  const { isPremium, user, loading, buyPremiumMock } = usePremiumStatus();

  if (loading)
    return <div className="text-center py-20">Loading platform...</div>;

  // Paywall Slice Logic
  const visibleRecipes = isPremium
    ? ALL_RECIPES.map((recipe) => ({ ...recipe, isPremium: false }))
    : ALL_RECIPES.slice(0, 6);
  console.log(visibleRecipes);
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Auth State Info Header */}
      <div className="mb-6 p-4 bg-muted/30 rounded-xl flex justify-between items-center text-sm">
        <span>
          Status: {user ? `Logged in (${user.email})` : "Not logged in"}
        </span>
        <span className="font-bold">
          {isPremium ? "👑 Premium Member" : "🆓 Free Account"}
        </span>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleRecipes.map((item) => (
          <RecipeCard isUserPremium={item.isPremium} key={item.id} recipe={item} />
        ))}
      </div>

      {/* Bottom Premium Gated Box */}
      {!isPremium && (
        <div className="mt-12 p-8 bg-muted text-center rounded-2xl border border-foreground/5">
          <h3 className="text-xl font-bold">Buka Seluruh Resep Rahasia</h3>
          <p className="text-foreground/60 my-2">
            Bayar sekali, akses selamanya tanpa batas.
          </p>

          {user ? (
            <button
              onClick={buyPremiumMock}
              className="mt-4 bg-secondary text-background px-6 py-3 rounded-xl font-bold hover:opacity-90"
            >
              Bayar Sekarang (Simulasi Rp 49k)
            </button>
          ) : (
            <p className="text-xs text-red-500 font-bold mt-4">
              Silahkan buat akun / login terlebih dahulu untuk membeli paket
              premium.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
