(() => {
  const artwork = document.querySelector('.hero-artwork');
  const paint = document.querySelector('.hero-paint');
  if (!artwork || !paint) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pending = false;
  const clamp = value => Math.max(0, Math.min(1, value));
  const flow = (value, initialLength) => {
    const progress = clamp(value);
    const eased = progress * progress * (3 - 2 * progress);
    return (initialLength + eased * (1 - initialLength)).toFixed(4);
  };

  function render() {
    pending = false;
    if (reducedMotion.matches) return;

    const edge = artwork.getBoundingClientRect().bottom;
    const viewport = window.innerHeight;
    const scroll = window.scrollY;
    const start = Math.max(0, edge + scroll - viewport * .82);
    const distance = Math.max(180, Math.min(340, viewport * .44));
    const progress = clamp((scroll - start) / distance);

    paint.style.setProperty('--paint-quick', flow(progress * 1.2, .055));
    paint.style.setProperty('--paint-drift', flow(progress, .045));
    paint.style.setProperty('--paint-slow', flow((progress - .08) / 1.02, .035));
    paint.style.setProperty('--paint-drops', clamp((progress - .47) / .48));
  }

  function schedule() {
    if (pending || reducedMotion.matches) return;
    pending = true;
    requestAnimationFrame(render);
  }

  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  artwork.addEventListener('load', schedule);
  reducedMotion.addEventListener('change', schedule);
  schedule();
})();
