import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";
import About from "./components/About";
import Hero from "./components/Hero";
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
import LoadingScreen from "./components/LoadingScreen";
import NetworkError from "./components/NetworkError"; 
import FAQPage from "./components/FAQPage"; // Import the FAQPage component

function App() {
  const [loading, setLoading] = useState(true);
  const [networkError, setNetworkError] = useState(false);

  useEffect(() => {
    const checkNetwork = async () => {
      try {
        // Try pinging your own domain or an API route
        const response = await fetch(window.location.origin, { mode: "no-cors" });
        if (!response) throw new Error("Network issue");
        setNetworkError(false);
      } catch (err) {
        setNetworkError(true);
      } finally {
        // Simulate loading time
        setTimeout(() => setLoading(false), 1500);
      }
    };

    checkNetwork();
  }, []);

  const handleRetry = () => {
    setNetworkError(false);
    setLoading(true);
    window.location.reload();
  };

  if (loading) return <LoadingScreen />;
  if (networkError) return <NetworkError onRetry={handleRetry} />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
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
              <FAQPage />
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
    </motion.div>
  );
}

export default App;
