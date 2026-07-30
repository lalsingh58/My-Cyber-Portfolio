import { onceInView, isReducedMotion } from "./utils.js";

const DOMAINS = [
  { domain: "Network", name: "Network Security" },
  { domain: "Web", name: "Web Security" },
  { domain: "OS", name: "Linux" },
  { domain: "OS", name: "Windows" },
  { domain: "Identity", name: "Active Directory" },
  { domain: "Standard", name: "OWASP" },
  { domain: "Offense", name: "Privilege Escalation" },
  { domain: "Offense", name: "Reconnaissance" },
  { domain: "Offense", name: "Enumeration" },
  { domain: "Offense", name: "Password Cracking" },
  { domain: "Defense", name: "Incident Response" },
  { domain: "Defense", name: "Threat Hunting" },
  { domain: "Defense", name: "SOC" },
  { domain: "Team", name: "Blue Team" },
  { domain: "Team", name: "Red Team" },
  { domain: "Practice", name: "CTF" },
];

const LOG_LINES = [
  { text: "[+] Handshake established with secure gateway", cls: "" },
  { text: "[*] Scanning 1000 ports on target host...", cls: "" },
  { text: "[+] 22/tcp open ssh", cls: "" },
  { text: "[!] Suspicious login attempt blocked", cls: "warn" },
  { text: "[+] Firewall rules synced", cls: "" },
  { text: "[*] Running enumeration module...", cls: "" },
  { text: "[x] Intrusion attempt detected — quarantined", cls: "danger" },
  { text: "[+] Threat signature updated", cls: "" },
  { text: "[+] SOC dashboard nominal", cls: "" },
];

function animateCounter(el) {
  const target = parseFloat(el.dataset.target || "0");
  const suffix = el.dataset.suffix || "";
  if (isReducedMotion) {
    el.textContent = target + suffix;
    return;
  }
  const duration = 1600;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

export function initArsenal() {
  const cardsRoot = document.getElementById("arsenal-cards");
  if (cardsRoot) {
    cardsRoot.innerHTML = DOMAINS.map(
      (d) => `<div class="skill-card" data-domain="${d.domain}">${d.name}</div>`
    ).join("");
  }

  document.querySelectorAll(".counter-value").forEach((el) => {
    onceInView(el.closest(".counter-card") || el, () => animateCounter(el), { threshold: 0.5 });
  });

  // Radar blips
  const blipsRoot = document.getElementById("radar-blips");
  if (blipsRoot) {
    const blips = Array.from({ length: 6 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const r = 20 + Math.random() * 65;
      return { x: 100 + Math.cos(angle) * r, y: 100 + Math.sin(angle) * r };
    });
    blipsRoot.innerHTML = blips
      .map((b) => `<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="3" class="radar-blip" />`)
      .join("");
  }

  // Console log cycling
  const logRoot = document.getElementById("console-log");
  if (logRoot) {
    const section = document.getElementById("arsenal");
    onceInView(
      section,
      () => {
        let i = 0;
        function pushLine() {
          const line = LOG_LINES[i % LOG_LINES.length];
          const p = document.createElement("p");
          if (line.cls) p.classList.add(line.cls);
          p.textContent = line.text;
          logRoot.appendChild(p);
          if (logRoot.children.length > 6) logRoot.removeChild(logRoot.firstChild);
          i++;
        }
        pushLine();
        setInterval(pushLine, 1800);
      },
      { threshold: 0.2 }
    );
  }
}
