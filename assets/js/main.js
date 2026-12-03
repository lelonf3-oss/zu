/**
 * MakerToolHub – Main Initialization
 */
document.addEventListener('DOMContentLoaded', () => {
  if (window.MTH && window.MTH.core) {
    window.MTH.core.init();
  }

  if (window.MTH && window.MTH.contactForm) {
    window.MTH.contactForm.init();
  }

  if (window.MTH && window.MTH.heroPreview) {
    window.MTH.heroPreview.init();
  }

  if (window.MTH && window.MTH.industryPreview) {
    window.MTH.industryPreview.init();
  }

  let demoRoot = document.getElementById('demo-root') || document.querySelector('.demo-root');
  if (!demoRoot) {
    demoRoot = document.createElement('div');
    demoRoot.id = 'demo-root';
    demoRoot.className = 'demo-root';
    document.body.appendChild(demoRoot);
  }

  let launcher = document.getElementById('mth-launcher');
  if (!launcher && typeof MTH.Widget === 'function') {
    launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.id = 'mth-launcher';
    launcher.className = 'mth-launcher';
    launcher.setAttribute('aria-label', 'Projekt kalkulieren');
    launcher.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <span>Projekt kalkulieren</span>
    `;
    document.body.appendChild(launcher);
  }

  let activeWidget = null;

  function openWidget() {
    if (typeof MTH.Widget !== 'function' || activeWidget) return;
    demoRoot.innerHTML = '';
    activeWidget = new MTH.Widget({
      mountElement: demoRoot,
      isInline: false,
      industry: 'garden',
      companyName: 'Grünwerk Nord',
      widgetTitle: 'Projekt-Assistent',
      notifyEndpoint: '', // Später z. B. Formspree/Webhook-URL eintragen
      onClose: () => {
        if (launcher) launcher.classList.remove('is-open');
        activeWidget = null;
      }
    });
    if (launcher) launcher.classList.add('is-open');
  }

  function closeWidget() {
    demoRoot.innerHTML = '';
    if (launcher) launcher.classList.remove('is-open');
    activeWidget = null;
  }

  if (launcher) {
    launcher.addEventListener('click', () => {
      if (activeWidget) {
        closeWidget();
      } else {
        openWidget();
      }
    });
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-demo], [data-action="open-demo"]');
    if (!trigger) return;
    e.preventDefault();
    if (!activeWidget) {
      openWidget();
    }
  });
});
