import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import "../styles/Navbar.css";

function Navbar() {
const [scrolled, setScrolled] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);
const [activeSection, setActiveSection] = useState("home");

useEffect(() => {
const handleScroll = () => {
setScrolled(window.scrollY > 50);
};

window.addEventListener("scroll", handleScroll);

return () => window.removeEventListener("scroll", handleScroll);
}, []);

useEffect(() => {
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
(entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
setActiveSection(entry.target.id);
}
});
},
{
threshold: 0.6,
}
);

sections.forEach((section) => observer.observe(section));

return () => observer.disconnect();
}, []);

const closeMenu = () => setMenuOpen(false);

return (
<header className={`navbar ${scrolled ? "scrolled" : ""}`}>

<motion.div
className="logo"
initial={{ opacity: 0, x: -40 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.6 }}
>
<h2>
Nexora <span>AI</span>
</h2>
</motion.div>

<nav>
<ul className="nav-links">

<li>
<a
href="#home"
className={activeSection === "home" ? "active" : ""}
>
Home
</a>
</li>

<li>
<a
href="#services"
className={activeSection === "services" ? "active" : ""}
>
Services
</a>
</li>

<li>
<a
href="#about"
className={activeSection === "about" ? "active" : ""}
>
About
</a>
</li>

<li>
<a
href="#portfolio"
className={activeSection === "portfolio" ? "active" : ""}
>
Portfolio
</a>
</li>

<li>
<a
href="#contact"
className={activeSection === "contact" ? "active" : ""}
>
Contact
</a>
</li>

</ul>
</nav>

<motion.a
href="#contact"
className="nav-btn"
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
>
Get Started
</motion.a>

<button
className="menu-btn"
onClick={() => setMenuOpen(!menuOpen)}
>
{menuOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
</button>

<AnimatePresence>

{menuOpen && (

<motion.div
className="mobile-menu"
initial={{ opacity: 0, y: -25 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: -25 }}
transition={{ duration: 0.3 }}
>

<a href="#home" onClick={closeMenu}>Home</a>

<a href="#services" onClick={closeMenu}>Services</a>

<a href="#about" onClick={closeMenu}>About</a>

<a href="#portfolio" onClick={closeMenu}>Portfolio</a>

<a href="#contact" onClick={closeMenu}>Contact</a>

<a
href="#contact"
className="mobile-btn"
onClick={closeMenu}
>
Get Started
</a>

</motion.div>

)}

</AnimatePresence>

</header>
);
}

export default Navbar;
