const PROJECTS = [
  {
    name: "InvoiceQ",
    desc: "Modern full stack invoice management system with authenticated dashboards and cloud-hosted assets.",
    tags: ["JWT Auth", "PostgreSQL", "Cloudinary", "Reports"],
    github: "https://github.com/lalsingh58",
    demo: "#",
  },
  {
    name: "StudioVibes",
    desc: "Photography studio booking platform with real-time slot management and a polished, responsive UI.",
    tags: ["Booking Slots", "Responsive", "Modern UI"],
    github: "https://github.com/lalsingh58",
    demo: "#",
  },
  {
    name: "Cybersecurity Portfolio",
    desc: "This site — a cinematic WebGL command center built with Three.js, GSAP, and custom GLSL shaders.",
    tags: ["Three.js", "GSAP", "GLSL", "WebGL"],
    github: "https://github.com/lalsingh58",
    demo: "#",
  },
  {
    name: "Weather Application",
    desc: "Live weather lookup with location search and clean data visualization.",
    tags: ["API Integration", "JavaScript"],
    github: "https://github.com/lalsingh58",
    demo: "#",
  },
  {
    name: "Currency Converter",
    desc: "Real-time currency conversion tool with live exchange rate data.",
    tags: ["REST API", "JavaScript"],
    github: "https://github.com/lalsingh58",
    demo: "#",
  },
  {
    name: "Todo Application",
    desc: "Task manager with persistent storage and a minimal, distraction-free interface.",
    tags: ["CRUD", "LocalStorage"],
    github: "https://github.com/lalsingh58",
    demo: "#",
  },
  {
    name: "Word Scramble Game",
    desc: "Browser word-puzzle game with scoring, timers, and level progression.",
    tags: ["Game Logic", "JavaScript"],
    github: "https://github.com/lalsingh58",
    demo: "#",
  },
];

export function initProjects() {
  const root = document.getElementById("projects-grid");
  if (!root) return;

  root.innerHTML = PROJECTS.map(
    (p, i) => `
    <article class="project-card">
      <span class="project-index">PROJECT ${String(i + 1).padStart(2, "0")}</span>
      <h3>${p.name}</h3>
      <p class="project-desc">${p.desc}</p>
      <div class="project-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="project-links">
        <a href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>
        <a href="${p.demo}" target="_blank" rel="noopener noreferrer">Live Demo &#8599;</a>
      </div>
    </article>
  `
  ).join("");
}
