import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
const particlesInit = async (engine) => {
await loadSlim(engine);
};

return (
<Particles
id="tsparticles"
init={particlesInit}
options={{
fullScreen: {
enable: true,
zIndex: -1,
},

background: {
color: {
value: "#050816",
},
},

fpsLimit: 120,

particles: {
number: {
value: 80,
density: {
enable: true,
area: 800,
},
},

color: {
value: "#3b82f6",
},

links: {
enable: true,
distance: 150,
color: "#3b82f6",
opacity: 0.3,
width: 1,
},

move: {
enable: true,
speed: 1,
outModes: {
default: "bounce",
},
},

opacity: {
value: 0.5,
},

size: {
value: {
min: 1,
max: 3,
},
},
},

detectRetina: true,
}}
/>
);
}
