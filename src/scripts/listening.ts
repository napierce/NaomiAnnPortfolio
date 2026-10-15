import { createSceneMotion } from './scene-motion';
export function initListeningScenes() {
  document.querySelectorAll<HTMLElement>('[data-listening]').forEach(scene => {
    const disc = scene.querySelector<SVGElement>('[data-listening-disc]');
    let speed = 0;
    let angle = 0;
    const motion = createSceneMotion(scene, delta => {
      const target = scene.dataset.playing === 'true' ? .06 : 0;
      speed += (target - speed) * (1 - Math.exp(-delta / 650));
      angle = (angle + speed * delta) % 360;
      if (disc) disc.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      if (!target && speed < .00015) { speed = 0; return false; }
      return true;
    }, () => { speed = 0; });
    scene.dataset.playing = String(!motion.reduced.matches);
    scene.querySelector<HTMLButtonElement>('[data-listening-control="rotation"]')?.setAttribute('aria-pressed', scene.dataset.playing);
    motion.request();
    scene.querySelectorAll<HTMLButtonElement>('button').forEach(button => {
      button.disabled = false;
      button.addEventListener('click', () => {
        if (button.dataset.listeningControl === 'lamp') {
          scene.dataset.lampOn = String(scene.dataset.lampOn !== 'true');
          button.setAttribute('aria-pressed', scene.dataset.lampOn);
        } else {
          scene.dataset.playing = String(scene.dataset.playing !== 'true');
          button.setAttribute('aria-pressed', scene.dataset.playing);
          motion.request();
        }
      });
    });
  });
}
