import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import "../styles/Navbar.css";

function Navbar() {
const [scrolled, setScrolled] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
const handleScroll = () => {
setScrolled(window.scrollY > 50);
};

window.addEventListener("scroll", handleScroll);

return () => window.removeEventListener("scroll", handleScroll);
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
<li><a href="#home">Home</a></li>
<li><a href="#services">Services</a></li>
<li><a href="#about">About</a></li>
<li><a href="#contact">Contact</a></li>
</ul>
</nav>

<motion.button
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
className="nav-btn"
>
Get Started
</motion.button>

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
<a href="#contact" onClick={closeMenu}>Contact</a>

<button
className="mobile-btn"
onClick={closeMenu}
>
Get Started
</button>
</motion.div>
)}
</AnimatePresence>

</header>
);
}

export default Navbar;