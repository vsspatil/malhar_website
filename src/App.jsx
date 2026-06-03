import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import About from "./Components/About";
import Gallery from "./Components/Gallery";
import Hiring from "./Components/Hiring";
import Ad from "./Components/Ad";
import Testimonials from "./Components/Testimonials";
import ScrollToTop from "./Components/ScrollToTop";

import FloatingContactButton from "./Components/FloatingContactButton";



function App() {
  return (
    <>
      {/* COMMON NAVBAR */}
      <Navbar />
 <ScrollToTop />
      {/* PAGE ROUTES */}
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Home />} />
        <Route path="/hiring" element={<Hiring />} />
 <Route path="/gallery" element={<Gallery />} />
 <Route path="/ad" element={<Ad />} />
        {/* Home page */}
        <Route path="/home" element={<Home />} />
        <Route path="/testimonials" element={<Testimonials />} />

        {/* Contact page */}
        <Route path="/contact" element={<Contact />} />
<Route path="/about" element={<About />} />
        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
<FloatingContactButton />
      {/* COMMON FOOTER */}
      <Footer />
    </>
  );
}

export default App;
