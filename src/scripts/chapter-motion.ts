/** Native-scroll choreography. Layout is measured only after layout changes. */
export const chapterSettings = {
  focusLine: .38,
  transitionViewport: 1.25,
  transitionFraction: .85,
  mobileMotionScale: .28,
  maxShapeShift: 120,
  tones: {
    hero: [247, 243, 234],
    about: [239, 226, 203],
    experience: [232, 225, 206],
    work: [240, 232, 228],
    earworm: [234, 223, 233],
    trip: [217, 233, 239],
    toolkit: [238, 229, 215],
    contact: [247, 243, 234],
  } as Record<string, number[]>,
};
const unit = (value: number) => Math.max(0, Math.min(1, value));
export const smoothProgress = (value: number) => { const p = unit(value); return p * p * (3 - 2 * p); };
// Fractional channels prevent visible color steps during a slow scroll.
export const blendTone = (a: number[], b: number[], progress: number) => a.map((value, i) => Number((value + (b[i] - value) * unit(progress)).toFixed(2)));

export function chapterMix(focus: number, currentTop: number, nextTop: number, viewport: number) {
  const span = Math.max(1, nextTop - currentTop);
  const width = Math.min(viewport * chapterSettings.transitionViewport, span * chapterSettings.transitionFraction);
  return smoothProgress((focus - (nextTop - width)) / Math.max(1, width));
}

export function initChapterMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 600px)');
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
  const header = document.querySelector<HTMLElement>('.site-header');
  const headerSurfaces = Array.from(document.querySelectorAll<HTMLElement>('[data-header-theme]'));
  const assemblies = Array.from(document.querySelectorAll<HTMLElement>('[data-assembly]'));
  const moving = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll], [data-scroll-turn]'));
  const ambient = Array.from(document.querySelectorAll<HTMLElement>('[data-ambient]'));
  if (!chapters.length) return;
  type Measurement = { element: HTMLElement; top: number; height: number };
  let chapterBoxes: Measurement[] = [];
  let headerBoxes: Measurement[] = [];
  let headerHeight = 0;
  let assemblyBoxes: Measurement[] = [];
  let shapeBoxes: Measurement[] = [];
  let dirty = true;
  let frame = 0;
  const seen = new WeakMap<Element, boolean>();
  function pauseAmbient() {
    ambient.forEach(element => { element.style.animationPlayState = document.hidden || reduced.matches || !seen.get(element) ? 'paused' : 'running'; });
  }
  const visibility = new IntersectionObserver(entries => {
    entries.forEach(entry => seen.set(entry.target, entry.isIntersecting));
    pauseAmbient();
  });
  ambient.forEach(element => visibility.observe(element));
  function measure(elements: HTMLElement[]) {
    const y = window.scrollY;
    return elements.map(element => {
      // Stable layout metrics: read the chapter rather than a transformed shape.
      const origin = element.previousElementSibling;
      const reference = element.matches('[data-scroll], [data-scroll-turn]')
        ? element.closest<HTMLElement>('[data-chapter]') ?? element
        : element.hasAttribute('data-assembly') && origin?.hasAttribute('data-assembly-origin') ? origin : element;
      const rect = reference.getBoundingClientRect();
      const isAssembly = element.hasAttribute('data-assembly');
      return { element, top: rect.top + y + (isAssembly && reference !== element ? 32 : 0), height: isAssembly ? element.getBoundingClientRect().height : rect.height };
    });
  }
  function render() {
    frame = 0;
    if (document.hidden) return;
    // Header colors follow the surface directly beneath the sticky navigation,
    // independently of the body palette and the motion preference.
    if (dirty) {
      headerBoxes = measure(headerSurfaces);
      headerHeight = header?.getBoundingClientRect().height ?? 0;
    }
    if (header) {
      const line = window.scrollY + headerHeight / 2;
      const surface = headerBoxes.find(box => box.top <= line && box.top + box.height > line);
      if (surface) header.dataset.surface = surface.element.dataset.headerTheme;
      else delete header.dataset.surface;
    }
    if (reduced.matches) {
      document.body.style.removeProperty('--chapter-bg');
      moving.forEach(element => {
        element.style.removeProperty('--scroll-y');
        element.style.removeProperty('--scroll-turn');
      });
      assemblies.forEach(element => element.style.setProperty('--assembly', '1'));
      document.body.classList.remove('chapters-active');
      dirty = false;
      return;
    }
    // All geometry reads precede all writes. No layout reads in the normal scroll path.
    if (dirty) {
      chapterBoxes = measure(chapters);
      assemblyBoxes = measure(assemblies);
      shapeBoxes = measure(moving);
      dirty = false;
    }
    const y = window.scrollY;
    const viewport = window.innerHeight;
    const focus = y + viewport * chapterSettings.focusLine;
    let index = 0;
    while (index < chapterBoxes.length - 1 && chapterBoxes[index + 1].top <= focus) index++;
    const current = chapterBoxes[index];
    const next = chapterBoxes[Math.min(index + 1, chapterBoxes.length - 1)];
    const progress = current === next ? 0 : chapterMix(focus, current.top, next.top, viewport);
    const a = chapterSettings.tones[current.element.dataset.chapter ?? 'hero'];
    const b = chapterSettings.tones[next.element.dataset.chapter ?? 'hero'];
    document.body.style.setProperty('--chapter-bg', `rgb(${blendTone(a, b, progress).join(' ')})`);
    document.body.classList.add('chapters-active');
    const strength = mobile.matches ? chapterSettings.mobileMotionScale : 1;
    shapeBoxes.forEach(box => {
      if (box.top > y + viewport * 1.3 || box.top + box.height < y - viewport * .3) return;
      const travel = unit((y + viewport - box.top) / Math.max(1, box.height + viewport)) - .5;
      const shift = Math.max(-chapterSettings.maxShapeShift, Math.min(chapterSettings.maxShapeShift, Number(box.element.dataset.scroll ?? 0)));
      box.element.style.setProperty('--scroll-y', `${(travel * shift * strength).toFixed(2)}px`);
      box.element.style.setProperty('--scroll-turn', `${(travel * Number(box.element.dataset.scrollTurn ?? 0) * strength).toFixed(2)}deg`);
    });
    assemblyBoxes.forEach(box => {
      const progress = smoothProgress((y + viewport * .82 - box.top) / Math.max(1, viewport * .55));
      box.element.style.setProperty('--assembly', progress.toFixed(4));
    });
  }
  function requestRender() { if (!frame && !document.hidden) frame = requestAnimationFrame(render); }
  function invalidate() { dirty = true; requestRender(); }
  window.addEventListener('scroll', requestRender, { passive: true });
  window.addEventListener('resize', invalidate, { passive: true });
  document.addEventListener('toggle', invalidate, true);
  reduced.addEventListener('change', () => { pauseAmbient(); invalidate(); });
  mobile.addEventListener('change', invalidate);
  document.addEventListener('visibilitychange', () => {
    pauseAmbient();
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
    else invalidate();
  });
  // Fonts, images and native disclosures can shift later chapter positions.
  if (typeof ResizeObserver !== 'undefined') {
    const layoutObserver = new ResizeObserver(invalidate);
    chapters.forEach(element => layoutObserver.observe(element));
    headerSurfaces.forEach(element => layoutObserver.observe(element));
    if (header) layoutObserver.observe(header);
  }
  document.fonts?.ready.then(invalidate);
  requestRender();
}
