import { initSiteFlashlight } from './site-flashlight';
import { initTravelScenes } from './travel';
import { initListeningScenes } from './listening';
import { initWorkstations } from './workstation';
import { initAboutDiorama } from './about-diorama';
import { initChapterMotion } from './chapter-motion';
import { initEarwormExplorers } from './earworm-explorer';
/** Native motion: no framework hydration, perpetual JS loop, or physics dependency. */
export const motionSettings = {
  pointerScale: 1,
  dragLimit: 95,
  touchDragLimit: 45,
  revealThreshold: 0,
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const shapes = Array.from(document.querySelectorAll<HTMLElement>('[data-shape]'));
type MotionRegion = { reset: () => void; invalidate: () => void };
const regions: MotionRegion[] = [];
const clamp = (value: number, limit = 1) => Math.max(-limit, Math.min(limit, value));

// Each composition owns one event-driven frame; no document-wide pointer loop.
document.querySelectorAll<HTMLElement>('[data-interaction]').forEach(region => {
  const objects = Array.from(region.querySelectorAll<HTMLElement>('[data-shape], [data-project-depth]'));
  let bounds: DOMRect | undefined;
  let frame = 0;
  let x = 0;
  let y = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    objects.forEach(object => {
      for (const name of ['--parallax-x', '--parallax-y', '--pointer-turn', '--image-x', '--image-y', '--image-turn', '--image-tilt-x', '--image-tilt-y', '--squish-x', '--squish-y']) {
        object.style.removeProperty(name);
      }
    });
  };
  regions.push({ reset, invalidate: () => { bounds = undefined; } });
  region.addEventListener('pointerenter', () => { bounds = region.getBoundingClientRect(); });
  region.addEventListener('pointermove', event => {
    if (reducedMotion.matches || !finePointer.matches) return;
    bounds ??= region.getBoundingClientRect();
    x = clamp(((event.clientX - bounds.left) / bounds.width - .5) * 2);
    y = clamp(((event.clientY - bounds.top) / bounds.height - .5) * 2);
    if (frame) return;
    frame = requestAnimationFrame(() => {
      if (reducedMotion.matches || !finePointer.matches) { reset(); return; }
      objects.forEach(object => {
        if (object.classList.contains('is-dragging')) return;
        if (object.dataset.projectDepth) {
          const depth = Number(object.dataset.projectDepth);
          object.style.setProperty('--image-x', `${x * depth}px`);
          object.style.setProperty('--image-y', `${y * depth * .6}px`);
          object.style.setProperty('--image-turn', `${x * depth * .12}deg`);
          object.style.setProperty('--image-tilt-x', `${-y * 2}deg`);
          object.style.setProperty('--image-tilt-y', `${x * 3}deg`);
          return;
        }
        const depth = Number(object.dataset.depth) * motionSettings.pointerScale;
        const behavior = object.dataset.behavior;
        const direction = behavior === 'repel' ? -1 : 1;
        object.style.setProperty('--parallax-x', `${x * depth * direction}px`);
        object.style.setProperty('--parallax-y', `${y * depth * direction}px`);
        const turn = object.classList.contains('shape--ring') ? -x * 18 : behavior === 'tilt' ? x * 10 : behavior === 'orbit' ? x * 14 - y * 8 : 0;
        if (object.classList.contains('shape--organic')) {
          object.style.setProperty('--squish-x', `${1 + Math.abs(x) * .06}`);
          object.style.setProperty('--squish-y', `${1 - Math.abs(x) * .04}`);
        }
        object.style.setProperty('--pointer-turn', `${turn}deg`);
      });
      frame = 0;
    });
  });
  region.addEventListener('pointerleave', reset);
});
function resetPointer() { regions.forEach(region => region.reset()); }
window.addEventListener('resize', () => { regions.forEach(region => region.invalidate()); resetPointer(); }, { passive: true });
window.addEventListener('scroll', () => { regions.forEach(region => region.invalidate()); }, { passive: true });

// A small visual echo links the wordmark to the hero; keyboard focus also triggers it.
document.querySelectorAll<HTMLElement>('.wordmark').forEach(mark => {
  const activate = () => document.body.classList.add('wordmark-active');
  const deactivate = () => document.body.classList.remove('wordmark-active');
  mark.addEventListener('pointerenter', activate);
  mark.addEventListener('pointerleave', deactivate);
  mark.addEventListener('focus', activate);
  mark.addEventListener('blur', deactivate);
});

