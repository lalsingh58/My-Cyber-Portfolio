const JOURNEY = [
  { tag: "STAGE 01", title: "Learning Programming", desc: "First lines of code, first bugs, first wins." },
  { tag: "STAGE 02", title: "Frontend Development", desc: "HTML, CSS, JavaScript — learning to build interfaces." },
  { tag: "STAGE 03", title: "Building Real Projects", desc: "Shipping small apps end-to-end and deploying them." },
  { tag: "STAGE 04", title: "Full Stack Development", desc: "Node.js, Django, databases, and REST APIs." },
  { tag: "STAGE 05", title: "Cybersecurity", desc: "Diving into offensive and defensive security fundamentals." },
  { tag: "STAGE 06", title: "Hands-on Labs", desc: "250+ TryHackMe rooms — reconnaissance to privilege escalation." },
  { tag: "STAGE 07", title: "Professional Career", desc: "Building secure, scalable software for real users." },
];

const EDUCATION = [
  { tag: "CHECKPOINT", title: "SSLC", desc: "Foundation years." },
  { tag: "CHECKPOINT", title: "Bachelor of Science — Computer Science", desc: "Patrician College of Arts and Science." },
  { tag: "CHECKPOINT", title: "Frontend Development", desc: "Self-driven study of modern web interfaces." },
  { tag: "CHECKPOINT", title: "Full Stack Development", desc: "End-to-end application architecture." },
  { tag: "CHECKPOINT", title: "Cybersecurity", desc: "Security fundamentals, tooling, and methodology." },
  { tag: "CHECKPOINT", title: "TryHackMe", desc: "Top 1% learner, 250+ labs completed." },
  { tag: "TARGET", title: "Future Security Engineer", desc: "The next milestone." },
];

function render(rootId, data) {
  const root = document.getElementById(rootId);
  if (!root) return;
  root.innerHTML = data
    .map(
      (item) => `
    <div class="timeline-item">
      <span class="timeline-tag">${item.tag}</span>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </div>
  `
    )
    .join("");
}

export function initTimelines() {
  render("journey-timeline", JOURNEY);
  render("education-timeline", EDUCATION);
}
