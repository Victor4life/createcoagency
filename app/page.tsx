import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import CursorWater from "@/components/CursorWater";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import SelectedWork from "@/components/SelectedWork"
import Clients from "@/components/Clients";
import Team from "@/components/Team";
import Journal from "@/components/Journal";

export default function Home() {
  return (
    <main>
      <CursorWater />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Process />
      <SelectedWork />
      <Clients />
      <Team />
      <Journal />
    </main>
  );
}
