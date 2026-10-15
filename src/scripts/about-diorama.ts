/** Optional illustration controls. All biography content is independent of the scene. */
export function initAboutDiorama() {
  document.querySelectorAll<HTMLElement>('[data-diorama]').forEach(room => {
    const controls = room.querySelector<HTMLElement>('.diorama-controls');
    if (controls) controls.hidden = false;
    room.querySelectorAll<HTMLButtonElement>('[data-room-control]').forEach(button => {
      button.addEventListener('click', () => {
        const enabled = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(enabled));
        switch (button.dataset.roomControl) {
          case 'lamp': room.dataset.lampOn = String(enabled); break;
          case 'oven': room.dataset.ovenOn = String(enabled); break;
          case 'paint': room.dataset.painted = String(enabled); break;
          case 'screen':
            room.dataset.screenView = enabled ? 'interface' : 'code';
            break;
        }
      });
    });
  });
}
