import { LandingHero } from "@/components/landing/landing-hero"
import { LandingFeatures } from "@/components/landing/landing-features"
import { LandingShowcase } from "@/components/landing/landing-showcase"
import { LandingCTA } from "@/components/landing/landing-cta"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <LandingHero />
      <LandingFeatures />
      <LandingShowcase />
      <LandingCTA />
    </div>
  );
}
