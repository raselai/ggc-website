import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import ExperienceSection from "@/components/ExperienceSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark">
      <Hero />
      <TrustSection />
      <ExperienceSection />
    </main>
  );
}
