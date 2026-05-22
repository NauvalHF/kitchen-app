import HomePage from "@/components/HomePage";
import Navbar from "@/components/Navbar";
import RecipeCarousel from "@/components/RecepieCarousel";
import RecipePage from "@/components/RecipePage";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar/>
      <HomePage/>
      <RecipePage/>
    </div>
  );
}
