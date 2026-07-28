import "../styles/Hero.css";
import heroImage from "../assets/hero.png";
import { motion } from "motion/react";

function Hero() {
return (
<section id="home" className="hero">
<div className="hero-content">

<motion.div
className="hero-text"
initial={{ opacity: 0, x: -80 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8 }}
>
<h1>
The Future of <br />
<span>Artificial Intelligence</span>
</h1>

<p>
Nexora AI helps businesses automate workflows,
improve productivity, and build intelligent
digital solutions powered by modern AI.
</p>

<div className="hero-buttons">
<motion.button
className="primary-btn"
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
>
Get Started
</motion.button>

<motion.button
className="secondary-btn"
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
>
Learn More
</motion.button>
</div>
</motion.div>

<motion.div
className="hero-image"
initial={{ opacity: 0, x: 80 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 1 }}
>
<img src={heroImage} alt="Nexora AI" />
</motion.div>

</div>

<div className="hero-stats">

<div className="stat-card">
<h2>250+</h2>
<p>Projects Completed</p>
</div>

<div className="stat-card">
<h2>98%</h2>
<p>Client Satisfaction</p>
</div>

<div className="stat-card">
<h2>24/7</h2>
<p>Support Available</p>
</div>

<div className="stat-card">
<h2>AI</h2>
<p>Powered Solutions</p>
</div>

</div>
</section>
);
}

export default Hero;