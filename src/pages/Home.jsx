    import Navbar from "../components/Navbar";
    import Hero from "../components/Hero";
    import About from "../components/About";
    import Services from "../components/Services";
    import Gallery from "../components/Gallery";
    import Contact from "../components/Contact";

    function Home() {
    return (
        <>
        <Navbar />
        <Hero />
       <div className="sections-bg">
        <About />
        <Services />
        <Gallery />
      </div>

        <Contact />
        </>
    );
    }

    export default Home;