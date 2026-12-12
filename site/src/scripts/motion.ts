// Fades content in as it scrolls into view. Does nothing if the visitor asked for reduced motion.
const root = document.documentElement;

if (root.classList.contains('motion')) {
  const selector = [
    '.section h2', '.section p', '.section .card', '.table-scroll', '.faq details', '.section .photo',
    '.checks li', '.path', '.posts li', '.formula', '.calc', '.guarantee', '.band-box', '.toc',
  ].join(',');

  const all = [...document.querySelectorAll<HTMLElement>(selector)];
  // Only the outermost match animates, so nothing fades twice.
  const targets = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.setProperty('--delay', `${Math.min(i * 0.09, 0.36)}s`);
          el.classList.add('in');
          // Drop the delay afterwards so hover stays instant.
          setTimeout(() => el.style.removeProperty('--delay'), 1200);
          observer.unobserve(el);
        });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  targets.forEach((el) => {
    // The path animates its own parts, so it is not faded as a block.
    if (!el.classList.contains('path')) el.classList.add('reveal');
    observer.observe(el);
  });
  root.dataset.motionReady = '';
}
