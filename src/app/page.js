 import About from "@/components/About";
import Contact from "@/components/contact";
import Footer from "@/components/Footer";
import Home from "@/components/Home";
import Navbar from "@/components/Navbar";
import Projects from "@/components/projects";
import Skills from "@/components/Skills";

export default function page() {
  return (
    <>
      <Navbar />
       
       <Home/>
       <About/>
         <Skills />
         <Projects />
         <Contact />  
         <Footer />
       
    </>
  );
}

 