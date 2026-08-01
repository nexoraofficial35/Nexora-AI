import "../styles/About.css";
import {
FaBullseye,
FaEye,
FaRocket,
FaArrowRight,
} from "react-icons/fa";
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

<span className="section-tag">
ABOUT NEXORA AI
</span>

<h2>
Building The Next Generation
<br />
of AI Solutions
</h2>

<p>
Nexora AI is an AI agency dedicated to helping businesses
automate workflows, build intelligent software, and accelerate
growth through cutting-edge Artificial Intelligence solutions.
</p>

<div className="about-features">

<motion.div
className="feature"
whileHover={{ x: 10 }}
>
<FaBullseye className="feature-icon" />

<div>

<h3>Our Mission</h3>

<p>
Deliver practical AI solutions that create measurable
business value.
</p>

</div>

</motion.div>

<motion.div
className="feature"
whileHover={{ x: 10 }}
>
<FaEye className="feature-icon" />

<div>

<h3>Our Vision</h3>

<p>
Become a trusted global Artificial Intelligence partner.
</p>

</div>

</motion.div>

<motion.div
className="feature"
whileHover={{ x: 10 }}
>
<FaRocket className="feature-icon" />

<div>

<h3>Innovation</h3>

<p>
We build modern AI products using the latest technologies.
</p>

</div>

</motion.div>

</div>

<motion.button
className="about-btn"
whileHover={{
scale: 1.05,
}}
whileTap={{
scale: 0.95,
}}
>
Explore More
<FaArrowRight />
</motion.button>

</motion.div>

<motion.div
className="about-right"
initial={{ opacity: 0, x: 80 }}
whileInView={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
>

{[
["250+", "Projects"],
["98%", "Client Satisfaction"],
["24/7", "Support"],
["AI", "Powered Solutions"],
].map((item, index) => (

<motion.div
key={index}
className="stat-card"
whileHover={{
y: -10,
scale: 1.05,
}}
>

<h2>{item[0]}</h2>

<p>{item[1]}</p>

</motion.div>

))}

</motion.div>

</section>
);
}

export default About;
