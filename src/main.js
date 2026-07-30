import "./styles/main.css";

import { initPreloader } from "./js/preloader.js";
import { initCursor, initMagneticButtons } from "./js/cursor.js";
import { initNavbar } from "./js/navbar.js";
import { initHeroScene } from "./js/heroScene.js";
import { initHeroIntro } from "./js/hero.js";
import { initAbout } from "./js/about.js";
import { initTechStack } from "./js/techstack.js";
import { initArsenal } from "./js/arsenal.js";
import { initProjects } from "./js/projects.js";
import { initTimelines } from "./js/timeline.js";
import { initAchievements } from "./js/achievements.js";
import { initContact } from "./js/contact.js";
import { initScrollAnimations } from "./js/scrollAnimations.js";

document.documentElement.classList.remove("no-js");

// Content that doesn't depend on the preloader can render immediately.
initTechStack();
initArsenal();
initProjects();
initTimelines();
initAchievements();
initContact();
initNavbar();
initCursor();

document.getElementById("footer-year").textContent = new Date().getFullYear();

initPreloader().then(() => {
  initHeroScene(document.getElementById("hero-canvas"));
  initHeroIntro();
  initAbout();
  initMagneticButtons();
  initScrollAnimations();
});
