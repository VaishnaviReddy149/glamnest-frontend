import HeroSection from "@/components/HeroSection"
import CategoriesSection from "@/components/CategoriesSection"
import FeaturedSalons from "@/components/FeaturedSalons"
import HowItWorks from "@/components/HowItWorks"

export default function Home() {
  return (
    <main style={{ display: "flex", flexDirection: "column" }}>
      <HeroSection />
      <CategoriesSection />
      <FeaturedSalons />
      <HowItWorks />
    </main>
  )
}