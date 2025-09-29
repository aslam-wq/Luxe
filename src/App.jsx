
import './App.css'
import About from './components/About'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Values from "./components/Values";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ServiceDetail from "./components/ServiceDetail";
import Services from "./components/Services";
import { Routes, Route } from "react-router-dom";

function App() {
  

  return (
<>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Services />
              <Values />
              <Portfolio />
              <Contact />
              <Footer />
            </>
          }
        />
        {/* Fixed path to match Services navigate */}
        <Route path="/services/:id" element={<ServiceDetail />} />
      </Routes>
    </>
  );
}   

export default App
