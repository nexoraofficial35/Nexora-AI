import { useEffect, useState } from "react";
import "../styles/LoadingScreen.css";

function LoadingScreen() {
const [progress, setProgress] = useState(0);

useEffect(() => {
const interval = setInterval(() => {
setProgress((prev) => {
if (prev >= 100) {
clearInterval(interval);
return 100;
}

return prev + 2;
});
}, 25);

return () => clearInterval(interval);
}, []);

return (
<div className="loading-screen">

<div className="loading-content">

<h1>
Nexora <span>AI</span>
</h1>

<p>
Building The Future Of Artificial Intelligence
</p>

<div className="loading-bar">

<div
className="loading-progress"
style={{
width: `${progress}%`,
}}
/>

</div>

<span className="loading-percent">
{progress}%
</span>

</div>

</div>
);
}

export default LoadingScreen;