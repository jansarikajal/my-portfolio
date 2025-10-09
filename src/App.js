import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
// import Projects from "./components/Projects";
// import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectsSection from "./components/ProjectsSection";
import ServicesSection from "./components/ServicesSection";
import Industries from "./components/Industries";

function App() {
  return (
    // <div className="App font-sans">
      // <Navbar />
      // <Hero />
      // <ProjectsSection/>
      // <About />
      // <ServicesSection/>
      // <Industries/>
      //  <Projects />
      // <Skills />
      // <Contact />
      // <Footer /> 
    // </div>
    // <div className="flex flex-col min-h-screen bg-[#EAF2FA]">
    <div className="bg-[#EAF2FA]">
        <Navbar />
      {/* Main Content */}

      <main className="flex-grow mr-[200px] ml-[200px] ">
        {/* your sections go here */}
        <Hero />
        <ProjectsSection/>
        <About />
        <ServicesSection/>
        <Industries/>
      </main>

      {/* Footer */}
      <Footer />
    </div>
    
  );
}

export default App;
