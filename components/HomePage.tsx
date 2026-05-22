import Link from "next/link";
import CompactCarousel from "./RecepieCarousel";

export default function HomePage() {
  return (
    <section id="home" className="min-h-[85vh] flex items-center bg-background px-6 py-12">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Explanation Text */}
        <div className="space-y-6 text-left order-2 md:order-1">
          <span className="text-xs font-black tracking-widest text-secondary uppercase bg-secondary/10 px-3 py-1 rounded-md">
            Secret Recipe Hub
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground leading-tight">
            Masak Premium <br />
            <span className="text-secondary">Tanpa Ribet.</span>
          </h1>
          <p className="text-base md:text-lg text-foreground/70 font-medium leading-relaxed max-w-xl">
            Selamat datang! Ini adalah platform resep digital eksklusif di mana kamu bisa belajar rahasia dapur cafe bintang 5, tips baking anti-gagal, hingga resep kuliner nusantara pilihan. 
          </p>
          <div className="pt-2">
            <Link 
              href="#recipes" 
              className="inline-block bg-foreground text-background font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all hover:bg-secondary hover:text-background active:scale-95"
            >
              Find More
            </Link>
          </div>
        </div>

        {/* Right Side: Simple Image Box Example */}
        <div className="order-1 md:order-2 flex justify-center w-full">
          <CompactCarousel />
        </div>

      </div>
    </section>
  );
}