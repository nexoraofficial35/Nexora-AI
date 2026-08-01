import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
FaRobot,
FaTimes,
FaPaperPlane,
FaComments,
} from "react-icons/fa";

import "../styles/AIAssistant.css";

function AIAssistant() {
const [open, setOpen] = useState(false);

return (
<>

<motion.button
className="ai-button"
whileHover={{ scale: 1.08 }}
whileTap={{ scale: 0.95 }}
onClick={() => setOpen(!open)}
>
{open ? <FaTimes /> : <FaRobot />}
</motion.button>

<AnimatePresence>

{open && (

<motion.div
className="ai-chat"

initial={{
opacity: 0,
y: 50,
scale: .9,
}}

animate={{
opacity: 1,
y: 0,
scale: 1,
}}

exit={{
opacity: 0,
y: 40,
scale: .9,
}}

transition={{
duration: .35,
}}
>

<div className="ai-header">

<FaRobot />

<div>

<h3>Nexora AI</h3>

<span>AI Assistant</span>

</div>

</div>

<div className="ai-body">

<div className="ai-message">

👋 Welcome to Nexora AI.

<br /><br />

I'm your AI assistant.

<br /><br />

How can I help you today?

</div>

<button>

🚀 Start Your Project

</button>

<button>

<FaComments />

AI Consultation

</button>

<button>

<FaPaperPlane />

Contact Team

</button>

</div>

<div className="ai-footer">

Powered by Nexora AI

</div>

</motion.div>

)}

</AnimatePresence>

</>
);
}

export default AIAssistant;