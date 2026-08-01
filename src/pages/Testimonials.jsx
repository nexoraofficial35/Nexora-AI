import { motion } from "motion/react";
import "../styles/Testimonials.css";

import {
FaQuoteLeft,
FaStar,
} from "react-icons/fa";

import sarah from "../assets/testimonials/sarah.jpeg";
import michael from "../assets/testimonials/michael.png";
import emily from "../assets/testimonials/emily.jpeg";


const testimonials = [
{
image: sarah,
name: "Sarah Johnson",
role: "CEO • TechVision",
review:
"Nexora AI completely transformed our customer support system. The AI solutions were fast, reliable, and exceeded our expectations.",
},
{
image: michael,
name: "Michael Chen",
role: "CTO • FutureLabs",
review:
"Working with Nexora AI was an outstanding experience. Their automation platform significantly improved our productivity.",
},
{
image: emily,
name: "Emily Rodriguez",
role: "Founder • SmartFlow",
review:
"Professional team, innovative ideas, and excellent execution. We highly recommend Nexora AI for modern AI solutions.",
},
];

function Testimonials() {
return (
<section className="testimonials" id="testimonials">

<div className="testimonials-
container">

<motion.div
className="testimonials-header"

initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
>

<span className="section-tag">
TESTIMONIALS
</span>

<h2>
Trusted by Innovative Companies
</h2>

<p>
Our clients trust Nexora AI to deliver innovative Artificial
Intelligence solutions that accelerate growth and improve
business performance.
</p>

</motion.div>

<div className="testimonials-grid">

{testimonials.map((client, index) => (

<motion.div
key={index}
className="testimonial-card"
initial={{ opacity: 0, y: 60 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{
duration: 0.7,
delay: index * 0.15,
}}
viewport={{ once: true }}
whileHover={{
y: -12,
scale: 1.03,
}}
>

<FaQuoteLeft className="quote-icon" />

<img
src={client.image}
alt={client.name}
className="testimonial-avatar"
/>

<div className="stars">

<FaStar />
<FaStar />
<FaStar />
<FaStar />
<FaStar />

</div>

<p className="testimonial-text">

"{client.review}"

</p>

<h3>{client.name}</h3>

<span className="testimonial-role">

{client.role}

</span>

</motion.div>

))}

</div>

</div>

</section>
);
}

export default Testimonials;
