export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export const lerp = (a, b, t) => a + (b - a) * t;

export const qs = (sel, ctx = document) => ctx.querySelector(sel);
export const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

export function debounce(fn, wait = 150) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

export function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

/** Simple observer that adds `.in-view` once, unobserves after */
export function onceInView(el, cb, opts = { threshold: 0.2 }) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        cb(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, opts);
  io.observe(el);
  return io;
}

export const isReducedMotion =
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
