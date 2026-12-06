(() => {
  const footer = document.querySelector('.shop-footer');
  if (footer) {
    footer.addEventListener('click', event => {
      const toggle = event.target.closest('.footer-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
    });
    footer.classList.add('shop-footer-ready');
  }

  const desktopNav = document.querySelector('body > nav');
  const mobile = matchMedia('(max-width: 900px), (max-height: 540px) and (pointer: coarse)');
  const header = document.createElement('header');
  header.className = 'site-bar';
  const social = `<div class="site-social">
    <a href="https://www.instagram.com/carcraftllc/" aria-label="Car Craft on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
    <a href="https://www.facebook.com/people/Car-Craft-Auto-Body-LLC/100068978959029/" aria-label="Car Craft on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4a21 21 0 0 0-2.7-.2c-2.8 0-4.7 1.7-4.7 4.8v2.5H7.2V13h3.1v9z"/></svg></a>
  </div>`;
  const logo = '<a class="site-home" href="index.html" aria-label="Car Craft home"><img src="assets/images/branding/carcraft-logo.png" alt=""></a>';
  header.innerHTML = `<div class="site-menu-row">${logo}${social}<button class="site-menu-trigger" type="button" aria-label="Open menu" aria-expanded="false" aria-haspopup="dialog" aria-controls="site-menu"><span></span><span></span><span></span></button></div>`;
  if (desktopNav) {
    desktopNav.querySelector('.container').insertAdjacentHTML('beforeend', social);
    if (getComputedStyle(desktopNav).position === 'fixed') desktopNav.classList.add('originally-fixed');
  }
  document.body.prepend(header);
  desktopNav?.classList.add('site-desktop-nav');

  const dialog = document.createElement('dialog');
  // Row-top coordinates in CSS pixels, measured from the visible viewport.
  const rowPositions = [[667, 60], [750, 99], [812, 140], [844, 163], [932, 230]];
  function alignFirstMenuRow() {
    if (!dialog.open) return;
    const area = dialog.querySelector('.site-menu-scroll');
    const height = dialog.getBoundingClientRect().height;
    let top = rowPositions[0][1];
    for (let i = 1; i < rowPositions.length; i++) {
      const [low, start] = rowPositions[i - 1];
      const [high, end] = rowPositions[i];
      const fraction = Math.max(0, Math.min(1, (height - low) / (high - low)));
      top += fraction * (end - start);
    }
    const space = Math.max(0, top - area.getBoundingClientRect().top);
    area.style.setProperty('--menu-leading-space', space + 'px');
  }
  const rowObserver = new ResizeObserver(alignFirstMenuRow);
  rowObserver.observe(dialog);
  dialog.id = 'site-menu';
  dialog.setAttribute('aria-label', 'Site navigation');
  dialog.innerHTML = `<div class="site-menu-row">${logo}<button type="button" class="site-menu-close" aria-label="Close menu"></button></div>
    <div class="site-menu-scroll"><div class="site-menu-links" role="navigation" aria-label="Main navigation"></div>${social}</div>`;
  dialog.insertAdjacentHTML('beforeend', '<p class="menu-credit"><span>POWERED BY</span> <a href="https://reimagebs.com" target="_blank" rel="noopener noreferrer">REIMAGE</a></p>');
  document.body.append(dialog);
  const linkList = dialog.querySelector('.site-menu-links');
  const source = document.querySelector('#mobile-links')?.content || desktopNav?.querySelector('.nav-links');
  const defaults = [['index.html','Home'],['inventory.html','Inventory'],['index.html#work','Our Work'],['customer-bill-of-rights.html','Bill of Rights'],['contact.html','Contact Us'],['index.html#estimate','Free Estimate']];
  const links = source ? Array.from(source.querySelectorAll('a'), a => [a.getAttribute('href'), a.textContent.trim()]) : defaults;
  for (const [href, label] of links) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    if (href.endsWith('#estimate')) link.className = 'site-menu-estimate';
    linkList.append(link);
  }

  const estimateLink = desktopNav?.querySelector('.nav-estimate');
  const estimateItem = estimateLink?.closest('li') || estimateLink;
  if (estimateItem) {
    const controls = document.createElement('div');
    controls.className = 'site-desktop-actions';
    const actionList = document.createElement(estimateItem.tagName === 'LI' ? 'ul' : 'div');
    actionList.className = 'nav-links';
    actionList.append(estimateItem);
    const profiles = desktopNav.querySelector('.site-social');
    profiles.before(controls);
    controls.append(profiles, actionList);
  }

  const trigger = header.querySelector('button');
  const close = dialog.querySelector('button');
  let scrollY = 0;
  function dismiss() {
    if (!dialog.open) return;
    dialog.close();
    document.documentElement.classList.remove('site-menu-active');
    document.body.style.removeProperty('--site-scroll-offset');
    window.scrollTo({top: scrollY, behavior: 'instant'});
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus({preventScroll: true});
  }
  trigger.addEventListener('click', event => {
    dialog.classList.toggle('pointer-open', event.detail > 0);
    const bounds = trigger.getBoundingClientRect();
    dialog.style.setProperty('--row-top', header.querySelector('.site-menu-row').getBoundingClientRect().top + 'px');
    dialog.style.setProperty('--close-x', (bounds.left + bounds.width / 2) + 'px');
    dialog.style.setProperty('--close-y', (bounds.top + bounds.height / 2) + 'px');
    scrollY = window.scrollY;
    document.body.style.setProperty('--site-scroll-offset', -scrollY + 'px');
    document.documentElement.classList.add('site-menu-active');
    trigger.setAttribute('aria-expanded', 'true');
    dialog.showModal();
    alignFirstMenuRow();
    rowObserver.observe(dialog.querySelector('.site-menu-scroll'), {box: 'border-box'});
    dialog.querySelector('.site-menu-scroll').scrollTop = 0;
    close.focus({preventScroll: true});
  });
  close.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
  dialog.addEventListener('click', event => {
    if (event.target.closest('a')) dismiss();
  });
  dialog.addEventListener('keydown', event => {
    dialog.classList.remove('pointer-open');
    if (event.key !== 'Tab') return;
    const controls = Array.from(dialog.querySelectorAll('a,button'));
    const current = controls.indexOf(document.activeElement);
    const step = event.shiftKey ? -1 : 1;
    event.preventDefault();
    controls[(current + step + controls.length) % controls.length].focus();
  });
  mobile.addEventListener('change', () => { if (!mobile.matches) dismiss(); });
  window.addEventListener('pagehide', dismiss);
})();
