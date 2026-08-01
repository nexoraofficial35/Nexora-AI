import Particles from "@tsparticles/react";

export default function ParticlesBackground() {
return (
<Particles
id="tsparticles"
options={{
fullScreen: {
enable: true,
zIndex: -1,
},
background: {
color: "#050816",
},
}}
/>
);
}