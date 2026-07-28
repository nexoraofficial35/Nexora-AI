import "../styles/Contact.css";

function Contact() {
return (
<section id="contact" className="contact" data-aos="fade-up">
<span>CONTACT US</span>

<h2>Let's Build Something Amazing Together</h2>

<p>
Ready to transform your business with AI? Contact our team today.
</p>

<div className="contact-container">

<div className="contact-info">

<div className="info-box">
<h3>Email</h3>
<p>info@nexora-ai.com</p>
</div>

<div className="info-box">
<h3>Phone</h3>
<p>+962 7XXXXXXXX</p>
</div>

<div className="info-box">
<h3>Address</h3>
<p>Amman, Jordan</p>
</div>

</div>

<form className="contact-form">

<input
type="text"
placeholder="Your Name"
/>

<input
type="email"
placeholder="Your Email"
/>

<textarea
rows="6"
placeholder="Your Message"
></textarea>

<button type="submit">
Send Message
</button>

</form>

</div>

</section>
);
}

export default Contact;
