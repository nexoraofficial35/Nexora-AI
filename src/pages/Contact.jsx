import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/Contact.css";

function Contact() {
const form = useRef();

const [loading, setLoading] = useState(false);
const [status, setStatus] = useState("");

const sendEmail = (e) => {
e.preventDefault();

setLoading(true);

emailjs
.sendForm(
"service_5msebk7",
"template_xq8jr0u",
form.current,
"Rc3FHrgVUTQijhrAH"
)
.then(() => {
setStatus("✅ Your request has been sent successfully!");
setLoading(false);
form.current.reset();
})
.catch((error) => {
console.log(error);


setStatus("❌ Failed to send request.");
setLoading(false);
});
};

return (
<section id="contact" className="contact">
<span>CONTACT US</span>

<h2>Let's Build Something Amazing Together</h2>

<p>
Ready to transform your business with AI?
Contact our team today.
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

<form
ref={form}
onSubmit={sendEmail}
className="contact-form"
>
<input
type="text"
name="name"
placeholder="Full Name"
required
/>

<input
type="email"
name="email"
placeholder="Business Email"
required
/>

<input
type="text"
name="phone"
placeholder="Phone Number"
required
/>

<input
type="text"
name="company"
placeholder="Company Name"
/>

<select
name="plan"
required
defaultValue=""
>
<option value="" disabled>

Select Plan
</option>

<option value="Starter ($299)">
Starter ($299)
</option>

<option value="Professional ($999)">
Professional ($999)
</option>

<option value="Enterprise (Custom)">
Enterprise (Custom)
</option>
</select>

<input
type="text"
name="budget"
placeholder="Estimated Budget"
/>

<input
type="text"
name="deadline"
placeholder="Project Deadline"
/>

<select
name="service"
required
defaultValue=""
>
<option value="" disabled>

Select Service
</option>

<option value="AI Chatbot">
AI Chatbot
</option>

<option value="AI Automation">
AI Automation
</option>

<option value="Custom Website">
Custom Website
</option>

<option value="Machine Learning Model">
Machine Learning Model
</option>

<option value="API Integration">
API Integration
</option>

<option value="Business Consultation">
Business Consultation
</option>
</select>

<textarea
rows="7"
name="message"
placeholder="Tell us about your project..."
required
></textarea>

<button
type="submit"
disabled={loading}
>
{loading ? "Sending..." : "Send Request"}
</button>

{status && (
<p
style={{
marginTop: "15px",
color: "#38bdf8",
fontWeight: "600",
textAlign: "center",
}}
>
{status}
</p>
)}
</form>
</div>
</section>
);
}

export default Contact;
