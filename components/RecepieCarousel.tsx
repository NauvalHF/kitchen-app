"use client"
import { useState, useEffect } from "react";

const CAROUSEL_IMAGES = [
  { id: 1, url: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=600&auto=format&fit=crop", title: "Sambal Nusantara" },
  { id: 2, url: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop", title: "Premium Dessert" },
  { id: 3, url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop", title: "Healthy Bowls" },
];

export default function CompactCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === CAROUSEL_IMAGES.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const getCardStyles = (index: number) => {
    const total = CAROUSEL_IMAGES.length;
     
    let position = index - current;
    if (position < -1) position += total;
    if (position > 1) position -= total;

    if (position === 0) { 
      return "z-30 opacity-100 scale-100 translate-x-0 cursor-pointer";
    } else if (position === 1) { 
      return "z-10 opacity-40 scale-80 translate-x-12 md:translate-x-16 pointer-events-none";
    } else if (position === -1) { 
      return "z-10 opacity-40 scale-80 -translate-x-12 md:-translate-x-16 pointer-events-none";
    }
    
    return "z-0 opacity-0 scale-75 pointer-events-none";
  };

  return (
    <div className="relative w-full max-w-sm aspect-square flex items-center justify-center select-none h-[320px] md:h-[380px]">
       
      {CAROUSEL_IMAGES.map((img, index) => {
        const cardStyleClasses = getCardStyles(index);
        
        return (
          <div
            key={img.id}
            onClick={() => setCurrent(index)}
            className={`absolute w-[75%] aspect-square bg-muted rounded-2xl overflow-hidden shadow-2xl border border-foreground/5 transition-all duration-700 ease-out ${cardStyleClasses}`}
          >
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-full object-cover pointer-events-none" 
            />
             
            <div className={`absolute bottom-0 inset-x-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent p-4 pt-12 transition-opacity duration-500 ${index === current ? "opacity-100" : "opacity-0"}`}>
              <p className="text-xs font-bold text-foreground tracking-wide text-center">{img.title}</p>
            </div>
          </div>
        );
      })}

      {/* Slide Dots */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-40 flex gap-2">
        {CAROUSEL_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current ? "w-6 bg-secondary" : "w-1.5 bg-foreground/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}