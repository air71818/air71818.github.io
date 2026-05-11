const canvas = document.querySelector("#aurora");
const ctx = canvas.getContext("2d");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let width = 0;
let height = 0;
let pointerX = 0.5;
let pointerY = 0.5;

const particles = Array.from({ length: 64 }, (_, index) => ({
  x: Math.random(),
  y: Math.random(),
  radius: 34 + Math.random() * 94,
  speed: 0.00018 + Math.random() * 0.00034,
  hue: index % 3,
  phase: Math.random() * Math.PI * 2,
}));

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function colorFor(particle, alpha) {
  if (particle.hue === 0) return `rgba(73, 231, 214, ${alpha})`;
  if (particle.hue === 1) return `rgba(255, 122, 102, ${alpha})`;
  return `rgba(255, 209, 102, ${alpha})`;
}

function draw(time = 0) {
  ctx.clearRect(0, 0, width, height);

  for (const particle of particles) {
    const drift = time * particle.speed + particle.phase;
    const mousePullX = (pointerX - 0.5) * 80;
    const mousePullY = (pointerY - 0.5) * 60;
    const x = particle.x * width + Math.sin(drift) * 72 + mousePullX;
    const y = particle.y * height + Math.cos(drift * 1.25) * 54 + mousePullY;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, particle.radius);

    gradient.addColorStop(0, colorFor(particle, 0.13));
    gradient.addColorStop(0.5, colorFor(particle, 0.05));
    gradient.addColorStop(1, "rgba(7, 16, 24, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, particle.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!prefersReducedMotion) {
    requestAnimationFrame(draw);
  }
}

function updateTilt(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  card.style.transform = `rotateX(${y * -9}deg) rotateY(${x * 11}deg) translateY(-4px)`;
}

function resetTilt(event) {
  event.currentTarget.style.transform = "";
}

window.addEventListener("resize", resize);
window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX / Math.max(width, 1);
  pointerY = event.clientY / Math.max(height, 1);
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", updateTilt);
  card.addEventListener("pointerleave", resetTilt);
});

resize();
draw();
