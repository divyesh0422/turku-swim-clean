import Hero from "../components/sections/Hero";
import Courses from "../components/sections/Courses";
import Pools from "../components/sections/Pools";
import MapSection from "../components/sections/MapSection";
import About from "../components/sections/About";
import Testimonials from "../components/sections/Testimonials";
import FAQ from "../components/sections/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <Courses />
      <Pools />
      <MapSection />
      <About />
      <Testimonials />
      <FAQ />
    </main>
  );
}
