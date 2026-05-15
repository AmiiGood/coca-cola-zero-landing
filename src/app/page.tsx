import { Navbar, Footer } from "@/components/layout";
import { Hero } from "@/components/sections/hero";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { Features } from "@/components/sections/features";
import { Lifestyle } from "@/components/sections/lifestyle";
import { Interactive } from "@/components/sections/interactive";
import { Testimonials } from "@/components/sections/testimonials";
import { FinalCTA } from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <ProductShowcase />
        <Features />
        <Lifestyle />
        <Interactive />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}