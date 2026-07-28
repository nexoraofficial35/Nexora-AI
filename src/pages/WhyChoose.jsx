import "../styles/WhyChoose.css";
import {
FaShieldAlt,
FaBolt,
FaUsers,
FaHeadset,
} from "react-icons/fa";

function WhyChoose() {
return (
<section className="why" data-aos="fade-up">

<span>WHY CHOOSE US</span>

<h2>Why Businesses Choose Nexora AI</h2>

<p className="why-text">
We combine innovation, speed, and expertise to deliver AI solutions
that help companies grow faster.
</p>

<div className="why-grid">

<div className="why-card">
<FaBolt className="why-icon" />
<h3>Fast Delivery</h3>
<p>Projects delivered quickly without compromising quality.</p>
</div>

<div className="why-card">
<FaShieldAlt className="why-icon" />
<h3>Secure Solutions</h3>
<p>Your business data is always protected using best practices.</p>
</div>

<div className="why-card">
<FaUsers className="why-icon" />
<h3>Expert Team</h3>
<p>Experienced developers specialized in AI technologies.</p>
</div>

<div className="why-card">
<FaHeadset className="why-icon" />
<h3>24/7 Support</h3>
<p>Continuous support for all clients after project delivery.</p>
</div>

</div>

</section>
);
}

export default WhyChoose;