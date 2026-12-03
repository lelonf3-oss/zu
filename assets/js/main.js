/**
 * MakerToolHub – Main Initialization
 */
document.addEventListener('DOMContentLoaded', () => {
  // Core UI
  if (window.MTH && window.MTH.core) {
    window.MTH.core.init();
  }

  // Forms
  if (window.MTH && window.MTH.contactForm) {
    window.MTH.contactForm.init();
  }

  // Hero Preview
  if (window.MTH && window.MTH.heroPreview) {
    window.MTH.heroPreview.init();
  }

  // Industry Previews
  if (window.MTH && window.MTH.industryPreview) {
    window.MTH.industryPreview.init();
  }

  // Floating Demo Launcher
  const launcher = document.getElementById('mth-launcher');
  if (launcher) {
    const demoRoot = document.createElement('div');
    demoRoot.className = 'demo-root';
    document.body.appendChild(demoRoot);

    let activeWidget = null;

    launcher.addEventListener('click', () => {
      if (activeWidget) {
        // Close
        demoRoot.innerHTML = '';
        launcher.classList.remove('is-open');
        activeWidget = null;
      } else {
        // Open
        activeWidget = new MTH.Widget({
          mountElement: demoRoot,
          isInline: false,
          industry: 'garden',
          onClose: () => {
            launcher.classList.remove('is-open');
            activeWidget = null;
          }
        });
        launcher.classList.add('is-open');
      }
    });
  }
});
