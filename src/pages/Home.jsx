import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Testimonios from "../components/Testimonios";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import ChatbotBubble from "../components/ChatbotBubble";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="sections-bg">
        <About />
        <Services />
        <Testimonios />
        <Gallery />
      </div>
      <Contact />
      <ChatbotBubble />
    </>
  );
}

export default Home;