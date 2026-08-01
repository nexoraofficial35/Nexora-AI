import { useEffect, useState } from "react";
import "../styles/CursorGlow.css";

function CursorGlow() {
const [position, setPosition] = useState({
x: 0,
y: 0,
});

const [clicked, setClicked] = useState(false);

useEffect(() => {
const moveCursor = (e) => {
setPosition({
x: e.clientX,
y: e.clientY,
});
};

const mouseDown = () => setClicked(true);
const mouseUp = () => setClicked(false);

window.addEventListener("mousemove", moveCursor);
window.addEventListener("mousedown", mouseDown);
window.addEventListener("mouseup", mouseUp);

return () => {
window.removeEventListener("mousemove", moveCursor);
window.removeEventListener("mousedown", mouseDown);
window.removeEventListener("mouseup", mouseUp);
};
}, []);

return (
<div
className={`cursor-glow ${clicked ? "clicked" : ""}`}
style={{
left: position.x,
top: position.y,
}}
/>
);
}

export default CursorGlow;
