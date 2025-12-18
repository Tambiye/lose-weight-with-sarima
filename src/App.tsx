import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";
import Booking from "./components/pages/Booking";
import Contact from "./components/pages/Contact";
import Programs from "./components/pages/Programs";
import Testimonials from "./components/pages/Testimonials";
import  Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <Router>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/testimonials" element={<Testimonials />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
  