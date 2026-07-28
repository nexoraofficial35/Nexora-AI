import { motion } from "motion/react";
import CountUp from "react-countup";
import {
FaProjectDiagram,
FaSmile,
FaHeadset,
FaRobot,
} from "react-icons/fa";

import "../styles/Statistics.css";

const stats = [
{
icon: <FaProjectDiagram />,
number: 150,
suffix: "+",
title: "Projects Completed",
},
{
icon: <FaSmile />,
number: 98,
suffix: "%",
title: "Client Satisfaction",
},
{
icon: <FaHeadset />,
number: 24,
suffix: "/7",
title: "Support Available",
},
{
icon: <FaRobot />,
number: 12,
suffix: "+",
title: "AI Experts",
},
];

function Statistics() {
return (
<section className="statistics" id="statistics">

<div className="statistics-container">

<motion.div
className="statistics-header"
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
>

<span className="section-tag">
OUR IMPACT
</span>

<h2>
Numbers That Speak For Themselves
</h2>

<p>
We deliver cutting-edge AI solutions that help businesses grow,
innovate, and achieve measurable results.
</p>

</motion.div>

<div className="statistics-grid">

{stats.map((item, index) => (

<motion.div
key={index}
className="stat-card"
initial={{ opacity: 0, y: 50 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{
duration: 0.7,
delay: index * 0.15,
}}
viewport={{ once: true }}
whileHover={{
y: -10,
}}
>

<div className="stat-icon">
{item.icon}
</div>

<h3>
<CountUp
end={item.number}
duration={3}
/>
{item.suffix}
</h3>

<p>
{item.title}
</p>
</motion.div>

))}

</div>

</div>

</section>
);
}

export default Statistics;