// Decorative dragging is bounded and returns to its designed position on release.
shapes.filter(shape => shape.dataset.draggable).forEach(shape => {
  let pointerId: number | null = null;
  let startX = 0;
  let startY = 0;
  let dragFrame = 0;
  let dragX = 0;
  let dragY = 0;
  let turn = 0;
  const release = () => {
    cancelAnimationFrame(dragFrame);
    dragFrame = 0;
    if (pointerId === null) return;
    const id = pointerId;
    pointerId = null;
    shape.classList.remove('is-dragging');
    shape.style.setProperty('--drag-x', '0px');
    shape.style.setProperty('--drag-y', '0px');
    if (shape.hasPointerCapture(id)) shape.releasePointerCapture(id);
  };
  shape.addEventListener('pointerdown', event => {
    if (reducedMotion.matches || event.button !== 0 || pointerId !== null) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    shape.setPointerCapture(pointerId);
    dragX = dragY = 0;
    shape.classList.add('is-dragging');
    shape.style.setProperty('--parallax-x', '0px');
    shape.style.setProperty('--parallax-y', '0px');
  });
  shape.addEventListener('pointermove', event => {
    if (event.pointerId !== pointerId) return;
    const limit = event.pointerType === 'touch' ? motionSettings.touchDragLimit : motionSettings.dragLimit;
    dragX = clamp(event.clientX - startX, limit);
    dragY = clamp(event.clientY - startY, limit);
    if (dragFrame) return;
    dragFrame = requestAnimationFrame(() => {
      shape.style.setProperty('--drag-x', `${dragX}px`);
      shape.style.setProperty('--drag-y', `${dragY}px`);
      dragFrame = 0;
    });
  });
  shape.addEventListener('pointerup', event => {
    if (event.pointerId === pointerId && Math.hypot(dragX, dragY) < 4 && !reducedMotion.matches) {
      turn += shape.dataset.behavior === 'orbit' ? 60 : -12;
      shape.style.setProperty('--turn', `${turn}deg`);
    }
    release();
  });
  shape.addEventListener('pointercancel', release);
  shape.addEventListener('lostpointercapture', release);
  document.addEventListener('visibilitychange', () => { if (document.hidden) release(); });
  reducedMotion.addEventListener('change', release);
});

// Progressive enhancement: content starts visible and remains so without JS.
const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: motionSettings.revealThreshold, rootMargin: '0px 0px 48px 0px' });
reveals.forEach(element => {
  if (!reducedMotion.matches) element.classList.add('reveal-ready');
  revealObserver.observe(element);
});
reducedMotion.addEventListener('change', () => {
  resetPointer();
  if (reducedMotion.matches) reveals.forEach(element => element.classList.add('is-visible'));
  shapes.forEach(updateAmbient);
});

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
const navObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    navLinks.forEach(link => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
navLinks.forEach(link => {
  const section = document.querySelector(link.hash);
  if (section) navObserver.observe(section);
});

// Stop ambient CSS work when off screen or when the browser tab is hidden.
const shapeVisibility = new WeakMap<Element, boolean>();
function updateAmbient(shape: Element) {
  const floating = shape.querySelector<HTMLElement>('.shape-float');
  const state = document.hidden || reducedMotion.matches || !shapeVisibility.get(shape) ? 'paused' : 'running';
  if (floating) floating.style.animationPlayState = state;
  (shape as HTMLElement).style.setProperty('--ambient-play', state);
}
const shapeObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  shapeVisibility.set(entry.target, entry.isIntersecting);
  if (entry.isIntersecting) entry.target.classList.add('is-in-view');
  updateAmbient(entry.target);
}));
shapes.forEach(shape => shapeObserver.observe(shape));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) resetPointer();
  shapes.forEach(updateAmbient);
});


// The period is a separate accessible control; it does not interrupt navigation.
let dotTimer: ReturnType<typeof setTimeout> | undefined;
document.querySelectorAll<HTMLButtonElement>('[data-dot-trigger]').forEach(dot => {
  dot.addEventListener('click', () => {
    if (reducedMotion.matches) return;
    clearTimeout(dotTimer);
    document.body.classList.remove('dot-activated');
    requestAnimationFrame(() => {
      document.body.classList.add('dot-activated');
      dotTimer = setTimeout(() => document.body.classList.remove('dot-activated'), 1000);
    });
  });
});
initTravelScenes();
initListeningScenes();
initWorkstations();
initAboutDiorama();
initChapterMotion();
initEarwormExplorers();

initSiteFlashlight();
