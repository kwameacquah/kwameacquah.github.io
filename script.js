const hero = document.querySelector('.hero');
const icons = [...hero.querySelectorAll('.orbit-link')];
const toggle = hero.querySelector('.motion-toggle');
const animation = matchMedia('(min-width: 47rem) and (prefers-reduced-motion: no-preference)');
const motion = matchMedia('(min-width: 47rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let frame = 0;
let paused = false;

function resetIcons() {
  cancelAnimationFrame(frame);
  frame = 0;
  for (const icon of icons) {
    icon.style.removeProperty('--x');
    icon.style.removeProperty('--y');
  }
}

hero.addEventListener('pointermove', (event) => {
  if (paused || !motion.matches || event.pointerType === 'touch') return;

  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    icons.forEach((icon, index) => {
      const strength = 14 + index * 8;
      icon.style.setProperty('--x', `${x * strength}px`);
      icon.style.setProperty('--y', `${y * strength}px`);
    });
    frame = 0;
  });
});

hero.addEventListener('pointerleave', resetIcons);
motion.addEventListener('change', resetIcons);

function updateMotion() {
  toggle.hidden = !animation.matches;
  toggle.setAttribute('aria-pressed', String(paused));
  hero.dataset.motion = animation.matches && !paused ? 'running' : 'still';
  if (!animation.matches || paused) resetIcons();
}

toggle.addEventListener('click', () => {
  paused = !paused;
  updateMotion();
});
animation.addEventListener('change', updateMotion);
updateMotion();
