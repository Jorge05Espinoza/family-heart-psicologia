import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Enfoque from "../components/Enfoque";
import CtaBand from "../components/CtaBand";
import Testimonios from "../components/Testimonios";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import CookieBanner from "../components/CookieBanner";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Enfoque />
      <CtaBand />
      <Testimonios />
      <FAQ />
      <Contact />
      <CookieBanner />
    </>
  );
}

export default Home;