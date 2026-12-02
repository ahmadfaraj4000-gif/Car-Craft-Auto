(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return;

  const selectors = [
    '.section-title', '.section-sub', '.damage-ai-header', '.shop-services dl > div',
    '.case-card', '.story-panel', '.metric-card', '.owner-copy > h2', '.owner-quote',
    '.owner-point', '.reel-card', '.review-card', '.faq-item', '.cash-repair-panel',
    '.repair-details > section', '.repair-intro > figure', '.note-card', '.inventory-card',
    'main > .card > h2', 'main > .card > ul', '.policy-card > h2', '.policy-card > p', '.rate-panel', '.panel', '.mini-card'
  ].join(',');
  function reveal(element) {
    element.classList.add('reveal-visible');
    observer.unobserve(element);
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
  }, {threshold: 0.12, rootMargin: '0px 0px -8% 0px'});

  function prepare(root) {
    const counts = new Map();
    for (const el of root.querySelectorAll(selectors)) {
      if (el.parentElement.closest(selectors) || el.closest('form, dialog') || el.querySelector('form')) continue;
      const index = counts.get(el.parentElement) || 0;
      counts.set(el.parentElement, index + 1);
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight || el.matches(':focus-within') || rect.height * .12 > innerHeight * .92) continue;
      el.style.setProperty('--reveal-delay', (index % 3) * 90 + 'ms');
      el.classList.add('reveal-pending');
      observer.observe(el);
    }
  }
  prepare(document);
  const inventory = document.getElementById('inventoryGrid');
  const updates = inventory && new MutationObserver(() => prepare(inventory));
  updates?.observe(inventory, {childList:true});
  document.addEventListener('focusin', event => {
    const target = event.target.closest('.reveal-pending');
    if (target) reveal(target);
  });
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    updates?.disconnect();
    observer.disconnect();
    document.querySelectorAll('.reveal-pending').forEach(el => el.classList.remove('reveal-pending'));
  });
})();
