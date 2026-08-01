import "../styles/WhyChoose.css";
import {
FaShieldAlt,
FaBolt,
FaUsers,
FaHeadset,
FaArrowRight,
} from "react-icons/fa";
import { motion } from "motion/react";

const features = [
{
icon: <FaBolt />,
title: "Fast Delivery",
description:
"Projects delivered quickly without compromising quality.",
},
{
icon: <FaShieldAlt />,
title: "Secure Solutions",
description:
"Your business data is always protected using industry best practices.",
},
{
icon: <FaUsers />,
title: "Expert Team",
description:
"Experienced AI engineers building scalable intelligent solutions.",
},
{
icon: <FaHeadset />,
title: "24/7 Support",
description:
"Continuous technical support whenever you need assistance.",
},
];

function WhyChoose() {
return (
<section className="why" id="why">

<motion.div
className="why-header"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.7 }}
>

<span className="section-tag">
WHY CHOOSE US
</span>

<h2>
Why Businesses Choose Nexora AI
</h2>

<p className="why-text">
We combine innovation, speed, security and expertise to build
intelligent AI solutions that help businesses grow faster.
</p>

</motion.div>

<div className="why-grid">

{features.map((item, index) => (

<motion.div
key={index}
className="why-card"
initial={{ opacity: 0, y: 60 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{
duration: 0.5,
delay: index * 0.15,
}}
whileHover={{
y: -12,
scale: 1.03,
}}
>

<div className="why-icon">
{item.icon}
</div>

<h3>{item.title}</h3>

<p>{item.description}</p>

<button className="why-btn">
Learn More
<FaArrowRight />
</button>

</motion.div>

))}

</div>

</section>
);
}

export default WhyChoose;
