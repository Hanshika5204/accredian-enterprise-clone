import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Specializations from "./components/Specializations";
import HowItWorks from "./components/HowItWorks";
import Analytics from "./components/Analytics";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Specializations />
      <HowItWorks />
      <Analytics />
      <Testimonials />
      <Contact />
    </>
  );
}
