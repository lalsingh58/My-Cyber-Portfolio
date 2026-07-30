import gsap from "gsap";
import { isReducedMotion } from "./utils.js";

const ROLES = [
  "Full Stack Developer",
  "Cybersecurity Researcher",
  "Top 1% TryHackMe Learner",
];

function typeLoop(el) {
  if (isReducedMotion) {
    el.textContent = ROLES[0];
    return;
  }
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = ROLES[roleIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 60);
  }
  tick();
}

export function initHeroIntro() {
  const typedEl = document.getElementById("typed-role");
  if (typedEl) typeLoop(typedEl);

  const lines = document.querySelectorAll(".hero .reveal-line");
  if (isReducedMotion) {
    lines.forEach((l) => {
      l.style.opacity = 1;
      l.style.transform = "none";
    });
    return;
  }

  gsap.to(lines, {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.14,
    ease: "power3.out",
    delay: 0.2,
  });
}
