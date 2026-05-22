import Link from "next/link";

interface RecipeProps {
  recipe: {
    id: number;
    title: string;
    category: string;
    time: string;
    difficulty: string;
    isPremium: boolean;
    image: string;
    slug: string;
  };
}

export default function RecipeCard({ recipe }: RecipeProps) {
  return (
    <div className="group bg-muted/40 rounded-2xl overflow-hidden border border-foreground/5 hover:border-foreground/10 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col h-full">
      
      {/* Image Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Absolute Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-black uppercase tracking-wider bg-background/80 text-foreground backdrop-blur-md px-2.5 py-1 rounded-md border border-foreground/5">
            {recipe.category}
          </span>
          
          {recipe.isPremium && (
            <span className="text-[10px] font-black uppercase tracking-wider bg-secondary text-background px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1">
              ⭐ Premium
            </span>
          )}
        </div>

        {/* Locked Hover Screen overlay for Premium Recipes */}
        {recipe.isPremium && (
          <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="bg-foreground text-background dark:bg-dark-foreground dark:text-dark-background font-bold text-xs px-4 py-2 rounded-xl shadow-lg">
              🔒 Unlock Recipe
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div className="space-y-2">
          {/* Quick Meta Grid */}
          <div className="flex items-center gap-3 text-xs text-foreground/60 font-semibold">
            <span>⏱️ {recipe.time}</span>
            <span className="h-3 w-[1px] bg-foreground/10" />
            <span>🔥 {recipe.difficulty}</span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg text-foreground tracking-tight line-clamp-2 group-hover:text-secondary transition-colors leading-snug">
            {recipe.title}
          </h3>
        </div>

        {/* CTA Button Link */}
        <div className="pt-4">
          <Link
            href={recipe.isPremium ? "/premium" : `/recipes/${recipe.slug}`}
            className="block text-center w-full bg-foreground text-background dark:bg-dark-foreground dark:text-dark-background group-hover:bg-secondary group-hover:text-background text-sm font-bold py-2.5 rounded-xl transition-all active:scale-[0.98]"
          >
            {recipe.isPremium ? "Get Premium Access" : "Read Recipe"}
          </Link>
        </div>
      </div>

    </div>
  );
}