import { motion } from "motion/react";
import "../styles/portfolio.css";

import {
FaArrowRight,
FaExternalLinkAlt,
FaGithub,
} from "react-icons/fa";

import chatbot from "../assets/projects/ai-chatbot.png";
import vision from "../assets/projects/computer-vision.png";
import healthcare from "../assets/projects/healthcare-ai.png";
import finance from "../assets/projects/finance-ai.png";
import automation from "../assets/projects/smart-automation.png";
import marketing from "../assets/projects/marketing-ai.png";


const projects = [
{
image: chatbot,
title: "AI Customer Support",
description:
"Intelligent chatbot platform that delivers instant customer support using advanced conversational AI.",
tech: ["React", "OpenAI", "Node.js"],
},
{
image: vision,
title: "Computer Vision",
description:
"AI-powered image recognition system for object detection, classification, and visual analytics.",
tech: ["Python", "TensorFlow", "OpenCV"],
},
{
image: healthcare,
title: "Healthcare AI",
description:
"Smart healthcare assistant for patient monitoring, diagnosis support, and predictive analytics.",
tech: ["Python", "AI", "Cloud"],
},
{
image: finance,
title: "Financial Analytics",
description:
"Predictive financial dashboard powered by machine learning for smarter investment decisions.",
tech: ["React", "Machine Learning", "API"],
},
{
image: automation,
title: "Smart Automation",
description:
"Business workflow automation with intelligent decision making and process optimization.",
tech: ["Automation", "AI", "Cloud"],
},
{
image: marketing,
title: "AI Marketing",
description:
"Marketing intelligence platform that generates insights and optimizes digital campaigns.",
tech: ["Analytics", "AI", "Marketing"],
},
];

function Portfolio() {
return (
<section className="portfolio" id="portfolio">

<div className="portfolio-
container">

<motion.div
className="portfolio-header"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
>

<span className="section-tag">
OUR PROJECTS
</span>

<h2>
Innovative AI Solutions
</h2>

<p>
Discover some of our cutting-edge artificial intelligence projects
that help businesses automate processes, improve customer
experience, and accelerate digital transformation.
</p>

</motion.div>

<div className="portfolio-grid">

{projects.map((project, index) => (

<motion.div
key={index}
className="portfolio-card"
initial={{ opacity: 0, y: 60 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{
duration: 0.7,
delay: index * 0.12,
}}
viewport={{ once: true }}
whileHover={{
y: -12,
scale: 1.02,
}}
>

<div className="portfolio-image">

<img
src={project.image}
alt={project.title}
/>

<div className="portfolio-overlay">

<button>
<FaExternalLinkAlt />
</button>

<button>
<FaGithub />
</button>

</div>

</div>

<div className="portfolio-content">

<h3>{project.title}</h3>

<p>{project.description}</p>

<div className="portfolio-tech">

{project.tech.map((item, i) => (

<span key={i}>
{item}
</span>

))}

</div>

<button className="portfolio-button">

View Project

<FaArrowRight />

</button>

</div>

</motion.div>

))}

</div>

</div>

</section>
);
}

export default Portfolio;
