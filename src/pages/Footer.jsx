import "../styles/Footer.css";
import {
FaGithub,
FaLinkedin,
FaInstagram,
FaXTwitter,
FaArrowUp,
FaEnvelope,
FaLocationDot,
} from "react-icons/fa6";

function Footer() {

const scrollTop = () => {
window.scrollTo({
top: 0,
behavior: "smooth",
});
};

return (
<footer className="footer">

<div className="footer-container">

<div className="footer-brand">

<h2>
Nexora <span>AI</span>
</h2>

<p>
Building the future with Artificial Intelligence solutions
for businesses worldwide.
</p>

<div className="footer-social">

<a href="#">
<FaLinkedin />
</a>

<a href="#">
<FaGithub />
</a>

<a href="#">
<FaXTwitter />
</a>

<a href="#">
<FaInstagram />
</a>

</div>

</div>

<div className="footer-links">

<h3>Quick Links</h3>

<a href="#home">Home</a>
<a href="#services">Services</a>
<a href="#about">About</a>
<a href="#portfolio">Portfolio</a>
<a href="#contact">Contact</a>

</div>

<div className="footer-services">

<h3>Services</h3>

<a href="#">AI Automation</a>
<a href="#">AI Chatbots</a>
<a href="#">Machine Learning</a>
<a href="#">Data Analytics</a>
<a href="#">Cloud AI</a>

</div>

<div className="footer-contact">

<h3>Contact</h3>

<p>
<FaEnvelope />
info@nexora-ai.com
</p>

<p>
<FaLocationDot />
Amman, Jordan
</p>

</div>

</div>

<div className="footer-bottom">

<p>
© 2026 Nexora AI. All Rights Reserved.
</p>

<button
className="scroll-top"
onClick={scrollTop}
>
<FaArrowUp />
</button>

</div>

</footer>
);
}

export default Footer;
