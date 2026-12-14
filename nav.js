// Menu open/close, shared by every page
(function () {
  const drawer = document.querySelector('#nav-drawer, #drawer, #mobile-nav');
  const openBtn = document.querySelector('[aria-label="Open Menu"]');
  if (!drawer || !openBtn) return;
  const closeBtn = drawer.querySelector('button');
  closeBtn.setAttribute('aria-label', 'Close Menu');
  function setMenu(open) {
    drawer.classList.toggle('translate-x-full', !open);
    drawer.inert = !open;
    drawer.removeAttribute('aria-hidden');
    openBtn.setAttribute('aria-expanded', open);
  }
  setMenu(false);
  openBtn.addEventListener('click', () => { setMenu(true); closeBtn.focus(); });
  closeBtn.addEventListener('click', () => { setMenu(false); openBtn.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => {
    if (!drawer.contains(e.target) && !openBtn.contains(e.target)) setMenu(false);
  });
})();
