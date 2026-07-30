import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isReducedMotion } from "./utils.js";

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  if (isReducedMotion) {
    document.querySelectorAll(".reveal-up, .reveal-fade").forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
    });
    return;
  }

  // Section heading reveal
  document.querySelectorAll(".section-heading").forEach((heading) => {
    gsap.from(heading.children, {
      opacity: 0,
      y: 28,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 82%",
      },
    });
  });

  // Generic card/grid children reveal
  const gridSelectors = [
    "#stack-groups .stack-group",
    "#arsenal-cards .skill-card",
    ".arsenal-counters .counter-card",
    "#projects-grid .project-card",
    "#journey-timeline .timeline-item",
    "#education-timeline .timeline-item",
    "#trophy-grid .trophy-card",
  ];

  gridSelectors.forEach((sel) => {
    const items = document.querySelectorAll(sel);
    if (!items.length) return;
    gsap.from(items, {
      opacity: 0,
      y: 30,
      duration: 0.7,
      stagger: 0.06,
      ease: "power3.out",
      scrollTrigger: {
        trigger: items[0].closest(".section"),
        start: "top 75%",
      },
    });
  });

  // About grid
  const aboutGrid = document.querySelector(".about-grid");
  if (aboutGrid) {
    gsap.from(aboutGrid.children, {
      opacity: 0,
      y: 34,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: aboutGrid, start: "top 78%" },
    });
  }

  // Contact grid
  const contactGrid = document.querySelector(".contact-grid");
  if (contactGrid) {
    gsap.from(contactGrid.children, {
      opacity: 0,
      y: 34,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: contactGrid, start: "top 78%" },
    });
  }

  // Footer
  const footer = document.querySelector(".footer");
  if (footer) {
    gsap.from(footer.children, {
      opacity: 0,
      y: 20,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger: footer, start: "top 90%" },
    });
  }
}
