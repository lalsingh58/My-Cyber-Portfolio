const STACK = [
  {
    group: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Three.js", "GSAP"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "Python", "Django", "DRF", "REST APIs", "JWT Auth"],
  },
  {
    group: "Database & Tools",
    items: ["PostgreSQL", "MongoDB", "Cloudinary", "Git", "GitHub"],
  },
  {
    group: "Cybersecurity",
    items: [
      "TryHackMe",
      "Nmap",
      "Burp Suite",
      "Wireshark",
      "Hydra",
      "Hashcat",
      "John the Ripper",
      "SQLMap",
      "Metasploit",
      "Gobuster",
      "Enum4Linux",
    ],
  },
  {
    group: "Systems & Networking",
    items: ["Linux", "Windows", "Networking", "SIEM", "SOAR", "XDR", "Active Directory"],
  },
];

export function initTechStack() {
  const root = document.getElementById("stack-groups");
  if (!root) return;

  root.innerHTML = STACK.map(
    (group) => `
    <div class="stack-group">
      <div class="stack-group-title">${group.group}</div>
      <div class="hex-row">
        ${group.items.map((item) => `<div class="hex">${item}</div>`).join("")}
      </div>
    </div>
  `
  ).join("");
}
