/** Accessible navigation for the Earworm screenshots. */
export function initEarwormExplorers() {
  document.querySelectorAll<HTMLElement>('[data-screen-browser]').forEach(browser => {
    const controls = browser.querySelector<HTMLElement>('.earworm-screen-controls');
    const choices = Array.from(browser.querySelectorAll<HTMLButtonElement>('[data-screen-choice]'));
    const panels = Array.from(browser.querySelectorAll<HTMLElement>('[data-screen-panel]'));
    const navigation = browser.querySelector<HTMLElement>('[data-screen-navigation]');
    const count = browser.querySelector<HTMLElement>('[data-screen-count]');
    const status = browser.querySelector<HTMLElement>('[data-screen-status]');
    if (!choices.length || !panels.length) return;
    let selected = 0;
    function select(index: number, focus = false, announce = true) {
      selected = (index % choices.length + choices.length) % choices.length;
      choices.forEach((choice, i) => choice.setAttribute('aria-pressed', String(i === selected)));
      panels.forEach(panel => { panel.hidden = panel.dataset.screenPanel !== String(selected); });
      const position = `${String(selected + 1).padStart(2, '0')} / ${String(choices.length).padStart(2, '0')}`;
      const label = choices[selected].querySelector('[data-screen-label]')?.textContent ?? choices[selected].textContent ?? '';
      if (count) count.textContent = position;
      if (status && announce) status.textContent = `${label.trim()}, screen ${selected + 1} of ${choices.length}`;
      if (focus) choices[selected].focus();
    }
    select(0, false, false);
    if (controls) controls.hidden = false;
    if (navigation) navigation.hidden = false;
    choices.forEach((choice, i) => {
      choice.addEventListener('click', () => select(i));
      choice.addEventListener('keydown', event => {
        const step = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 0;
        if (!step && event.key !== 'Home' && event.key !== 'End') return;
        event.preventDefault();
        select(event.key === 'Home' ? 0 : event.key === 'End' ? choices.length - 1 : i + step, true);
      });
    });
    browser.querySelectorAll<HTMLButtonElement>('[data-screen-step]').forEach(button => {
      button.addEventListener('click', () => select(selected + Number(button.dataset.screenStep)));
    });
  });
}
