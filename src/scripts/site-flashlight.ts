/** One viewport-sized light follows the pointer across every section. */
export function initSiteFlashlight() {
  const light = document.querySelector<HTMLElement>('[data-site-flashlight]');
  if (!light) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let refreshSurface = false;
  let point = { x: 0, y: 0 };
  const canFollow = () => fine.matches && !reduced.matches && !document.hidden;
  function setSurface(target: EventTarget | null) {
    const earworm = target instanceof Element && target.closest('[data-header-theme="earworm"], .site-header[data-surface="earworm"]');
    const surface = earworm ? 'earworm' : 'quiet';
    if (light!.dataset.surface !== surface) light!.dataset.surface = surface;
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    refreshSurface = false;
    light!.classList.remove('is-active');
  }
  function queue() {
    if (!canFollow() || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!canFollow()) return;
      // Hit-test only when scrolling beneath a stationary pointer.
      if (refreshSurface) {
        setSurface(document.elementFromPoint(point.x, point.y));
        refreshSurface = false;
      }
      light!.style.setProperty('--light-x', `${point.x.toFixed(1)}px`);
      light!.style.setProperty('--light-y', `${point.y.toFixed(1)}px`);
      light!.classList.add('is-active');
    });
  }
  document.addEventListener('pointermove', event => {
    if (!canFollow() || event.pointerType === 'touch') return;
    point = { x: event.clientX, y: event.clientY };
    refreshSurface = false;
    setSurface(event.target);
    queue();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
  document.addEventListener('pointercancel', reset);
  document.addEventListener('focusin', event => {
    if (!canFollow() || !(event.target instanceof HTMLElement) || !event.target.matches(':focus-visible')) return;
    const bounds = event.target.getBoundingClientRect();
    point = { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
    setSurface(event.target);
    queue();
  });
  window.addEventListener('scroll', () => {
    if (!canFollow() || !light.classList.contains('is-active')) return;
    refreshSurface = true;
    queue();
  }, { passive: true });
  document.addEventListener('focusout', reset);
  document.addEventListener('visibilitychange', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('resize', reset, { passive: true });
  fine.addEventListener('change', reset);
  reduced.addEventListener('change', reset);
}
