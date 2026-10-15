/** Shared visibility/reduced-motion gate for local scene animation loops. */
export function createSceneMotion(root: HTMLElement, step: (delta: number) => boolean, settle: () => void) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let frame = 0;
  let last = 0;
  const allowed = () => visible && !document.hidden && !reduced.matches;
  function tick(time: number) {
    frame = 0;
    if (!allowed()) return;
    const delta = last ? Math.min(40, Math.max(0, time - last)) : 0;
    last = time;
    if (step(delta)) frame = requestAnimationFrame(tick);
    else last = 0;
  }
  function request() {
    if (reduced.matches) { settle(); return; }
    if (allowed() && !frame) frame = requestAnimationFrame(tick);
  }
  function update() {
    root.style.setProperty('--scene-running', allowed() ? 'running' : 'paused');
    if (!allowed()) { cancelAnimationFrame(frame); frame = 0; last = 0; }
    if (reduced.matches) settle();
    request();
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { visible = entry.isIntersecting; });
    update();
  }, { threshold: .05 });
  observer.observe(root);
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
  return { request, reduced };
}
