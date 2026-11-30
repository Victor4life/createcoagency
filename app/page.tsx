import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import CursorWater from "@/components/CursorWater";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";

export default function Home() {
  return (
    <main>
      <CursorWater />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Process />
    </main>
  );
}
