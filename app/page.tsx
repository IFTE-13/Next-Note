import Features from "@/app/_components/features";
import CallToAction from "@/app/_components/call-to-action";
import Footer from "@/app/_components/footer";
import { HeroHeader } from "@/app/_components/header";
import Hero from "@/app/_components/hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <CallToAction />
      <Footer />
    </main>
  );
}
