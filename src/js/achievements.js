const TROPHIES = [
  { icon: "🏆", title: "Top 1% TryHackMe", desc: "Ranked in the top percentile of learners." },
  { icon: "🧠", title: "250+ Labs Completed", desc: "Hands-on offensive & defensive practice." },
  { icon: "🎖", title: "Secretary — Hindi Department", desc: "Departmental leadership role." },
  { icon: "🎖", title: "NCC Cadet", desc: "Discipline, service, and teamwork." },
  { icon: "🏐", title: "Kabaddi Player", desc: "Competitive team sport." },
  { icon: "🏅", title: "Hindi Topper", desc: "Top academic performer." },
];

export function initAchievements() {
  const root = document.getElementById("trophy-grid");
  if (!root) return;
  root.innerHTML = TROPHIES.map(
    (t) => `
    <div class="trophy-card">
      <span class="trophy-icon">${t.icon}</span>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
    </div>
  `
  ).join("");
}
