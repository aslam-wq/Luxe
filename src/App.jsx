import "./App.css";
import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Values from "./components/Values";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ServiceDetail from "./components/ServiceDetail";
import Services from "./components/Services";
import { Routes, Route } from "react-router-dom";
import WhatWeDo from "./components/Navbar/WhatWeDo";
import Markets from "./components/Navbar/Markets";
import Solutions from "./components/Navbar/Solutions";
import Insights from "./components/Navbar/Insights";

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
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/what-we-do" element={<WhatWeDo />} />
        <Route path="/markets" element={<Markets />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/insights" element={<Insights />} />
      </Routes>
    </>
  );
}

export default App;
