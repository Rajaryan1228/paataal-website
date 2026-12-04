const reduceMotion = '(prefers-reduced-motion: reduce)';
const finePointer = '(any-pointer: fine)';

function installReveals() {
  if (!('IntersectionObserver' in window)) return () => {};

  const elements = [...document.querySelectorAll('.reveal, .reveal-photo')];
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-visible');
      observer.unobserve(target);
    }
  }, { threshold: 0.08 });

  for (const element of elements) {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      element.classList.add('will-reveal');
      observer.observe(element);
    }
  }

  return () => {
    observer.disconnect();
    elements.forEach((element) => element.classList.remove('will-reveal', 'is-visible'));
  };
}

function installWheelScroll() {
  const pointer = window.matchMedia(finePointer);
  let target = 0;
  let position = 0;
  let frame = 0;
  let previousTime = 0;
  let easingTime = 120;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
  }

  function animate(time) {
    const elapsed = previousTime ? Math.min(time - previousTime, 50) : 16;
    previousTime = time;
    position += (target - position) * (1 - Math.exp(-elapsed / easingTime));

    if (Math.abs(target - position) < 0.6) {
      window.scrollTo({ top: target, behavior: 'instant' });
      stop();
      return;
    }
    window.scrollTo({ top: position, behavior: 'instant' });
    frame = requestAnimationFrame(animate);
  }

  function onWheel(event) {
    if (!pointer.matches || !event.cancelable || event.defaultPrevented
      || event.ctrlKey || event.metaKey || event.shiftKey
      || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)
      || event.target.closest?.('textarea, select, [contenteditable], .nav-preview')) return;

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;

    if (!frame) target = position = window.scrollY;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    const distance = event.deltaY * unit;
    easingTime = Math.abs(distance) < 65 ? 105 : 145;
    target = Math.min(max, Math.max(0, target + distance));
    event.preventDefault();
    if (!frame) frame = requestAnimationFrame(animate);
  }

  const interruptionEvents = ['pointerdown', 'click', 'touchstart', 'keydown', 'hashchange', 'resize'];
  window.addEventListener('wheel', onWheel, { passive: false });
  interruptionEvents.forEach((event) => window.addEventListener(event, stop, { passive: true }));
  pointer.addEventListener('change', stop);
  return () => {
    stop();
    window.removeEventListener('wheel', onWheel);
    interruptionEvents.forEach((event) => window.removeEventListener(event, stop));
    pointer.removeEventListener('change', stop);
  };
}

function installScrollEffects() {
  const hero = document.querySelector('.home-hero');
  let frame = 0;

  function draw() {
    frame = 0;
    const y = window.scrollY;
    const heroHeight = hero.offsetHeight;
    hero.style.setProperty('--hero-drift', `${Math.min(heroHeight, Math.max(0, y)) * 0.16}px`);
  }

  function update() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  draw();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
    hero.style.removeProperty('--hero-drift');
  };
}

export function installMotion() {
  const preference = window.matchMedia(reduceMotion);
  let cleanups = [];

  function clear() {
    cleanups.forEach((cleanup) => cleanup());
    cleanups = [];
  }

  function update() {
    clear();
    if (!preference.matches) {
      cleanups = [installReveals(), installScrollEffects(), installWheelScroll()];
    }
  }

  update();
  preference.addEventListener('change', update);
  return () => {
    preference.removeEventListener('change', update);
    clear();
  };
}
