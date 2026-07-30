import { onceInView, isReducedMotion } from "./utils.js";

const LINES = [
  { type: "cmd", text: "whoami" },
  { type: "kv", key: "name", val: "Lal Singh Dharmi" },
  { type: "kv", key: "location", val: "Chennai, Tamil Nadu, India" },
  { type: "kv", key: "education", val: "B.Sc. Computer Science" },
  { type: "kv", key: "college", val: "Patrician College of Arts and Science" },
  { type: "kv", key: "profession", val: "Full Stack Developer" },
  { type: "cmd", text: "cat mission.txt" },
  {
    type: "comment",
    text: "To build secure, scalable, high-performance applications\nwhile mastering offensive and defensive cybersecurity.",
  },
  { type: "cmd", text: "status --check" },
  { type: "ok", text: "[OK] Full Stack Development" },
  { type: "ok", text: "[OK] Penetration Testing" },
  { type: "ok", text: "[OK] SOC Operations" },
  { type: "ok", text: "[OK] Threat Detection" },
];

function typeLine(container, html, speed = 14) {
  return new Promise((resolve) => {
    const el = document.createElement("p");
    el.className = "term-line";
    container.appendChild(el);

    if (isReducedMotion) {
      el.innerHTML = html;
      resolve();
      return;
    }

    // Strip tags for typing length calc but keep it simple: type raw text, then set final HTML
    const plain = html.replace(/<[^>]*>/g, "");
    let i = 0;
    const timer = setInterval(() => {
      i++;
      el.textContent = plain.slice(0, i);
      if (i >= plain.length) {
        clearInterval(timer);
        el.innerHTML = html;
        resolve();
      }
    }, speed);
  });
}

async function runSequence(container) {
  container.innerHTML = "";
  for (const line of LINES) {
    let html = "";
    if (line.type === "cmd") {
      html = `<span class="term-prompt">$</span> ${line.text}`;
    } else if (line.type === "kv") {
      html = `<span class="term-key">${line.key}:</span> <span class="term-val">${line.val}</span>`;
    } else if (line.type === "comment") {
      html = `<span class="term-comment">${line.text.replace(/\n/g, "<br/>")}</span>`;
    } else if (line.type === "ok") {
      html = `<span style="color:var(--green)">${line.text}</span>`;
    }
    await typeLine(container, html, 10);
    await new Promise((r) => setTimeout(r, 90));
  }
  const cursorLine = document.createElement("p");
  cursorLine.className = "term-line";
  cursorLine.innerHTML = `<span class="term-prompt">$</span> <span class="term-cursor-blink">&nbsp;</span>`;
  container.appendChild(cursorLine);
}

export function initAbout() {
  const container = document.getElementById("terminal-body");
  const terminal = document.getElementById("about-terminal");
  if (!container || !terminal) return;
  onceInView(terminal, () => runSequence(container), { threshold: 0.35 });
}
