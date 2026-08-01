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
<span className="hero-tag">
🚀 NEXT GENERATION AI
</span>

<h1>
The Future of <br />
<span>Artificial Intelligence</span>
</h1>

<p>
Nexora AI helps businesses automate workflows,
improve productivity, and build intelligent
digital solutions powered by modern Artificial Intelligence.
</p>

<div className="hero-buttons">

<motion.button
className="primary-btn"
whileHover={{
scale: 1.08,
boxShadow: "0 0 35px #38bdf8",
}}
whileTap={{ scale: 0.95 }}
>
Get Started
</motion.button>

<motion.button
className="secondary-btn"
whileHover={{
scale: 1.08,
}}
whileTap={{ scale: 0.95 }}
>
Learn More
</motion.button>

</div>

</motion.div>

<motion.div
className="hero-image"
initial={{ opacity: 0, x: 80 }}
animate={{
opacity: 1,
x: 0,
y: [0, -12, 0],
}}
transition={{
opacity: { duration: 1 },
x: { duration: 1 },
y: {
duration: 4,
repeat: Infinity,
ease: "easeInOut",
},
}}
>
<img src={heroImage} alt="Nexora AI" />
</motion.div>

</div>

<div className="hero-stats">

{[
["250+", "Projects Completed"],
["98%", "Client Satisfaction"],
["24/7", "Support Available"],
["AI", "Powered Solutions"],
].map((item, index) => (

<motion.div
key={index}
className="stat-card"
whileHover={{
y: -12,
scale: 1.05,
}}
transition={{ duration: 0.3 }}
>
<h2>{item[0]}</h2>
<p>{item[1]}</p>
</motion.div>

))}

</div>

</section>
);
}

export default Hero;
