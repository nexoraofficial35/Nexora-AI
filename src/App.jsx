import "./App.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import ParticlesBackground from "./components/ParticlesBackground";

import Statistics from "./pages/Statistics";
import Navbar from "./components/Navbar";
import Hero from "./pages/Hero";
import Services from "./components/Services";
import About from "./pages/About";
import WhyChoose from "./pages/WhyChoose";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import Portfolio from "./pages/Portfolio";

function App() {
useEffect(() => {
AOS.init({
duration: 1000,
once: true,
});
}, []);

return (
<>
<ParticlesBackground />
<Navbar />
<Hero />
<Services />
<About />
<Statistics />
<Portfolio />
<WhyChoose />
<Testimonials />
<Contact />
<Footer />
</>
);
}

export default App;
