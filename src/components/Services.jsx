import "../styles/Services.css";
import { motion } from "motion/react";
import {
FaRobot,
FaComments,
FaChartLine,
FaBrain,
FaCloud,
FaBolt,
FaArrowRight,

} from "react-icons/fa";

const services = [
{
icon: <FaRobot />,
title: "AI Automation",
description:
"Automate repetitive tasks and improve productivity with intelligent AI workflows.",
},
{
icon: <FaComments />,
title: "AI Chatbots",
description:
"Create smart assistants that engage customers and provide instant support.",
},
{
icon: <FaChartLine />,
title: "Data Analytics",
description:
"Turn raw data into actionable insights with AI-powered analytics.",
},
{
icon: <FaBrain />,
title: "Machine Learning",
description:
"Develop predictive models that learn and improve over time.",
},
{
icon: <FaCloud />,
title: "Cloud AI",
description:
"Deploy scalable AI services securely in the cloud environment.",
},
{
icon: <FaBolt />,
title: "AI Agents",
description:
"Build autonomous AI agents that perform complex business tasks.",
},
];

function Services() {
return (
<section className="services" id="services">

<motion.div
className="services-header"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
>
<span className="section-tag">
OUR SERVICES
</span>

<h2>
AI Solutions We Provide
</h2>

<p>
We help businesses embrace the future through innovative
Artificial Intelligence solutions designed for growth.
</p>

</motion.div>

<div className="services-grid">

{services.map((service, index) => (

<motion.div
key={index}
className="service-card"
initial={{ opacity: 0, y: 60 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{
duration: 0.5,
delay: index * 0.1,
}}
whileHover={{
y: -12,
scale: 1.03,
}}
>

<div className="service-icon">
{service.icon}
</div>

<h3>{service.title}</h3>

<p>{service.description}</p>

<button className="service-btn">
Learn More
<FaArrowRight />
</button>

</motion.div>

))}

</div>

</section>
);
}

export default Services;
