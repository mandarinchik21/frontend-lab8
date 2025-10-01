document.addEventListener('DOMContentLoaded', () => {
  const panel = document.getElementById('expertisePanel');
  if (!panel) return;

  const items = Array.from(panel.querySelectorAll('.expertise__item'));
  const arrow = panel.querySelector('.expertise__arrow');

  function positionArrowTo(el){
    const center = el.offsetTop + el.offsetHeight / 2;
    panel.style.setProperty('--arrow-y', `${center}px`);
  }

  function activate(el){
    items.forEach(i => i.classList.remove('is-active'));
    el.classList.add('is-active');
    positionArrowTo(el);
  }

  items.forEach(btn => {
    btn.addEventListener('click', () => activate(btn));
  });

  const current = panel.querySelector('.expertise__item.is-active') || items[0];
  if (current) activate(current);

  window.addEventListener('resize', () => {
    const active = panel.querySelector('.expertise__item.is-active');
    if (active) positionArrowTo(active);
  });
});
