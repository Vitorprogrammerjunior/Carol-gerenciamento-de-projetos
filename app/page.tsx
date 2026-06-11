import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Charter } from "@/components/Charter";
import { Eap } from "@/components/Eap";
import { Pert } from "@/components/Pert";
import { SCurve } from "@/components/SCurve";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Charter />
      <Eap />
      <Pert />
      <SCurve />
      <Footer />
    </main>
  );
}
