import "./App.css";
import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import LoadingScreen from "./components/LoadingScreen";
import ParticlesBackground from "./components/ParticlesBackground";
import CursorGlow from "./components/CursorGlow";

import Statistics from "./pages/Statistics";
import Navbar from "./components/Navbar";
import AIAssistant from "./components/AIAssistant";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./pages/Hero";
import Pricing from "./pages/Pricing";
import Services from "./components/Services";
import About from "./pages/About";
import WhyChoose from "./pages/WhyChoose";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import Portfolio from "./pages/Portfolio";

function App() {

const [loading, setLoading] = useState(true);

useEffect(() => {

AOS.init({
duration: 1000,
once: true,
});

const timer = setTimeout(() => {
setLoading(false);
}, 1800);

return () => clearTimeout(timer);

}, []);

if (loading) {
return <LoadingScreen />;
}

return (
<>
<AIAssistant />
<ScrollProgress />
<CursorGlow />
<ParticlesBackground />

<Navbar />
<Hero />
<Services />
<About />
<WhyChoose />
<Statistics />
<Portfolio />
<Pricing />
<Testimonials />
<Contact />
<Footer />
</>
);
}

export default App;
