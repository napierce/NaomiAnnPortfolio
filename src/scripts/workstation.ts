/** Local, semantic illustration controls. No app or page theme state is changed. */
export function initWorkstations() {
  document.querySelectorAll<HTMLElement>('[data-workstation]').forEach(scene => {
    const buttons = scene.querySelectorAll<HTMLButtonElement>('[data-workstation-control]');
    let keyTimer: ReturnType<typeof setTimeout> | undefined;
    buttons.forEach(button => {
      button.disabled = false;
      button.addEventListener('click', () => {
        switch (button.dataset.workstationControl) {
          case 'theme':
            scene.dataset.monitorTheme = scene.dataset.monitorTheme === 'dark' ? 'light' : 'dark';
            button.setAttribute('aria-pressed', String(scene.dataset.monitorTheme === 'dark'));
            break;
          case 'viewport':
            scene.dataset.viewportFilled = String(scene.dataset.viewportFilled !== 'true');
            button.setAttribute('aria-pressed', scene.dataset.viewportFilled);
            break;
          case 'mouse':
            scene.dataset.mouseSelected = String(scene.dataset.mouseSelected !== 'true');
            break;
          case 'keyboard':
            clearTimeout(keyTimer);
            scene.dataset.keyActive = 'true';
            keyTimer = setTimeout(() => { scene.dataset.keyActive = 'false'; }, 240);
            break;
        }
      });
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { clearTimeout(keyTimer); scene.dataset.keyActive = 'false'; }
    });
  });
}
