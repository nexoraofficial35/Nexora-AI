import { motion } from "motion/react";
import "../styles/Pricing.css";
import { FaCheckCircle } from "react-icons/fa";

const plans = [
{
title: "Starter",
price: "$299",
description: "Perfect for startups and small businesses.",
features: [
"Professional Website",
"Responsive Design",
"Contact Form",
"Performance Optimization",
"14 Days Support",
],
button: "Get Started",
popular: false,
},

{
title: "Professional",
price: "$999",
description: "Best choice for growing businesses.",
features: [
"Everything in Starter",
"AI Chatbot",
"Workflow Automation",
"Dashboard",
"SEO Optimization",
"1 Month Support",
],
button: "Get Started",
popular: true,
},

{
title: "Enterprise",
price: "Custom",
description: "Tailored AI solutions for enterprises.",
features: [
"Custom AI Models",
"Cloud Deployment",
"API Integration",
"Dedicated Team",
"Security",
"Priority Support",
],
button: "Contact Sales",
popular: false,
},
];

function Pricing() {
const handleSelectPlan = (plan) => {
localStorage.setItem("selectedPlan", plan);

const contactSection = document.getElementById("contact");

if (contactSection) {
contactSection.scrollIntoView({
behavior: "smooth",
});
}
};

return (
<section className="pricing" id="pricing">
<motion.div
className="pricing-header"
initial={{ opacity: 0, y: 60 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
>
<span>PRICING</span>

<h2>Choose Your Perfect AI Plan</h2>

<p>
Flexible pricing designed for startups, growing businesses,
and enterprises.
</p>
</motion.div>

<div className="pricing-grid">
{plans.map((plan, index) => (
<motion.div
key={index}
className={`pricing-card ${
plan.popular ? "popular" : ""
}`}
whileHover={{
y: -15,
scale: 1.03,
}}
initial={{ opacity: 0, y: 60 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{
duration: 0.6,
delay: index * 0.15,
}}
viewport={{ once: true }}
>
{plan.popular && (
<div className="popular-tag">
⭐ MOST POPULAR
</div>
)}

<h3>{plan.title}</h3>

<div className="price">
{plan.price}
</div>

<p>{plan.description}</p>

<ul>
{plan.features.map((item, i) => (
<li key={i}>
<FaCheckCircle />
{item}
</li>
))}
</ul>

<motion.button
whileHover={{
scale: 1.05,
}}
whileTap={{
scale: 0.95,
}}
onClick={() =>
handleSelectPlan(plan.title)
}
>
{plan.button}
</motion.button>
</motion.div>
))}
</div>
</section>
);
}

export default Pricing;