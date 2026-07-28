import "../styles/About.css";
import { FaBullseye, FaEye, FaRocket } from "react-icons/fa";
import { motion } from "motion/react";

function About() {
return (
<section className="about" id="about">
<motion.div
className="about-left"
initial={{ opacity: 0, x: -80 }}
whileInView={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
>
<span>ABOUT NEXORA AI</span>

<h2>
Building The Next Generation
<br />
of AI Solutions
</h2>

<p>
Nexora AI is an AI agency focused on helping businesses automate
workflows, build intelligent software, and accelerate growth through
modern technology.
</p>

<div className="about-features">
<div className="feature">
<FaBullseye className="feature-icon" />
<div>
<h3>Our Mission</h3>
<p>
Deliver practical AI solutions that create real business value.
</p>
</div>
</div>

<div className="feature">
<FaEye className="feature-icon" />
<div>
<h3>Our Vision</h3>
<p>Become a trusted global AI technology partner.</p>
</div>
</div>

<div className="feature">
<FaRocket className="feature-icon" />
<div>
<h3>Innovation</h3>
<p>
We constantly build modern products using the latest AI
technologies.
</p>
</div>
</div>
</div>
</motion.div>

<motion.div
className="about-right"
initial={{ opacity: 0, x: 80 }}
whileInView={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
>
<motion.div
className="stat-card"
whileHover={{ scale: 1.05 }}
>
<h2>250+</h2>
<p>Projects</p>
</motion.div>

<motion.div
className="stat-card"
whileHover={{ scale: 1.05 }}
>
<h2>98%</h2>
<p>Client Satisfaction</p>
</motion.div>

<motion.div
className="stat-card"
whileHover={{ scale: 1.05 }}
>
<h2>24/7</h2>
<p>Support</p>
</motion.div>

<motion.div
className="stat-card"
whileHover={{ scale: 1.05 }}
>
<h2>AI</h2>
<p>Powered Solutions</p>
</motion.div>
</motion.div>
</section>
);
}

export default About;