import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { AppScreenshots } from "@/components/app-screenshots";
import { DownloadSection } from "@/components/download";
import { Footer } from "@/components/footer";
import { FloatingElements } from "@/components/floating-elements";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden">
      <FloatingElements />
      <Header />
      <Hero />
      <Features />
      <div id="screenshots">
        <AppScreenshots />
      </div>
      <DownloadSection />
      <Footer />
    </main>
  );
}
